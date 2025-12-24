import { cache } from "react";
import { getDb } from "./firebase";
import { collection, doc, getDoc, getDocs, query, where, limit, orderBy, type Query, type DocumentData, FirestoreError } from "firebase/firestore";
import { getDiscoveredProducts, type ProductAsset } from "./assets";
import { getProductContent } from "./productContent";

export interface Product {
    id: string;
    name: string;
    slug: string;
    price: number; // Reserved for future use (luxury watches don't display pricing publicly)
    description: string;
    collection: string;
    images: string[];
    heroImage: string; // Specifically the hero image for collections display
    specs: Record<string, string>;
    modelUrl?: string; // URL to the 3D model (GLB/GLTF)
    availability: "available" | "limited" | "sold-out";
    originStory: string[];
    designInspiration: string[];
}

/**
 * Custom error class for product-related operations.
 * Provides structured error information for better debugging and error handling.
 */
export class ProductError extends Error {
    constructor(
        message: string,
        public readonly code: string,
        public readonly originalError?: unknown
    ) {
        super(message);
        this.name = "ProductError";
    }
}

/**
 * Type guard to validate Product data structure.
 * Ensures data integrity when reading from Firestore.
 */
function isValidProduct(data: unknown): data is Product {
    if (!data || typeof data !== "object") return false;

    const product = data as Partial<Product>;

    return (
        typeof product.id === "string" &&
        typeof product.name === "string" &&
        typeof product.slug === "string" &&
        typeof product.price === "number" &&
        product.price >= 0 &&
        typeof product.description === "string" &&
        typeof product.collection === "string" &&
        Array.isArray(product.images) &&
        product.images.every(img => typeof img === "string") &&
        typeof product.heroImage === "string" &&
        typeof product.specs === "object" &&
        product.specs !== null &&
        ["available", "limited", "sold-out"].includes(product.availability || "")
    );
}

/**
 * Logs errors in a structured way for production observability.
 * In production, this should integrate with your logging service (e.g., Sentry, LogRocket).
 */
function logError(operation: string, error: unknown, context?: Record<string, unknown>): void {
    const errorInfo = {
        operation,
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? {
            message: error.message,
            stack: error.stack,
            name: error.name,
        } : String(error),
        ...context,
    };

    // In development, use console.error for immediate feedback
    // In production, replace with your logging service
    if (process.env.NODE_ENV === "development") {
        console.error(`[Product Error] ${operation}:`, errorInfo);
    } else {
        // TODO: Integrate with production logging service (e.g., Sentry.captureException)
        // For now, silent in production to avoid console noise
        // Production logging should be handled by a proper observability tool
    }
}

// Helper to format price for display
export const formatPrice = (price: number) => {
    if (typeof price !== "number" || price < 0) {
        logError("formatPrice", new Error("Invalid price value"), { price });
        return "$0";
    }

    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
    }).format(price);
};

// Helper to transform specs for UI
export const transformSpecs = (specs: Record<string, string>) => {
    if (!specs || typeof specs !== "object") {
        logError("transformSpecs", new Error("Invalid specs object"), { specs });
        return [];
    }

    return Object.entries(specs).map(([label, value]) => ({
        label: label.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()), // CamelCase to Title Case
        value: String(value) // Ensure value is always a string
    }));
};

/**
 * Default specs for products based on collection and model characteristics
 */
const DEFAULT_SPECS: Record<string, Record<string, string>> = {
    'astralis-celestium': { movement: "Automatic", case: "Titanium", diameter: "42mm", waterResistance: "100m" },
    'astralis-noctura': { movement: "Automatic", case: "Black DLC Titanium", diameter: "42mm", waterResistance: "100m" },
    'clement-aurelius': { movement: "Manual Wind", case: "18k Gold", diameter: "39mm", waterResistance: "50m" },
    'clement-imperium': { movement: "Automatic", case: "Steel", diameter: "41mm", waterResistance: "100m" },
    'clement-imperium-tourbillon': { movement: "Tourbillon", case: "Platinum", diameter: "41mm", waterResistance: "50m" },
    'clement-sovereign': { movement: "Automatic", case: "Rose Gold", diameter: "40mm", waterResistance: "50m" },
    'legacy-chronograph': { movement: "Chronograph", case: "Steel", diameter: "42mm", waterResistance: "100m" },
    'regent-estoria': { movement: "Automatic", case: "Steel", diameter: "38mm", waterResistance: "50m" },
    'regent-marquise': { movement: "Automatic", case: "White Gold", diameter: "38mm", waterResistance: "50m" },
    'vanguard-aerosport': { movement: "Automatic", case: "Carbon Fiber", diameter: "44mm", waterResistance: "200m" },
    'vanguard-chronique': { movement: "Chronograph", case: "Titanium", diameter: "44mm", waterResistance: "200m" },
};

/**
 * Default availability status
 */
const DEFAULT_AVAILABILITY: Record<string, "available" | "limited" | "sold-out"> = {
    'clement-aurelius': "limited",
    'clement-imperium-tourbillon': "sold-out",
};

/**
 * Check if a product is a Limited Edition
 * Limited Edition includes: Legacy Series and Tourbillon models
 */
export function isLimitedEdition(slug: string): boolean {
    return slug.includes('legacy') || slug.includes('tourbillon');
}

/**
 * Converts ProductAsset to Product with luxury content
 */
function assetToProduct(asset: ProductAsset): Product {
    const content = getProductContent(asset.slug);
    const specs = DEFAULT_SPECS[asset.slug] || { movement: "Automatic", case: "Steel", diameter: "40mm" };
    const availability = DEFAULT_AVAILABILITY[asset.slug] || "available";
    
    // Build images array: hero first, then gallery images
    const images = [asset.images.hero, ...asset.images.gallery].filter(Boolean) as string[];
    
    return {
        id: asset.slug,
        name: asset.name,
        slug: asset.slug,
        price: 0, // Luxury watches don't display pricing publicly
        description: content?.description || `${asset.name} - A masterpiece of horological excellence.`,
        collection: asset.collection,
        images,
        heroImage: asset.images.hero, // Specifically for collections page
        specs,
        availability,
        originStory: content?.originStory || [],
        designInspiration: content?.designInspiration || [],
    };
}

/**
 * Get all products from assets (single source of truth)
 */
function getAllProductsFromAssets(): Product[] {
    const assets = getDiscoveredProducts();
    return assets.map(assetToProduct);
}

/**
 * Fetch a single product by its slug.
 * Returns null if not found, throws ProductError on critical failures.
 */
export const getProductBySlug = cache(async (slug: string): Promise<Product | null> => {
    // Input validation
    if (!slug || typeof slug !== "string" || slug.trim().length === 0) {
        logError("getProductBySlug", new Error("Invalid slug parameter"), { slug });
        return null;
    }

    const normalizedSlug = slug.trim();

    // Try Firestore only if available (client-side or server with connection)
    const db = getDb();
    if (db) {
    try {
            const q = query(collection(db, "products"), where("slug", "==", normalizedSlug), limit(1));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            const data = { id: doc.id, ...doc.data() };
            if (isValidProduct(data)) {
                return data as Product;
            }
        }
    } catch (error) {
            // Silently fall through to asset-based data on error
            logError("getProductBySlug", error, { slug: normalizedSlug });
        }
    }

    // Use asset-based discovery (single source of truth)
    const allProducts = getAllProductsFromAssets();
    const product = allProducts.find(p => p.slug === normalizedSlug);
    
    return product || null;
});

/**
 * Fetch all products (optionally filtered by collection).
 * Returns empty array on error to prevent UI crashes.
 */
export const getProducts = cache(async (options?: { collection?: string; limit?: number; sort?: 'newest' | 'price-asc' | 'price-desc' }): Promise<Product[]> => {
    // Try Firestore only if available (client-side or server with connection)
    const db = getDb();
    if (db) {
    try {
        let q: Query = collection(db, "products");

        if (options?.collection) {
            // Normalize collection name for consistent querying
            const formattedCollection = options.collection.charAt(0).toUpperCase() + options.collection.slice(1).toLowerCase();
            q = query(q, where("collection", "==", formattedCollection));
        }

        // Apply sorting - requires Firestore index for compound queries
        if (options?.sort === 'newest') {
            q = query(q, orderBy("createdAt", "desc"));
        } else if (options?.sort === 'price-asc') {
            q = query(q, orderBy("price", "asc"));
        } else if (options?.sort === 'price-desc') {
            q = query(q, orderBy("price", "desc"));
        }

        // Apply limit to prevent excessive data transfer
        const effectiveLimit = options?.limit && options.limit > 0 && options.limit <= 100
            ? options.limit
            : undefined;

        if (effectiveLimit) {
            q = query(q, limit(effectiveLimit));
        }

        const querySnapshot = await getDocs(q);
        const products: Product[] = [];

        // Validate each product before adding to results
        for (const doc of querySnapshot.docs) {
            const data = { id: doc.id, ...doc.data() };
            if (isValidProduct(data)) {
                products.push(data);
            }
        }

        if (products.length > 0) return products;

    } catch (error) {
            // Silently fall through to asset-based data on error
        logError("getProducts", error, { options });
        }
    }

    // Use asset-based discovery (single source of truth)
    let products = getAllProductsFromAssets();

    // Filter by collection if specified
    if (options?.collection) {
        const formattedCollection = options.collection.charAt(0).toUpperCase() + options.collection.slice(1).toLowerCase();
        products = products.filter(p => p.collection.toLowerCase() === options.collection?.toLowerCase());
    }

    // Apply sorting (for luxury watches, we maintain a consistent order - collection then name)
    // 'newest' is not applicable as we don't track creation dates, so we maintain natural order
    if (options?.sort === 'price-asc') {
        products.sort((a, b) => a.price - b.price);
    } else if (options?.sort === 'price-desc') {
        products.sort((a, b) => b.price - a.price);
    }
    // Default: already sorted by collection then name from asset discovery

    // Apply limit
    if (options?.limit && options.limit > 0 && options.limit <= 100) {
        products = products.slice(0, options.limit);
    }

    return products;
});

import { initializeApp, getApps } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

/**
 * Seed script for populating Firestore with initial product data.
 * 
 * Usage: npx ts-node scripts/seed-firestore.ts
 * 
 * Note: Ensure Firebase Admin credentials are configured via:
 * - GOOGLE_APPLICATION_CREDENTIALS environment variable, or
 * - Default credentials from gcloud CLI, or
 * - Service account key file
 */

// Initialize Firebase Admin
// Uses default credentials from environment or gcloud CLI
if (!getApps().length) {
    const projectId = process.env.FIREBASE_PROJECT_ID || "clement-and-co";
    
    try {
        initializeApp({
            projectId,
        });
    } catch (error) {
        console.error("Failed to initialize Firebase Admin:", error);
        console.error("Ensure Firebase Admin credentials are configured.");
        process.exit(1);
    }
}

const db = getFirestore();

interface Product {
    name: string;
    slug: string;
    description: string;
    gemstoneType: "Ruby" | "Emerald" | "Diamond" | "None";
    price: number;
    collection: "Regent" | "Vanguard" | "Astralis";
    images: string[];
    specs: Record<string, string>;
    createdAt: FieldValue;
    availability: "available" | "limited" | "sold-out";
}

const products: Product[] = [
    // Regent Collection
    {
        name: "Regent Marquise",
        slug: "regent-marquise",
        description: "A timeless classic featuring a diamond-encrusted bezel and a hand-stitched alligator strap. The Regent Marquise embodies the pinnacle of traditional horology.",
        gemstoneType: "Diamond",
        price: 25000,
        collection: "Regent",
        images: [
            "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1999&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1894&auto=format&fit=crop"
        ],
        specs: {
            movement: "Automatic Caliber C-25",
            caseMaterial: "18k Rose Gold",
            caseDiameter: "40mm",
            waterResistance: "50m",
            strap: "Alligator Leather"
        },
        createdAt: FieldValue.serverTimestamp(),
        availability: "available"
    },
    {
        name: "Regent Estoria",
        slug: "regent-estoria",
        description: "Elegant and understated, the Estoria features a guilloché dial and slim profile, perfect for the modern gentleman.",
        gemstoneType: "None",
        price: 18500,
        collection: "Regent",
        images: [
            "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop"
        ],
        specs: {
            movement: "Manual Wind Caliber C-12",
            caseMaterial: "Platinum",
            caseDiameter: "38mm",
            waterResistance: "30m",
            strap: "Calfskin Leather"
        },
        createdAt: FieldValue.serverTimestamp(),
        availability: "available"
    },

    // Vanguard Collection
    {
        name: "Vanguard Chronique",
        slug: "vanguard-chronique",
        description: "A robust chronograph designed for precision and durability. The Chronique features a titanium case and a high-frequency movement.",
        gemstoneType: "None",
        price: 32000,
        collection: "Vanguard",
        images: [
            "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=2070&auto=format&fit=crop"
        ],
        specs: {
            movement: "Automatic Chronograph C-50",
            caseMaterial: "Titanium Grade 5",
            caseDiameter: "42mm",
            waterResistance: "100m",
            strap: "Rubber"
        },
        createdAt: FieldValue.serverTimestamp(),
        availability: "available"
    },
    {
        name: "Vanguard AeroSport",
        slug: "vanguard-aerosport",
        description: "Inspired by aviation, the AeroSport offers exceptional legibility and a dual-time complication for the global traveler.",
        gemstoneType: "None",
        price: 28000,
        collection: "Vanguard",
        images: [
            "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=1974&auto=format&fit=crop"
        ],
        specs: {
            movement: "Automatic GMT Caliber C-45",
            caseMaterial: "Black Ceramic",
            caseDiameter: "44mm",
            waterResistance: "200m",
            strap: "Canvas"
        },
        createdAt: FieldValue.serverTimestamp(),
        availability: "limited"
    },

    // Astralis Collection
    {
        name: "Astralis Celestium",
        slug: "astralis-celestium",
        description: "A masterpiece of astronomical complications, featuring a moonphase and perpetual calendar. The dial is crafted from meteorite.",
        gemstoneType: "Diamond",
        price: 85000,
        collection: "Astralis",
        images: [
            "https://images.unsplash.com/photo-1612817288484-9691c9519be9?q=80&w=1974&auto=format&fit=crop"
        ],
        specs: {
            movement: "Perpetual Calendar Caliber C-99",
            caseMaterial: "18k White Gold",
            caseDiameter: "41mm",
            waterResistance: "50m",
            strap: "Alligator Leather"
        },
        createdAt: FieldValue.serverTimestamp(),
        availability: "limited"
    },
    {
        name: "Astralis Noctura",
        slug: "astralis-noctura",
        description: "Capturing the beauty of the night sky, the Noctura features a deep blue aventurine dial and diamond hour markers.",
        gemstoneType: "Diamond",
        price: 45000,
        collection: "Astralis",
        images: [
            "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?q=80&w=2088&auto=format&fit=crop"
        ],
        specs: {
            movement: "Automatic Caliber C-30",
            caseMaterial: "Stainless Steel",
            caseDiameter: "39mm",
            waterResistance: "50m",
            strap: "Satin"
        },
        createdAt: FieldValue.serverTimestamp(),
        availability: "available"
    }
];

/**
 * Validates product data before seeding to ensure data integrity.
 */
function validateProduct(product: Product): boolean {
    return (
        typeof product.name === "string" &&
        product.name.trim().length > 0 &&
        typeof product.slug === "string" &&
        product.slug.trim().length > 0 &&
        typeof product.price === "number" &&
        product.price >= 0 &&
        Array.isArray(product.images) &&
        product.images.length > 0 &&
        typeof product.collection === "string" &&
        ["Regent", "Vanguard", "Astralis"].includes(product.collection)
    );
}

/**
 * Seeds Firestore with product data.
 * Uses batched writes for efficiency and atomicity.
 */
async function seedFirestore(): Promise<void> {
    console.log("Starting Firestore seed...");
    console.log(`Processing ${products.length} products...`);

    // Validate all products before processing
    const invalidProducts = products.filter(p => !validateProduct(p));
    if (invalidProducts.length > 0) {
        console.error(`Found ${invalidProducts.length} invalid products. Aborting seed.`);
        invalidProducts.forEach((p, idx) => {
            console.error(`Invalid product at index ${idx}:`, p);
        });
        process.exit(1);
    }

    // Firestore batch limit is 500 operations
    const BATCH_SIZE = 500;
    const batches: FirebaseFirestore.WriteBatch[] = [];
    let currentBatch = db.batch();
    let operationCount = 0;

    for (const product of products) {
        // 1. Add to main 'products' collection
        const productRef = db.collection("products").doc(product.slug);
        currentBatch.set(productRef, product);
        operationCount++;

        // 2. Add to collection-specific subcollection (e.g., collections/regent/products/slug)
        // Note: We normalize the collection name to lowercase for the path
        const collectionPath = `collections/${product.collection.toLowerCase()}/products`;
        const collectionProductRef = db.collection(collectionPath).doc(product.slug);
        currentBatch.set(collectionProductRef, product);
        operationCount++;

        // Start new batch if we've reached the limit
        if (operationCount >= BATCH_SIZE) {
            batches.push(currentBatch);
            currentBatch = db.batch();
            operationCount = 0;
        }
    }

    // Add the last batch if it has operations
    if (operationCount > 0) {
        batches.push(currentBatch);
    }

    // Execute all batches sequentially
    try {
        for (let i = 0; i < batches.length; i++) {
            console.log(`Committing batch ${i + 1} of ${batches.length}...`);
            await batches[i].commit();
        }
        
        console.log(`Successfully seeded Firestore with ${products.length} products!`);
        console.log(`Total operations: ${products.length * 2} (products + collection references)`);
    } catch (error) {
        console.error("Error seeding Firestore:", error);
        if (error instanceof Error) {
            console.error("Error details:", error.message);
            console.error("Stack trace:", error.stack);
        }
        process.exit(1);
    }
}

// Execute seed script
seedFirestore()
    .then(() => {
        console.log("Seed script completed successfully.");
        process.exit(0);
    })
    .catch((error) => {
        console.error("Fatal error in seed script:", error);
        process.exit(1);
    });

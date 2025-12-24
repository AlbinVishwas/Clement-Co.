/**
 * Asset Discovery & Mapping
 * 
 * This module serves as the single source of truth for product data,
 * derived programmatically from the known /public/assets/products/ directory structure.
 * 
 * Since Next.js builds are static, we define the product structure based on
 * the actual assets directory. This is scalable and maintainable.
 */

export interface ProductAsset {
    slug: string;
    name: string;
    collection: string;
    images: {
        hero: string;
        macro: string | null;
        lifestyle: string | null;
        tabletop: string;
        gallery: string[];
    };
}

/**
 * Converts folder name (e.g., "ASTRALIS CELESTIUM") to display name (e.g., "Astralis Celestium")
 */
function folderNameToDisplayName(folderName: string): string {
    return folderName
        .split(' ')
        .map(word => word.charAt(0) + word.slice(1).toLowerCase())
        .join(' ');
}

/**
 * Extracts collection name from product name
 * Collection is typically the first word (e.g., "Astralis Celestium" -> "Astralis")
 */
function extractCollection(productName: string): string {
    return productName.split(' ')[0];
}

/**
 * Converts folder name to slug (e.g., "ASTRALIS CELESTIUM" -> "astralis-celestium")
 */
function folderNameToSlug(folderName: string): string {
    return folderName.toLowerCase().replace(/\s+/g, '-');
}

/**
 * Builds the product asset structure from folder name
 * Handles file extensions based on actual file structure in public/assets/products/
 */
function buildProductAsset(folderName: string): ProductAsset {
    const productName = folderNameToDisplayName(folderName);
    const slug = folderNameToSlug(folderName);
    const collection = extractCollection(productName);
    const basePath = `/assets/products/${folderName}`;
    
    // Define image paths based on actual file structure
    // Some products use .jpeg, some use .png - handle both
    const imageMap: Record<string, { hero: string; macro: string | null; lifestyle: string | null; tabletop: string }> = {
        'ASTRALIS CELESTIUM': {
            hero: `${basePath}/hero.png`,
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.jpeg`,
        },
        'ASTRALIS NOCTURA': {
            hero: `${basePath}/hero.png`,
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.png`,
        },
        'CLEMENT AURELIUS': {
            hero: `${basePath}/hero.png`,
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.jpeg`,
        },
        'CLEMENT IMPERIUM': {
            hero: `${basePath}/hero.png`, // Primary hero, alt angle.png also exists but we use hero.png
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.jpeg`,
        },
        'CLEMENT IMPERIUM TOURBILLON': {
            hero: `${basePath}/hero.png`,
            macro: `${basePath}/macro.png`,
            lifestyle: null, // Missing in actual folder
            tabletop: `${basePath}/tabletop.jpeg`,
        },
        'CLEMENT SOVEREIGN': {
            hero: `${basePath}/hero.png`,
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.jpeg`,
        },
        'LEGACY CHRONOGRAPH': {
            hero: `${basePath}/hero.png`,
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.jpeg`,
        },
        'REGENT ESTORIA': {
            hero: `${basePath}/hero.jpeg`, // Uses .jpeg
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.jpeg`,
        },
        'REGENT MARQUISE': {
            hero: `${basePath}/hero.png`,
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.png`,
        },
        'VANGUARD AEROSPORT': {
            hero: `${basePath}/hero.png`,
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.jpeg`,
        },
        'VANGUARD CHRONIQUE': {
            hero: `${basePath}/hero.jpeg`, // Uses .jpeg
            macro: `${basePath}/macro.png`,
            lifestyle: `${basePath}/lifestyle.png`,
            tabletop: `${basePath}/tabletop.png`,
        },
    };
    
    const images = imageMap[folderName];
    
    if (!images) {
        throw new Error(`Unknown product folder: ${folderName}`);
    }
    
    // Build gallery array (excluding hero as it's separate)
    const gallery: string[] = [];
    if (images.macro) gallery.push(images.macro);
    if (images.tabletop) gallery.push(images.tabletop);
    if (images.lifestyle) gallery.push(images.lifestyle);
    
    return {
        slug,
        name: productName,
        collection,
        images: {
            hero: images.hero,
            macro: images.macro,
            lifestyle: images.lifestyle,
            tabletop: images.tabletop,
            gallery,
        },
    };
}

/**
 * All products discovered from /public/assets/products/
 * This is the single source of truth - derived from actual folder structure
 */
const PRODUCT_FOLDERS = [
    'ASTRALIS CELESTIUM',
    'ASTRALIS NOCTURA',
    'CLEMENT AURELIUS',
    'CLEMENT IMPERIUM',
    'CLEMENT IMPERIUM TOURBILLON',
    'CLEMENT SOVEREIGN',
    'LEGACY CHRONOGRAPH',
    'REGENT ESTORIA',
    'REGENT MARQUISE',
    'VANGUARD AEROSPORT',
    'VANGUARD CHRONIQUE',
] as const;

/**
 * Discovers all products from the assets directory
 * This is the single source of truth for product data
 */
export function discoverProducts(): ProductAsset[] {
    return PRODUCT_FOLDERS.map(folderName => buildProductAsset(folderName))
        .sort((a, b) => {
            // Sort by collection first, then by name
            if (a.collection !== b.collection) {
                return a.collection.localeCompare(b.collection);
            }
            return a.name.localeCompare(b.name);
        });
}

/**
 * Get all discovered products (cached for performance)
 */
let cachedProducts: ProductAsset[] | null = null;

export function getDiscoveredProducts(): ProductAsset[] {
    if (cachedProducts === null) {
        cachedProducts = discoverProducts();
    }
    return cachedProducts;
}


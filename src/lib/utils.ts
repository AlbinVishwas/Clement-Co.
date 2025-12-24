import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/**
 * Get asset path for a product image
 * @deprecated Use Product.heroImage or Product.images array instead
 * This function is kept for backward compatibility but may not handle all file extensions correctly
 */
export function getAssetPath(productName: string, type: 'hero' | 'macro' | 'tabletop' | 'lifestyle') {
    // Convert product name to folder name format (e.g., "Clement Aurelius" -> "CLEMENT AURELIUS")
    const folderName = productName.toUpperCase();

    // Map types to file extensions/names based on the observed structure
    // Structure: assets/products/[Model]/[type].[ext]
    // Note: Some products use .jpeg for hero/tabletop (e.g., REGENT ESTORIA, VANGUARD CHRONIQUE)
    // This function defaults to .png for hero, but actual files may use .jpeg
    // Prefer using Product.heroImage or Product.images from the product data instead

    const filename = type === 'tabletop' ? `${type}.jpeg` : `${type}.png`;

    return `/assets/products/${folderName}/${filename}`;
}

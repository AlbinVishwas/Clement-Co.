/**
 * Series Data Structure
 * 
 * Defines the 5 luxury watch series for the Collections page.
 * Each series represents a family of watches with shared design language and heritage.
 */

export interface Series {
    name: string;
    slug: string;
    description: string;
    backgroundImage: string;
    href: string;
}

/**
 * All watch series in the Clement & Co. collection
 * Ordered to create visual hierarchy and storytelling flow
 */
export const SERIES: Series[] = [
    {
        name: "Regent",
        slug: "regent",
        description: "Elegant heritage timepieces inspired by classical design and refined craftsmanship.",
        backgroundImage: "/assets/products/REGENT MARQUISE/macro.png",
        href: "/collections/regent",
    },
    {
        name: "Clement",
        slug: "clement",
        description: "The cornerstone collection. Sophisticated watches that embody timeless luxury.",
        backgroundImage: "/assets/products/CLEMENT IMPERIUM/macro.png",
        href: "/collections/clement",
    },
    {
        name: "Legacy",
        slug: "legacy",
        description: "Limited edition pieces celebrating horological tradition and innovation.",
        backgroundImage: "/assets/products/LEGACY CHRONOGRAPH/macro.png",
        href: "/collections/legacy",
    },
    {
        name: "Vanguard",
        slug: "vanguard",
        description: "Performance-driven timepieces engineered for modern adventurers.",
        backgroundImage: "/assets/products/VANGUARD AEROSPORT/macro.png",
        href: "/collections/vanguard",
    },
    {
        name: "Astralis",
        slug: "astralis",
        description: "Celestial-inspired masterpieces that capture the wonder of the cosmos.",
        backgroundImage: "/assets/products/ASTRALIS CELESTIUM/macro.png",
        href: "/collections/astralis",
    },
];

/**
 * Get series by slug
 */
export function getSeriesBySlug(slug: string): Series | undefined {
    return SERIES.find(s => s.slug === slug.toLowerCase());
}

/**
 * Get all series
 */
export function getAllSeries(): Series[] {
    return SERIES;
}

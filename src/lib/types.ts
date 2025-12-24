/**
 * Centralized types for the application.
 * Helps avoid circular dependencies by decoupling type definitions from implementation.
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

export interface ProductContent {
    description: string;
    originStory: string[];
    designInspiration: string[];
}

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

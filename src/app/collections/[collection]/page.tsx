import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProducts, formatPrice, type Product } from "@/lib/products";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

// Generate static params for all collections discovered from assets
export async function generateStaticParams() {
    const { getProducts } = await import("@/lib/products");
    const products = await getProducts();
    
    // Extract unique collection names and convert to lowercase slugs
    const collections = Array.from(new Set(products.map(p => p.collection.toLowerCase())));
    
    return collections.map(collection => ({ collection }));
}

export async function generateMetadata({ params }: { params: Promise<{ collection: string }> }) {
    const { collection } = await params;
    const title = collection.charAt(0).toUpperCase() + collection.slice(1);
    return {
        title: `${title} Collection | Clement & Co.`,
        description: `Explore the ${title} collection. Masterpieces of horology.`,
    };
}

import { CollectionHero } from "@/components/product/CollectionHero";
import { getAssetPath } from "@/lib/utils";

// ... imports

export default async function CollectionPage({ params }: { params: Promise<{ collection: string }> }) {
    const { collection } = await params;
    const products = await getProducts({ collection });

    if (!products.length) {
        // Optional: Handle empty collection or 404 if strictly required
        // notFound(); 
    }

    const collectionTitle = collection.charAt(0).toUpperCase() + collection.slice(1);

    // Use the first product's macro image as the collection header
    // For luxury brands, the first product typically represents the collection essence
    const headerProduct = products[0];
    const headerImage = headerProduct 
        ? (headerProduct.images.find(img => img.includes('macro')) || headerProduct.heroImage)
        : getAssetPath("Regent Marquise", "macro");

    return (
        <main className="min-h-screen bg-primary-navy">
            <Header />

            {/* Hero Section */}
            <CollectionHero
                title={collectionTitle}
                description={`Discover the essence of ${collectionTitle}. Where tradition meets innovation.`}
                imageSrc={headerImage}
            />

            {/* Product Grid */}
            <section className="py-24 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.slug} // Use slug for the link
                                name={product.name}
                                image={product.heroImage}
                                collection={product.collection}
                            />
                        ))}
                    </div>

                    {products.length === 0 && (
                        <div className="text-center py-24">
                            <p className="text-secondary-silver text-lg">
                                No timepieces found in this collection.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}

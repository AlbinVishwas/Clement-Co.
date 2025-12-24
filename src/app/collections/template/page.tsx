import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CollectionHero } from "@/components/product/CollectionHero";
import { FilterBar } from "@/components/product/FilterBar";
import { ProductGrid } from "@/components/product/ProductGrid";

export default function CollectionTemplate() {
    return (
        <main className="min-h-screen bg-primary-navy">
            {/* Note: Header is usually in layout.tsx, but including here for template completeness if needed, 
                or assuming it's part of the global layout. We'll skip rendering it if it's global. 
                For this template, we'll focus on the page content. */}

            <CollectionHero
                title="The Regent Collection"
                description="A masterclass in understated elegance. Inspired by the grand halls of European aristocracy, the Regent collection embodies sophisticated restraint and precision."
                imageSrc="/assets/images/models/sample/watch-lifestyle-marble.png"
            />

            <FilterBar />

            <ProductGrid products={[]} />

            <Footer />
        </main>
    );
}

import React from "react";
import { Footer } from "@/components/layout/Footer";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductDetails } from "@/components/product/ProductDetails";
import { TechSpecs } from "@/components/product/TechSpecs";

export default function ProductTemplate() {
    return (
        <main className="min-h-screen bg-primary-navy">
            {/* Breadcrumb Placeholder */}
            <div className="mx-auto max-w-7xl px-6 py-6 lg:px-12">
                <span className="font-sans text-xs text-secondary-silver/60 uppercase tracking-widest">
                    Collections / The Regent / Emerald Baguette
                </span>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-12 pb-24">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
                    {/* Left Column: Gallery */}
                    <div>
                        <ProductGallery />
                    </div>

                    {/* Right Column: Details */}
                    <div className="lg:sticky lg:top-24 lg:h-fit">
                        <ProductDetails />
                    </div>
                </div>

                {/* Full Width Specs Section */}
                <div className="mt-24 max-w-4xl">
                    <TechSpecs />
                </div>
            </div>

            <Footer />
        </main>
    );
}

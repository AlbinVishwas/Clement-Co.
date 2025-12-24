import React from "react";
import { Button } from "@/components/ui/Button";

export const ProductDetails = () => {
    return (
        <div className="flex flex-col space-y-8">
            {/* Header */}
            <div className="space-y-2 border-b border-secondary-silver/10 pb-6">
                <h2 className="font-sans text-sm font-medium uppercase tracking-widest text-primary-gold">
                    The Regent Collection
                </h2>
                <h1 className="font-serif text-4xl text-primary-white md:text-5xl">
                    Emerald Baguette
                </h1>
                <p className="font-sans text-2xl text-secondary-silver">
                    $125,000
                </p>
            </div>

            {/* Description */}
            <div className="space-y-4">
                <p className="font-sans text-secondary-silver/80 leading-relaxed">
                    A masterpiece of gem-setting and horological engineering. The Regent Emerald features
                    48 baguette-cut emeralds set into a platinum case, framing a deep navy sunburst dial.
                    Powered by the Caliber CC-900 automatic movement, it offers a 72-hour power reserve
                    and unparalleled precision.
                </p>
                <ul className="list-disc list-inside font-sans text-sm text-secondary-silver/60 space-y-1">
                    <li>Platinum 950 Case (42mm)</li>
                    <li>48 Baguette-cut Zambian Emeralds (~3.5 cts)</li>
                    <li>Navy Alligator Strap</li>
                    <li>Water Resistant to 50m</li>
                </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 pt-4">
                <Button variant="primary" size="lg" className="w-full">
                    Add to Cart
                </Button>
                <div className="grid grid-cols-2 gap-4">
                    <Button variant="secondary" className="w-full">
                        Book Viewing
                    </Button>
                    <Button variant="secondary" className="w-full">
                        Contact Concierge
                    </Button>
                </div>
            </div>

            {/* Shipping / Warranty */}
            <div className="flex items-center justify-between border-t border-secondary-silver/10 pt-6 text-xs text-secondary-silver/50 font-sans uppercase tracking-wider">
                <span>Free Insured Shipping</span>
                <span>5-Year International Warranty</span>
            </div>
        </div>
    );
};

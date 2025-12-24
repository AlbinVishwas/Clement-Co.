import React from "react";
import { Button } from "@/components/ui/Button";

export const FilterBar = () => {
    return (
        <div className="sticky top-0 z-40 w-full border-b border-secondary-silver/10 bg-primary-navy/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between lg:px-12">

                {/* Filters */}
                <div className="flex flex-wrap gap-2">
                    <span className="mr-2 self-center font-sans text-xs uppercase tracking-widest text-secondary-silver/60">
                        Filter By:
                    </span>
                    <Button variant="secondary" size="sm" className="border-secondary-silver/20 text-xs">
                        Gemstone
                    </Button>
                    <Button variant="secondary" size="sm" className="border-secondary-silver/20 text-xs">
                        Complication
                    </Button>
                    <Button variant="secondary" size="sm" className="border-secondary-silver/20 text-xs">
                        Material
                    </Button>
                </div>

                {/* Sort */}
                <div className="flex items-center gap-2">
                    <span className="font-sans text-xs uppercase tracking-widest text-secondary-silver/60">
                        Sort:
                    </span>
                    <select className="bg-transparent font-sans text-sm text-primary-white focus:outline-none">
                        <option value="featured">Featured</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="newest">Newest Arrivals</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

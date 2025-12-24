"use client";

import React, { useState, useMemo } from "react";
import { isLimitedEdition, type Product } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";

interface CollectionsFilterProps {
    products: Product[];
}

type FilterType = "all" | "limited";

export function CollectionsFilter({ products }: CollectionsFilterProps) {
    const [activeFilter, setActiveFilter] = useState<FilterType>("all");

    // Filter products based on active filter
    const filteredProducts = useMemo(() => {
        if (activeFilter === "limited") {
            return products.filter(product => isLimitedEdition(product.slug));
        }
        return products;
    }, [products, activeFilter]);

    return (
        <>
            {/* Filters */}
            <div className="flex gap-4 mb-12 overflow-x-auto pb-2">
                <button
                    onClick={() => setActiveFilter("all")}
                    className={activeFilter === "all" 
                        ? "text-primary-gold border-b border-primary-gold pb-1 text-sm uppercase tracking-widest whitespace-nowrap transition-colors duration-200" 
                        : "text-secondary-silver hover:text-primary-white border-b border-transparent pb-1 text-sm uppercase tracking-widest whitespace-nowrap transition-colors duration-200"
                    }
                >
                    All
                </button>
                <button
                    onClick={() => setActiveFilter("limited")}
                    className={activeFilter === "limited"
                        ? "text-primary-gold border-b border-primary-gold pb-1 text-sm uppercase tracking-widest whitespace-nowrap transition-colors duration-200"
                        : "text-secondary-silver hover:text-primary-white border-b border-transparent pb-1 text-sm uppercase tracking-widest whitespace-nowrap transition-colors duration-200"
                    }
                >
                    Limited Edition
                </button>
            </div>

            {/* Filtered Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        id={product.slug}
                        name={product.name}
                        image={product.heroImage}
                        collection={product.collection}
                    />
                ))}
            </div>
        </>
    );
}


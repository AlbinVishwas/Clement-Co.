"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";

import { Product } from "@/lib/products";

interface ProductGridProps {
    products: Product[];
}

export const ProductGrid = ({ products }: ProductGridProps) => {
    return (
        <section className="py-24 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.08,
                                delayChildren: 0.1
                            }
                        }
                    }}
                >
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: {
                                        duration: 0.6,
                                        ease: [0.22, 1, 0.36, 1]
                                    }
                                }
                            }}
                        >
                            <ProductCard
                                id={product.slug}
                                name={product.name}
                                image={product.heroImage}
                                collection={product.collection}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                {products.length === 0 && (
                    <div className="text-center py-24">
                        <p className="text-secondary-silver text-lg">
                            No timepieces found in this collection.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

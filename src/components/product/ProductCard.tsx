import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductCardProps {
    id: string;
    name: string;
    image: string;
    collection: string;
    className?: string;
}

export function ProductCard({ id, name, image, collection, className }: ProductCardProps) {
    return (
        <Link
            href={`/products/${id}`}
            className={cn(
                "group block relative bg-secondary-slate/50 overflow-hidden border border-transparent hover:border-primary-gold/30 transition-colors duration-300",
                className
            )}
        >
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    quality={90}
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary-navy/0 group-hover:bg-primary-navy/10 transition-colors duration-300" />
            </div>

            {/* Content */}
            <div className="mt-6 text-center space-y-2">
                <span className="text-primary-gold text-xs font-sans uppercase tracking-widest">
                    {collection}
                </span>
                <h3 className="text-xl font-serif text-primary-white group-hover:text-primary-gold transition-colors duration-300">
                    {name}
                </h3>
                <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className="relative text-secondary-silver text-xs font-sans uppercase tracking-[0.2em] pb-1 inline-block group-hover:text-primary-gold transition-colors duration-200">
                        Details
                        <span className="absolute bottom-0 left-0 w-0 h-px bg-primary-gold transition-all duration-200 group-hover:w-full"></span>
                    </span>
                </div>
            </div>
        </Link>
    );
}

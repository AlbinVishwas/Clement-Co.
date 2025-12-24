import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Series {
    name: string;
    image: string;
    href: string;
}

interface SeriesListProps {
    series: Series[];
}

export function SeriesList({ series }: SeriesListProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {series.map((item) => (
                <Link
                    key={item.name}
                    href={item.href}
                    className="group relative block h-[60vh] min-h-[500px] overflow-hidden w-full"
                >
                    {/* Background Image */}
                    <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-primary-navy/20 group-hover:bg-primary-navy/40 transition-colors duration-500" />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                        <h2 className="text-4xl md:text-5xl font-serif text-primary-white mb-6 tracking-wide">
                            {item.name}
                        </h2>

                        <span className="inline-block px-8 py-3 border border-primary-white/30 text-primary-white text-sm uppercase tracking-[0.2em] backdrop-blur-sm transition-all duration-300 group-hover:bg-primary-white group-hover:text-primary-navy group-hover:border-primary-white">
                            Explore
                        </span>
                    </div>
                </Link>
            ))}
        </div>
    );
}

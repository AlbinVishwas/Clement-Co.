"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SeriesCardProps {
    name: string;
    description: string;
    backgroundImage: string;
    href: string;
    className?: string;
}

/**
 * SeriesCard - Minimal luxury card for series-level navigation
 * 
 * Design principles:
 * - Clean, calm, and editorial
 * - Strong negative space
 * - Luxury restraint in interactions
 * - Theme-appropriate imagery
 * - Precise baseline alignment for titles
 */
export function SeriesCard({
    name,
    description,
    backgroundImage,
    href,
    className
}: SeriesCardProps) {
    return (
        <Link
            href={href}
            className={cn(
                "group relative block h-[70vh] min-h-[600px] overflow-hidden bg-secondary-slate/50 w-full",
                className
            )}
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={backgroundImage}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    quality={90}
                />
                {/* Subtle overlay for readability - calm gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/80 via-primary-navy/30 to-primary-navy/20 transition-colors duration-700 group-hover:from-primary-navy/70" />
            </div>

            {/* Content - Positioned with absolute precision for baseline alignment */}
            <div className="absolute bottom-16 left-0 right-0 flex flex-col items-center px-8 text-center">
                <div className="max-w-xl w-full">
                    {/* Series Name - Elegant serif with precise baseline alignment */}
                    <h2 className="font-serif text-6xl text-primary-white mb-12 tracking-wide leading-none">
                        {name}
                    </h2>

                    {/* Description - Appears on hover with restraint - Fixed height for alignment precision */}
                    <p className="font-sans text-lg text-secondary-silver/90 leading-relaxed mb-8 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 h-[3.5rem] flex items-end justify-center">
                        {description}
                    </p>

                    {/* Minimal CTA - Subtle and refined */}
                    <span className="inline-block px-6 py-2.5 border border-primary-white/20 text-primary-white text-xs uppercase tracking-wider backdrop-blur-sm transition-all duration-300 group-hover:bg-primary-white/10 group-hover:border-primary-white/40">
                        Explore
                    </span>
                </div>
            </div>
        </Link>
    );
}

"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryImage {
    src: string;
    alt: string;
}

interface GalleryCarouselProps {
    images: GalleryImage[];
    className?: string;
}

export function GalleryCarousel({ images, className }: GalleryCarouselProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = current.clientWidth;
            current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    return (
        <div className={cn("relative group", className)}>
            <div
                ref={scrollRef}
                className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                {images.map((image, index) => (
                    <div key={index} className="flex-shrink-0 w-full snap-center relative aspect-[16/9] md:aspect-[21/9]">
                        <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover"
                            sizes="100vw"
                        />
                    </div>
                ))}
            </div>

            {/* Navigation Buttons */}
            <button
                onClick={() => scroll("left")}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-primary-navy/50 text-primary-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary-navy"
                aria-label="Previous image"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={() => scroll("right")}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary-navy/50 text-primary-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary-navy"
                aria-label="Next image"
            >
                <ChevronRight size={24} />
            </button>
        </div>
    );
}

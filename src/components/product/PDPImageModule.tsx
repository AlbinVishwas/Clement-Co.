"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";

const ViewerContainer = dynamic(() => import("@/components/3d/ViewerContainer").then(mod => mod.ViewerContainer), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center bg-secondary-slate/20 rounded-lg animate-pulse">
            <span className="text-secondary-silver text-sm uppercase tracking-widest">
                Loading 3D Model...
            </span>
        </div>
    ),
});

interface PDPImageModuleProps {
    images: string[];
    name: string;
    modelUrl?: string;
}

export function PDPImageModule({ images, name, modelUrl }: PDPImageModuleProps) {
    const [viewMode, setViewMode] = useState<"image" | "3d">("image");
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Smooth scroll behavior - ensure images are centered naturally
    useEffect(() => {
        if (scrollContainerRef.current && viewMode === "image") {
            // Enable smooth scrolling
            scrollContainerRef.current.style.scrollBehavior = "smooth";
        }
    }, [viewMode]);

    return (
        <div className="relative space-y-4">
            {/* Content - either 3D viewer or image gallery */}
            {viewMode === "3d" && modelUrl ? (
                <div className="relative aspect-[4/3] bg-secondary-slate/30 overflow-hidden rounded-lg">
                    <ViewerContainer modelUrl={modelUrl} />
                </div>
            ) : (
                <div
                    ref={scrollContainerRef}
                    className="relative aspect-[4/3] bg-secondary-slate/30 overflow-x-auto overflow-y-hidden rounded-lg scrollbar-hide"
                    style={{
                        scrollBehavior: "smooth",
                        WebkitOverflowScrolling: "touch",
                    }}
                >
                    <div className="flex h-full" style={{ width: `${images.length * 100}%` }}>
                        {images.map((img, index) => (
                            <div
                                key={index}
                                className="relative h-full flex-shrink-0"
                                style={{ width: `${100 / images.length}%` }}
                            >
                                <Image
                                    src={img}
                                    alt={`${name} - View ${index + 1}`}
                                    fill
                                    className="object-contain"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    quality={95}
                                    priority={index === 0}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 3D Toggle - only show if modelUrl exists */}
            {modelUrl && (
                <div className="absolute top-4 right-4 z-10 flex space-x-2 bg-primary-navy/80 backdrop-blur-sm p-1 rounded-full border border-primary-white/10">
                    <button
                        onClick={() => setViewMode("image")}
                        className={cn(
                            "px-3 py-1 text-xs font-sans uppercase tracking-widest rounded-full transition-colors",
                            viewMode === "image" ? "bg-primary-gold text-primary-navy" : "text-primary-white hover:text-primary-gold"
                        )}
                    >
                        Image
                    </button>
                    <button
                        onClick={() => setViewMode("3d")}
                        className={cn(
                            "px-3 py-1 text-xs font-sans uppercase tracking-widest rounded-full transition-colors",
                            viewMode === "3d" ? "bg-primary-gold text-primary-navy" : "text-primary-white hover:text-primary-gold"
                        )}
                    >
                        3D View
                    </button>
                </div>
            )}
        </div>
    );
}

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Mock images if not provided via props
const IMAGES = [
    "/assets/images/models/sample/watch-emerald-front.png",
    "/assets/images/models/sample/watch-tourbillon-macro.png",
    "/assets/images/models/sample/hero-watch.png",
    "/assets/images/models/sample/watch-lifestyle-marble.png"
];

interface ProductGalleryProps {
    images?: string[];
}

export const ProductGallery = ({ images = IMAGES }: ProductGalleryProps) => {
    const [isExpanded, setIsExpanded] = useState(false);

    // Filter out valid images
    const validImages = images.filter(Boolean);

    return (
        <>
            {/* Default Horizontal Scroll View */}
            <div className="w-full overflow-x-auto pb-4 hide-scrollbar cursor-pointer" onClick={() => setIsExpanded(true)}>
                <div className="flex gap-4 min-w-full">
                    {validImages.map((src, index) => (
                        <div
                            key={index}
                            className="relative flex-none w-[85vw] md:w-[45vw] lg:w-[30vw] aspect-[4/3] bg-secondary-slate/30 overflow-hidden"
                        >
                            <img
                                src={src}
                                alt={`View ${index + 1}`}
                                className="h-full w-full object-contain p-4 md:p-8 transition-transform duration-500 hover:scale-105"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Expanded View Overlay */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-primary-navy/90 backdrop-blur-sm"
                        onClick={() => setIsExpanded(false)}
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-6 right-6 text-primary-white/50 hover:text-primary-white transition-colors p-2"
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsExpanded(false);
                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>

                        {/* Expanded Content Container */}
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="w-[90vw] md:w-[75vw] h-[70vh] overflow-hidden"
                            onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()} // Prevent closing when clicking content
                        >
                            <div className="w-full h-full overflow-x-auto hide-scrollbar flex items-center gap-8 px-4">
                                {validImages.map((src, index) => (
                                    <div
                                        key={index}
                                        className="relative flex-none h-full aspect-[4/3] flex items-center justify-center"
                                    >
                                        <img
                                            src={src}
                                            alt={`Expanded View ${index + 1}`}
                                            className="max-h-full max-w-full object-contain"
                                        />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

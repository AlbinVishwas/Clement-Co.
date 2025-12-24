"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface CollectionHeroProps {
    title: string;
    description: string;
    imageSrc: string;
}

export const CollectionHero = ({ title, description, imageSrc }: CollectionHeroProps) => {
    return (
        <section className="relative h-[70vh] min-h-[600px] w-full overflow-hidden">
            {/* Background Image with Parallax-like feel (but strictly controlled) */}
            <motion.div
                className="absolute inset-0 z-0"
                initial={{ scale: 1.05, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-primary-navy/40" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col justify-center items-center text-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                >
                    <h1 className="font-serif text-5xl text-primary-white md:text-7xl mb-6 tracking-wide">
                        {title}
                    </h1>
                    <p className="max-w-2xl font-sans text-lg text-secondary-silver/90 md:text-xl leading-relaxed mx-auto">
                        {description}
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

import React from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

interface NarrativeSectionProps {
    title: string;
    subtitle: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    reversed?: boolean;
}

export const NarrativeSection = ({
    title,
    subtitle,
    description,
    imageSrc,
    imageAlt,
    reversed = false,
}: NarrativeSectionProps) => {
    return (
        <section className="bg-secondary-slate py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:gap-24 lg:px-12">
                {/* Text Content */}
                <div className={`flex flex-col justify-center space-y-8 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="space-y-4">
                        <span className="font-sans text-sm font-medium uppercase tracking-widest text-primary-gold">
                            {subtitle}
                        </span>
                        <h2 className="font-serif text-3xl text-primary-white md:text-4xl lg:text-5xl">
                            {title}
                        </h2>
                    </div>

                    <p className="font-sans text-lg leading-relaxed text-secondary-silver/80">
                        {description}
                    </p>

                    <div>
                        <Link href="/about">
                            <Button variant="secondary">
                                Read the Story
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Image Content */}
                <div className={`relative aspect-[4/5] w-full overflow-hidden rounded-sm ${reversed ? "lg:order-1" : "lg:order-2"}`}>
                    <img
                        src={imageSrc}
                        alt={imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    {/* Inner Border Effect */}
                    <div className="absolute inset-4 border border-primary-white/10 pointer-events-none" />
                </div>
            </div>
        </section>
    );
};

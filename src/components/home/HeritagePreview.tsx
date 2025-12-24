import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const HeritagePreview = () => {
    return (
        <section className="py-32 bg-secondary-slate relative">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative h-[600px] w-full overflow-hidden group">
                        <Image
                            src="/assets/products/sample/watch-lifestyle-marble.png"
                            alt="Clement & Co. Heritage"
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-primary-navy/20 group-hover:bg-transparent transition-colors duration-500" />
                    </div>

                    <div className="space-y-10">
                        <SectionHeader
                            title="A Century of Excellence"
                            subtitle="Since 1925"
                            centered={false}
                        />
                        <div className="space-y-6 text-secondary-silver text-lg font-light leading-relaxed">
                            <p>
                                Born in the Swiss Jura, Clement & Co. has stood as a bastion of independent watchmaking for over a century.
                                While the world hastened, we slowed down, dedicating ourselves to the preservation of traditional
                                hand-finishing techniques.
                            </p>
                            <p>
                                From our first pocket watch to the modern complications of today, our commitment remains unchanged:
                                to craft instruments of time that are worthy of passing down.
                            </p>
                        </div>
                        <Link href="/about">
                            <Button variant="secondary">
                                Discover Our Story
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

import React from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const CraftsmanshipHighlight = () => {
    return (
        <section className="py-32 bg-primary-navy relative overflow-hidden">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5 space-y-10 order-2 lg:order-1">
                        <SectionHeader
                            title="Uncompromising Craft"
                            subtitle="The Art of Horology"
                            centered={false}
                        />
                        <div className="space-y-6 text-secondary-silver text-lg font-light leading-relaxed">
                            <p>
                                A Clement & Co. timepiece is not assembled; it is orchestrated.
                                Each movement is a symphony of hundreds of components, working in perfect harmony.
                            </p>
                            <ul className="space-y-4 pt-4">
                                <li className="flex items-center space-x-4">
                                    <span className="h-px w-8 bg-primary-gold" />
                                    <span className="text-primary-white font-serif text-xl">Hand-Chamfered Bridges</span>
                                </li>
                                <li className="flex items-center space-x-4">
                                    <span className="h-px w-8 bg-primary-gold" />
                                    <span className="text-primary-white font-serif text-xl">Grand Feu Enamel Dials</span>
                                </li>
                                <li className="flex items-center space-x-4">
                                    <span className="h-px w-8 bg-primary-gold" />
                                    <span className="text-primary-white font-serif text-xl">In-House Calibers</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-7 relative w-full order-1 lg:order-2 aspect-[4/3] lg:aspect-[16/9]">
                        <Image
                            src="/assets/products/sample/watch-tourbillon-macro.png"
                            alt="Movement Detail"
                            fill
                            className="object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-primary-navy/20 to-primary-navy/80 lg:via-primary-navy/10 lg:to-primary-navy/50" />
                    </div>
                </div>
            </div>
        </section>
    );
};

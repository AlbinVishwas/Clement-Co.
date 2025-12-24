import React from "react";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-primary-navy">
            <Header />

            {/* Hero */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/assets/backgrounds/backdrop.png"
                        alt="Clement & Co. Heritage Backdrop"
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary-navy/30 via-primary-navy/20 to-primary-navy" />
                </div>
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <span className="text-primary-gold text-sm font-sans uppercase tracking-[0.3em] mb-6 block">Est. 1925</span>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary-white mb-8 leading-tight">
                        Where Time Finds <br /> Its Legacy.
                    </h1>
                    <p className="text-xl text-secondary-silver max-w-2xl mx-auto font-light leading-relaxed">
                        A century of uncompromising excellence, crafted for those who understand the value of a moment.
                    </p>
                </div>
            </section>

            <div className="container-custom py-32 space-y-32">
                {/* Section 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div className="space-y-8">
                        <SectionHeader title="The Beginning" subtitle="1925" centered={false} />
                        <div className="space-y-6 text-secondary-silver text-lg leading-relaxed font-light">
                            <p>
                                Founded in the heart of the Swiss Jura mountains, Clement & Co. began with a singular vision: to create timepieces that transcend generations. Our founder, Henri Clement, believed that a watch was not merely an instrument of time, but a companion for life's most defining moments.
                            </p>
                            <p>
                                In an era of mass production, we chose the path of resistance. Every component, every bridge, and every screw was finished by hand, setting a standard that remains our hallmark today.
                            </p>
                        </div>
                    </div>
                    <div className="relative h-[600px] w-full overflow-hidden">
                        <Image
                            src="/assets/products/sample/watch-lifestyle-marble.png"
                            alt="Vintage Watch on Marble"
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-out"
                        />
                    </div>
                </div>

                {/* Section 2 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center lg:flex-row-reverse">
                    <div className="relative h-[600px] w-full lg:order-2 overflow-hidden">
                        <Image
                            src="/assets/backgrounds/modern-mastery.png"
                            alt="Modern Mastery Craftsmanship"
                            fill
                            className="object-cover scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
                        />
                    </div>
                    <div className="space-y-8 lg:order-1">
                        <SectionHeader title="Modern Mastery" subtitle="Today" centered={false} />
                        <div className="space-y-6 text-secondary-silver text-lg leading-relaxed font-light">
                            <p>
                                Today, we continue to honor that legacy by blending traditional craftsmanship with modern innovation. Every Clement & Co. timepiece is a result of hundreds of hours of meticulous labor, ensuring that when you wear one of our watches, you are wearing a piece of history.
                            </p>
                            <p>
                                We do not chase trends. We define them through restraint, precision, and an unwavering commitment to the art of horology.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}

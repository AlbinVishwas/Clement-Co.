import React from "react";
import { getAllSeries } from "@/lib/series";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SeriesCard } from "@/components/collections/SeriesCard";

export default function CollectionsPage() {
    const series = getAllSeries();

    return (
        <main className="min-h-screen bg-primary-navy">
            <Header />
            <div className="pt-32 pb-20 container-custom">
                <Breadcrumbs items={[{ label: "Collections" }]} className="mb-8" />
                <SectionHeader
                    title="Our Collections"
                    subtitle="Explore five distinct series, each with its own heritage and identity"
                />

                {/* Series Grid - Flexible layout with automatic centering for incomplete rows */}
                <div className="flex flex-wrap justify-center gap-8 mt-16">
                    {series.map((item) => (
                        <div key={item.slug} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]">
                            <SeriesCard
                                name={item.name}
                                description={item.description}
                                backgroundImage={item.backgroundImage}
                                href={item.href}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}

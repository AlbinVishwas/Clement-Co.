import React from "react";
import { Card } from "@/components/ui/Card";

export const FeatureSection = () => {
    const features = [
        {
            title: "Swiss Precision",
            description: "Powered by COSC-certified movements, ensuring accuracy that rivals the stars.",
            icon: (
                <svg className="h-8 w-8 text-primary-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
        {
            title: "Artisan Craftsmanship",
            description: "Hand-finished surfaces and meticulous assembly by master watchmakers in Geneva.",
            icon: (
                <svg className="h-8 w-8 text-primary-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            ),
        },
        {
            title: "Timeless Heritage",
            description: "A legacy of design that transcends trends, built to be passed down through generations.",
            icon: (
                <svg className="h-8 w-8 text-primary-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            ),
        },
    ];

    return (
        <section className="bg-primary-navy py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <div className="mb-16 text-center">
                    <span className="font-sans text-sm font-medium uppercase tracking-widest text-primary-gold">
                        Why Clement & Co.
                    </span>
                    <h2 className="mt-4 font-serif text-3xl text-primary-white md:text-4xl">
                        The Standard of Excellence
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {features.map((feature, index) => (
                        <Card key={index} variant="hover" className="flex flex-col items-center text-center">
                            <div className="mb-6 rounded-full bg-primary-navy p-4 ring-1 ring-primary-gold/20">
                                {feature.icon}
                            </div>
                            <h3 className="mb-4 font-serif text-xl text-primary-white">
                                {feature.title}
                            </h3>
                            <p className="font-sans text-secondary-silver/70">
                                {feature.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

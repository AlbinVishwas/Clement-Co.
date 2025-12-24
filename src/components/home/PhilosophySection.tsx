import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const PhilosophySection = () => {
    return (
        <section className="py-32 bg-primary-navy relative overflow-hidden">
            <div className="container-custom relative z-10">
                <div className="max-w-4xl mx-auto text-center space-y-12">
                    <SectionHeader
                        title="The Philosophy"
                        subtitle="Our Ethos"
                        centered={true}
                    />
                    <div className="space-y-8 text-secondary-silver text-lg md:text-xl font-light leading-relaxed">
                        <p>
                            Time is not merely a measurement; it is a canvas upon which legacy is painted.
                            At Clement & Co., we do not simply manufacture watches. We curate moments.
                        </p>
                        <p>
                            Our philosophy is rooted in the belief that true luxury lies in restraint.
                            Every line is intentional, every complication necessary, and every finish executed
                            with the patience of a master. We create for those who understand that silence
                            often speaks louder than noise.
                        </p>
                    </div>
                </div>
            </div>
            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 bg-[url('/assets/backgrounds/noise.png')] opacity-5 pointer-events-none" />
        </section>
    );
};

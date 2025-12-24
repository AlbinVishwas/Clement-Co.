import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/contact/ContactForm";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-primary-navy">
            <Header />
            <div className="pt-32 pb-24 container-custom">
                <SectionHeader title="Contact Us" subtitle="Concierge Service" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
                    {/* Info */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-2xl font-serif text-primary-white">Visit Our Atelier</h3>
                            <p className="text-secondary-silver leading-relaxed">
                                123 Rue du Rhône<br />
                                1204 Geneva<br />
                                Switzerland
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-serif text-primary-white">Get in Touch</h3>
                            <p className="text-secondary-silver leading-relaxed">
                                <span className="block text-primary-gold mb-1">General Inquiries</span>
                                <a href="mailto:info@clementandco.com" className="hover:text-primary-white transition-colors">info@clementandco.com</a>
                            </p>
                            <p className="text-secondary-silver leading-relaxed">
                                <span className="block text-primary-gold mb-1">Concierge</span>
                                <a href="mailto:concierge@clementandco.com" className="hover:text-primary-white transition-colors">concierge@clementandco.com</a>
                            </p>
                            <p className="text-secondary-silver leading-relaxed">
                                <span className="block text-primary-gold mb-1">Phone</span>
                                +41 22 123 45 67
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-secondary-slate/30 p-8 rounded-sm border border-secondary-slate">
                        <ContactForm />
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}

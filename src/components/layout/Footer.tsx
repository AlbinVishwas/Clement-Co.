import React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";

export const Footer = () => {
    return (
        <footer className="bg-secondary-charcoal pt-24 pb-12">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div className="mb-6">
                            <span className="font-serif text-2xl font-bold text-primary-white tracking-tight">
                                Clement & Co.
                            </span>
                        </div>
                        <p className="max-w-xs font-sans text-sm text-secondary-silver/60">
                            Where Time Finds Its Legacy. <br />
                            Crafting masterpieces for the modern era since 1925.
                        </p>
                    </div>

                    {/* Collections Column */}
                    <div className="space-y-6">
                        <h4 className="font-sans text-sm font-medium uppercase tracking-widest text-primary-gold">
                            Collections
                        </h4>
                        <ul className="space-y-4 font-sans text-sm text-secondary-silver/80">
                            <li><a href="#" className="hover:text-primary-gold transition-colors">Regent</a></li>
                            <li><a href="#" className="hover:text-primary-gold transition-colors">Vanguard</a></li>
                            <li><a href="#" className="hover:text-primary-gold transition-colors">Astralis</a></li>
                            <li><a href="#" className="hover:text-primary-gold transition-colors">Special Editions</a></li>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div className="space-y-6">
                        <h4 className="font-sans text-sm font-medium uppercase tracking-widest text-primary-gold">
                            Legal
                        </h4>
                        <ul className="space-y-4 font-sans text-sm text-secondary-silver/80">
                            <li><a href="#" className="hover:text-primary-gold transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary-gold transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-primary-gold transition-colors">Warranty</a></li>
                            <li><a href="#" className="hover:text-primary-gold transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div className="space-y-6">
                        <h4 className="font-sans text-sm font-medium uppercase tracking-widest text-primary-gold">
                            Stay Connected
                        </h4>
                        <p className="font-sans text-sm text-secondary-silver/60">
                            Subscribe to receive updates on new releases and exclusive events.
                        </p>
                        <NewsletterForm />
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-24 border-t border-primary-white/10 pt-8 text-center">
                    <p className="font-sans text-xs text-secondary-silver/40">
                        &copy; {new Date().getFullYear()} Clement & Co. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

import React from "react";
import { notFound } from "next/navigation";
import { getProductBySlug, formatPrice, transformSpecs } from "@/lib/products";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PDPImageModule } from "@/components/product/PDPImageModule";
import { SpecTable } from "@/components/product/SpecTable";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InquireButton } from "@/components/product/InquireButton";
import { ContactForm } from "@/components/contact/ContactForm";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product) {
        return {
            title: "Product Not Found | Clement & Co.",
            description: "The requested timepiece could not be found.",
        };
    }

    return {
        title: `${product.name} | Clement & Co.`,
        description: product.description,
        openGraph: {
            title: `${product.name} | Clement & Co.`,
            description: product.description,
            images: product.images.length > 0 ? [{ url: product.images[0] }] : [],
            type: "website",
        },
    };
}

import { getAssetPath } from "@/lib/utils";

// ... imports

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    // Fetch product from assets (single source of truth)
    const product = await getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    // Use product images from asset discovery (already correctly mapped)
    // Filter out null values and ensure we have valid image paths
    const productImages = product.images.filter(Boolean);

    return (
        <main className="min-h-screen bg-primary-navy">
            <Header />
            <div className="pt-32 pb-24 container-custom">
                <Breadcrumbs
                    items={[
                        { label: "Collections", href: "/collections" },
                        { label: product.collection, href: `/collections/${product.collection.toLowerCase()}` },
                        { label: product.name },
                    ]}
                    className="mb-8"
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Left: Images */}
                    <div>
                        <PDPImageModule images={product.images.length > 0 ? product.images : productImages} name={product.name} modelUrl={product.modelUrl} />
                    </div>

                    {/* Right: Details */}
                    <div className="space-y-10">
                        <div>
                            <span className="text-primary-gold text-sm font-sans uppercase tracking-[0.2em] block mb-4">
                                {product.collection}
                            </span>
                            <h1 className="text-4xl md:text-6xl font-serif font-medium text-primary-white mb-6 leading-tight">
                                {product.name}
                            </h1>
                            {/* Price removed as per luxury requirements */}
                        </div>

                        <div className="space-y-6 text-secondary-silver text-lg font-light leading-relaxed">
                            <p>
                                {product.description}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <InquireButton />
                            <Button variant="secondary" size="lg">
                                Book Appointment
                            </Button>
                        </div>

                        {/* Specs */}
                        <div className="pt-12 border-t border-primary-white/10">
                            <h3 className="text-xl font-serif text-primary-white mb-6">Technical Specifications</h3>
                            <div className="flex flex-col gap-8">
                                <SpecTable specs={transformSpecs(product.specs)} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Editorial Sections */}
                <div className="mt-40 space-y-32">
                    {/* Origin Story */}
                    {product.originStory && product.originStory.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <SectionHeader title="The Origin" subtitle="Craftsmanship" centered={false} />
                                <div className="space-y-6 text-secondary-silver text-lg leading-relaxed font-light">
                                    {product.originStory.map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                            {product.images.find(img => img.includes('macro')) && (
                                <div className="relative h-[500px] w-full overflow-hidden bg-secondary-slate/20 rounded-lg">
                                    <img
                                        src={product.images.find(img => img.includes('macro'))!}
                                        alt={`${product.name} movement detail`}
                                        className="object-contain w-full h-full hover:scale-105 transition-transform duration-1000"
                                        loading="lazy"
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    {/* Design Inspiration */}
                    {product.designInspiration && product.designInspiration.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center md:flex-row-reverse">
                            {product.images.find(img => img.includes('lifestyle')) && (
                                <div className="relative h-[500px] w-full overflow-hidden bg-secondary-slate/20 rounded-lg md:order-2">
                                    <img
                                        src={product.images.find(img => img.includes('lifestyle'))!}
                                        alt={`${product.name} lifestyle`}
                                        className="object-contain w-full h-full hover:scale-105 transition-transform duration-1000"
                                        loading="lazy"
                                    />
                                </div>
                            )}
                            <div className="space-y-8 md:order-1">
                                <SectionHeader title="Design Ethos" subtitle="Inspiration" centered={false} />
                                <div className="space-y-6 text-secondary-silver text-lg leading-relaxed font-light">
                                    {product.designInspiration.map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Contact Form Section */}
                <div id="contact-form" className="mt-32 max-w-2xl mx-auto">
                    <SectionHeader title="Inquire About This Timepiece" subtitle="Contact Us" className="mb-12 text-center" />
                    <ContactForm
                        initialSubject="Product Availability"
                        initialMessage={`I am interested in the ${product.name}. Please provide more information.`}
                    />
                </div>
            </div>
            <Footer />
        </main>
    );
}

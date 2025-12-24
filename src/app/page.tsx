import { Hero } from "@/components/layout/Hero";
import { FeatureSection } from "@/components/layout/FeatureSection";
import { Footer } from "@/components/layout/Footer";
import { getProducts } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { getAssetPath } from "@/lib/utils";

// New Sections
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { HeritagePreview } from "@/components/home/HeritagePreview";
import { CraftsmanshipHighlight } from "@/components/home/CraftsmanshipHighlight";

export default async function Home() {
    const newArrivals = await getProducts({ limit: 3, sort: 'newest' });
    const heroImage = getAssetPath("Clement Imperium", "hero");

    return (
        <main className="min-h-screen bg-primary-navy">
            <Hero imageSrc={heroImage} />

            <PhilosophySection />

            {/* New Arrivals Section */}
            <section className="py-32 px-6 lg:px-12 bg-secondary-charcoal/30">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-end mb-16">
                        <SectionHeader title="New Arrivals" subtitle="Latest Masterpieces" />
                        <Link href="/collections">
                            <Button variant="secondary" size="sm" className="hidden md:inline-flex">
                                View All
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {newArrivals.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.slug}
                                name={product.name}
                                image={product.heroImage}
                                collection={product.collection}
                            />
                        ))}
                    </div>

                    <div className="mt-16 text-center md:hidden">
                        <Link href="/collections">
                            <Button variant="secondary" size="sm">
                                View All
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <CraftsmanshipHighlight />

            <HeritagePreview />

            <Footer />
        </main>
    );
}

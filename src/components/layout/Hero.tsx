import Image from "next/image";
import Link from "next/link";

interface HeroProps {
    imageSrc?: string;
}

export const Hero = ({ imageSrc }: HeroProps) => {
    const bgImage = imageSrc || '/assets/images/models/sample/hero-watch.png';

    return (
        <section className="relative h-screen min-h-[800px] w-full overflow-hidden bg-primary-navy">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={bgImage}
                    alt="Hero Watch"
                    fill
                    className="object-cover object-center md:object-right-center opacity-90"
                    priority
                />
                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-navy/90 via-primary-navy/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex h-full items-center px-6 md:px-12 lg:px-24">
                <div className="max-w-2xl space-y-8">
                    <h1 className="font-serif text-4xl font-medium leading-tight text-primary-white md:text-6xl lg:text-7xl">
                        Where Time Finds <br />
                        <span className="text-primary-gold">Its Legacy.</span>
                    </h1>

                    <p className="max-w-lg font-sans text-lg leading-relaxed text-secondary-silver/90 md:text-xl">
                        Forged from tradition and engineered for the future.
                        Clement & Co. represents the pinnacle of European horology.
                    </p>

                    <div className="flex flex-col gap-6 sm:flex-row items-center pt-8">
                        <Link href="/collections">
                            <span className="text-primary-white font-sans uppercase tracking-[0.2em] text-sm border-b border-primary-gold pb-2 hover:text-primary-gold transition-colors duration-300">
                                Explore Collection
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface CollectionCardProps {
    name: string;
    description: string;
    image: string;
    href: string;
    className?: string;
}

export function CollectionCard({ name, description, image, href, className }: CollectionCardProps) {
    return (
        <div className={cn("relative group overflow-hidden h-[500px] w-full", className)}>
            <Image
                src={image}
                alt={name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/90 via-primary-navy/40 to-transparent" />

            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col items-start transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary-white mb-4">
                    {name}
                </h3>
                <p className="text-secondary-silver max-w-md mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {description}
                </p>
                <Link href={href} className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    <Button variant="secondary" tabIndex={-1}>
                        Explore Collection
                    </Button>
                </Link>
            </div>
        </div>
    );
}

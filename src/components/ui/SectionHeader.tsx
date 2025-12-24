import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    centered?: boolean;
    className?: string;
}

export function SectionHeader({ title, subtitle, centered = true, className }: SectionHeaderProps) {
    return (
        <div className={cn("mb-12 md:mb-16", centered && "text-center", className)}>
            {subtitle && (
                <span className="block text-primary-gold text-sm font-sans uppercase tracking-widest mb-3">
                    {subtitle}
                </span>
            )}
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-white">
                {title}
            </h2>
            <div className={cn("mt-4 h-1 w-16 bg-primary-gold", centered && "mx-auto")} />
        </div>
    );
}

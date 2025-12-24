import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
    return (
        <nav aria-label="Breadcrumb" className={cn("flex items-center space-x-2 text-sm text-secondary-silver", className)}>
            <Link href="/" className="hover:text-primary-gold transition-colors">
                Home
            </Link>
            {items.map((item, index) => (
                <React.Fragment key={index}>
                    <ChevronRight size={14} className="text-secondary-charcoal" />
                    {item.href ? (
                        <Link href={item.href} className="hover:text-primary-gold transition-colors">
                            {item.label}
                        </Link>
                    ) : (
                        <span className="text-primary-gold font-medium" aria-current="page">
                            {item.label}
                        </span>
                    )}
                </React.Fragment>
            ))}
        </nav>
    );
}

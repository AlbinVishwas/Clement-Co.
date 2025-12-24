import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "hover";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = "default", ...props }, ref) => {
        const baseStyles = "bg-secondary-slate border border-secondary-silver/10 rounded-sm p-6 overflow-hidden";

        const variants = {
            default: "",
            hover: "transition-all duration-300 hover:border-primary-gold/50 hover:shadow-lg hover:-translate-y-1",
        };

        return (
            <div
                ref={ref}
                className={cn(baseStyles, variants[variant], className)}
                {...props}
            />
        );
    }
);
Card.displayName = "Card";

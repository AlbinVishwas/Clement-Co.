import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, error, ...props }, ref) => {
        return (
            <input
                type={type}
                className={cn(
                    "flex h-10 w-full rounded-sm border border-secondary-silver/20 bg-primary-navy/50 px-3 py-2 text-sm text-primary-white placeholder:text-secondary-charcoal focus:outline-none focus:ring-1 focus:ring-primary-gold focus:border-primary-gold disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
                    error && "border-semantic-error focus:ring-semantic-error",
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);
Input.displayName = "Input";

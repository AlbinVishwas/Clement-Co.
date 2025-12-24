import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "link";
    size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        const baseStyles = "inline-flex items-center justify-center transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none uppercase tracking-wider font-sans font-medium";

        const variants = {
            primary: "bg-primary-gold text-primary-navy hover:bg-[#D4B875] active:scale-[0.99] shadow-sm",
            secondary: "bg-primary-white text-primary-navy hover:bg-secondary-silver active:scale-[0.99] shadow-sm",
            link: "bg-transparent text-primary-white hover:text-primary-gold hover:underline p-0 h-auto tracking-[0.2em]",
        };

        const sizes = {
            sm: "h-8 px-4 text-xs",
            md: "h-10 px-6 text-sm",
            lg: "h-12 px-8 text-base",
        };

        // Link variant ignores size usually, but we keep it consistent or reset padding
        const sizeStyles = variant === "link" ? "" : sizes[size];

        return (
            <button
                ref={ref}
                className={cn(baseStyles, variants[variant], sizeStyles, className)}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

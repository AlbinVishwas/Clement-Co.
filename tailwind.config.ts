import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    navy: "#0B1E13", // Updated to new primary
                    gold: "#C5A059",
                    white: "#FFFFFF",
                },
                secondary: {
                    slate: "#0B1E13", // Aligned with primary background
                    silver: "#E2E8F0",
                    charcoal: "#1C2E24", // Darkened green-charcoal for depth
                },
                semantic: {
                    success: "#10B981",
                    error: "#EF4444",
                    warning: "#F59E0B",
                },
            },
            fontFamily: {
                serif: ["var(--font-playfair)", "serif"],
                sans: ["var(--font-inter)", "sans-serif"],
            },
            spacing: {
                "0": "0px",
                "1": "4px",
                "2": "8px",
                "4": "16px",
                "6": "24px",
                "8": "32px",
                "12": "48px",
                "16": "64px",
                "24": "96px",
            },
            borderRadius: {
                none: "0",
                sm: "2px",
                md: "4px",
                lg: "8px",
                full: "9999px",
            },
            boxShadow: {
                none: "none",
                sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            },
        },
    },
    plugins: [],
};
export default config;

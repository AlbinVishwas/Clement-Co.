import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Clement & Co. | Luxury Swiss Watches",
    description: "Where Time Finds Its Legacy. Discover our collection of precision-crafted luxury timepieces.",
    icons: {
        icon: "/assets/brand/favicon/favicon.png",
        shortcut: "/assets/brand/favicon/favicon.png",
        apple: "/assets/brand/favicon/favicon.png",
    },
    openGraph: {
        title: "Clement & Co. | Luxury Swiss Watches",
        description: "Where Time Finds Its Legacy. Discover our collection of precision-crafted luxury timepieces.",
        url: "https://clementandco.com",
        siteName: "Clement & Co.",
        locale: "en_US",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
            <body className="antialiased" suppressHydrationWarning>{children}</body>
        </html>
    );
}

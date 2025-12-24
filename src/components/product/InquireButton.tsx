"use client";

import React from "react";
import { Button } from "@/components/ui/Button";

export const InquireButton = () => {
    const handleScroll = () => {
        const contactForm = document.getElementById("contact-form");
        if (contactForm) {
            contactForm.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <Button variant="primary" size="lg" className="flex-1" onClick={handleScroll}>
            Inquire Now
        </Button>
    );
};

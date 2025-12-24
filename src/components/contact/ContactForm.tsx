"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { functions } from "@/lib/firebase";
import { httpsCallable } from "firebase/functions";

interface ContactFormProps {
    initialSubject?: string;
    initialMessage?: string;
}

/**
 * ContactForm component with improved error handling and user feedback.
 * Handles form submission to Firebase Cloud Functions with proper validation.
 */
export const ContactForm = ({ initialSubject = "General Inquiry", initialMessage = "" }: ContactFormProps) => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        subject: initialSubject,
        message: initialMessage,
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState<string>("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        // Clear error message when user starts typing
        if (status === "error") {
            setStatus("idle");
            setErrorMessage("");
        }
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        // Client-side validation before submission
        if (!formData.firstName.trim() || !formData.lastName.trim()) {
            setStatus("error");
            setErrorMessage("Please provide both first and last name.");
            return;
        }

        if (!formData.email.trim()) {
            setStatus("error");
            setErrorMessage("Please provide a valid email address.");
            return;
        }

        if (!formData.message.trim()) {
            setStatus("error");
            setErrorMessage("Please provide a message.");
            return;
        }

        try {
            if (!functions) {
                throw new Error("Firebase Functions not initialized. Please refresh the page.");
            }

            const submitLead = httpsCallable<{
                name: string;
                email: string;
                message: string;
                productInterest?: string | null;
            }, { success: boolean; id: string }>(functions, "submitLead");

            await submitLead({
                name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
                email: formData.email.trim(),
                message: `[${formData.subject}] ${formData.message.trim()}`,
            });

            setStatus("success");
            setFormData({ 
                firstName: "", 
                lastName: "", 
                email: "", 
                subject: initialSubject, 
                message: "" 
            });
        } catch (error: unknown) {
            setStatus("error");
            
            // Provide user-friendly error messages based on error type
            // Check if error is a Firebase HttpsError (has code property)
            if (error && typeof error === "object" && "code" in error) {
                const httpsError = error as { code: string; message?: string };
                switch (httpsError.code) {
                    case "invalid-argument":
                        setErrorMessage("Please check your input and try again.");
                        break;
                    case "permission-denied":
                        setErrorMessage("You don't have permission to perform this action.");
                        break;
                    case "unavailable":
                        setErrorMessage("Service temporarily unavailable. Please try again later.");
                        break;
                    default:
                        setErrorMessage("Unable to send message. Please try again later.");
                }
            } else if (error instanceof Error) {
                setErrorMessage(error.message);
            } else {
                setErrorMessage("Something went wrong. Please try again.");
            }

            // Log error for debugging (only in development)
            if (process.env.NODE_ENV === "development") {
                console.error("Error submitting contact form:", error);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="firstName" className="text-xs uppercase tracking-widest text-secondary-silver">First Name</label>
                    <input
                        type="text"
                        id="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-b border-secondary-silver py-2 text-primary-white focus:border-primary-gold focus:outline-none transition-colors"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="lastName" className="text-xs uppercase tracking-widest text-secondary-silver">Last Name</label>
                    <input
                        type="text"
                        id="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-b border-secondary-silver py-2 text-primary-white focus:border-primary-gold focus:outline-none transition-colors"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-secondary-silver">Email</label>
                <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-secondary-silver py-2 text-primary-white focus:border-primary-gold focus:outline-none transition-colors"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="subject" className="text-xs uppercase tracking-widest text-secondary-silver">Subject</label>
                <select
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-secondary-silver py-2 text-primary-white focus:border-primary-gold focus:outline-none transition-colors appearance-none"
                >
                    <option className="bg-primary-navy">General Inquiry</option>
                    <option className="bg-primary-navy">Product Availability</option>
                    <option className="bg-primary-navy">Book Appointment</option>
                    <option className="bg-primary-navy">Press</option>
                </select>
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-secondary-silver">Message</label>
                <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-secondary-silver py-2 text-primary-white focus:border-primary-gold focus:outline-none transition-colors resize-none"
                ></textarea>
            </div>

            <Button variant="primary" size="lg" className="w-full" disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : "Send Message"}
            </Button>

            {status === "success" && (
                <p className="text-green-400 text-sm text-center">
                    Message sent successfully. We will be in touch shortly.
                </p>
            )}
            {status === "error" && (
                <p className="text-red-400 text-sm text-center">
                    {errorMessage || "Something went wrong. Please try again."}
                </p>
            )}
        </form>
    );
};

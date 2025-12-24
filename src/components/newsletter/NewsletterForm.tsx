"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { functions } from "@/lib/firebase";
import { httpsCallable } from "firebase/functions";

/**
 * NewsletterForm component with improved error handling.
 * Handles newsletter subscription via Firebase Cloud Functions.
 */
export const NewsletterForm = () => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setMessage("");

        // Client-side email validation
        const emailTrimmed = email.trim();
        if (!emailTrimmed) {
            setStatus("error");
            setMessage("Please enter a valid email address.");
            return;
        }

        // Basic email format check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailTrimmed)) {
            setStatus("error");
            setMessage("Please enter a valid email address.");
            return;
        }

        try {
            if (!functions) {
                throw new Error("Firebase Functions not initialized. Please refresh the page.");
            }

            const subscribeNewsletter = httpsCallable<{ email: string }, { success: boolean; message: string }>(
                functions,
                "subscribeNewsletter"
            );
            const result = await subscribeNewsletter({ email: emailTrimmed });
            const resultMessage = result.data.message;

            setStatus("success");
            setMessage(resultMessage || "Subscribed successfully");
            setEmail("");
        } catch (error: unknown) {
            setStatus("error");

            // Provide user-friendly error messages
            // Check if error is a Firebase HttpsError (has code property)
            if (error && typeof error === "object" && "code" in error) {
                const httpsError = error as { code: string; message?: string };
                switch (httpsError.code) {
                    case "invalid-argument":
                        setMessage("Please enter a valid email address.");
                        break;
                    case "permission-denied":
                        setMessage("You don't have permission to perform this action.");
                        break;
                    case "unavailable":
                        setMessage("Service temporarily unavailable. Please try again later.");
                        break;
                    default:
                        setMessage("Unable to subscribe. Please try again later.");
                }
            } else if (error instanceof Error) {
                setMessage(error.message);
            } else {
                setMessage("Something went wrong. Please try again.");
            }

            // Log error for debugging (only in development)
            if (process.env.NODE_ENV === "development") {
                console.error("Error subscribing to newsletter:", error);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === "loading" || status === "success"}
            />
            <Button variant="primary" size="sm" className="w-full" disabled={status === "loading" || status === "success"}>
                {status === "loading" ? "Subscribing..." : status === "success" ? "Subscribed" : "Subscribe"}
            </Button>
            {message && (
                <p className={`text-xs ${status === "success" ? "text-green-400" : "text-red-400"}`}>
                    {message}
                </p>
            )}
        </form>
    );
};

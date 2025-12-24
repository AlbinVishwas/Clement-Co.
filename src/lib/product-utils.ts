/**
 * Utility functions for products.
 * Separated from products.ts to avoid circular dependencies and client/server boundary issues.
 */

/**
 * Custom error class for product-related operations.
 * Provides structured error information for better debugging and error handling.
 */
export class ProductError extends Error {
    constructor(
        message: string,
        public readonly code: string,
        public readonly originalError?: unknown
    ) {
        super(message);
        this.name = "ProductError";
    }
}

/**
 * Logs errors in a structured way for production observability.
 * In production, this should integrate with your logging service (e.g., Sentry, LogRocket).
 */
export function logError(operation: string, error: unknown, context?: Record<string, unknown>): void {
    const errorInfo = {
        operation,
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? {
            message: error.message,
            stack: error.stack,
            name: error.name,
        } : String(error),
        ...context,
    };

    // In development, use console.error for immediate feedback
    // In production, replace with your logging service
    if (process.env.NODE_ENV === "development") {
        console.error(`[Product Error] ${operation}:`, errorInfo);
    } else {
        // TODO: Integrate with production logging service (e.g., Sentry.captureException)
        // For now, silent in production to avoid console noise
        // Production logging should be handled by a proper observability tool
    }
}

// Helper to format price for display
export const formatPrice = (price: number) => {
    if (typeof price !== "number" || price < 0) {
        logError("formatPrice", new Error("Invalid price value"), { price });
        return "$0";
    }

    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
    }).format(price);
};

// Helper to transform specs for UI
export const transformSpecs = (specs: Record<string, string>) => {
    if (!specs || typeof specs !== "object") {
        logError("transformSpecs", new Error("Invalid specs object"), { specs });
        return [];
    }

    return Object.entries(specs).map(([label, value]) => ({
        label: label.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()), // CamelCase to Title Case
        value: String(value) // Ensure value is always a string
    }));
};

/**
 * Check if a product is a Limited Edition
 * Limited Edition includes: Legacy Series and Tourbillon models
 */
export function isLimitedEdition(slug: string): boolean {
    return slug.includes('legacy') || slug.includes('tourbillon');
}

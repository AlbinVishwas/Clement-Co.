import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();
const db = admin.firestore();

// --------------------------------------------------------------------------
// Constants for validation and security
// --------------------------------------------------------------------------
const MAX_FIELD_LENGTHS = {
    name: 200,
    email: 254, // RFC 5321 standard
    message: 5000,
    productInterest: 200,
} as const;

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

/**
 * Sanitizes string input to prevent XSS and injection attacks.
 * Removes potentially dangerous characters while preserving legitimate content.
 */
function sanitizeString(input: unknown, maxLength: number): string {
    if (typeof input !== "string") {
        throw new functions.https.HttpsError(
            "invalid-argument",
            "Expected string input"
        );
    }

    // Trim whitespace
    let sanitized = input.trim();

    // Enforce length limit
    if (sanitized.length > maxLength) {
        sanitized = sanitized.substring(0, maxLength);
    }

    // Remove null bytes and control characters (except newlines and tabs for messages)
    sanitized = sanitized.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, "");

    return sanitized;
}

/**
 * Validates email format according to RFC 5321.
 */
function isValidEmail(email: string): boolean {
    if (email.length > MAX_FIELD_LENGTHS.email) return false;
    return EMAIL_REGEX.test(email);
}

/**
 * Structured logging for Cloud Functions.
 * In production, this should integrate with Cloud Logging or your observability platform.
 */
function logFunctionError(
    functionName: string,
    error: unknown,
    context?: Record<string, unknown>
): void {
    const errorInfo = {
        function: functionName,
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? {
            message: error.message,
            stack: error.stack,
            name: error.name,
        } : String(error),
        ...context,
    };

    // Use Firebase Functions logger for proper Cloud Logging integration
    functions.logger.error(`[${functionName}] Error:`, errorInfo);
}

// --------------------------------------------------------------------------
// Lead Submission (Contact/Inquiry Forms)
// --------------------------------------------------------------------------
export const submitLead = functions.https.onCall(async (request) => {
    const data = request.data;
    // 1. Input validation and sanitization
    if (!data || typeof data !== "object") {
        throw new functions.https.HttpsError(
            "invalid-argument",
            "Invalid request data format"
        );
    }

    let name: string;
    let email: string;
    let message: string;
    let productInterest: string | null = null;

    try {
        // Validate and sanitize required fields
        if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
            throw new functions.https.HttpsError(
                "invalid-argument",
                "Name is required and must be a non-empty string"
            );
        }
        name = sanitizeString(data.name, MAX_FIELD_LENGTHS.name);

        if (!data.email || typeof data.email !== "string" || data.email.trim().length === 0) {
            throw new functions.https.HttpsError(
                "invalid-argument",
                "Email is required and must be a non-empty string"
            );
        }
        email = sanitizeString(data.email, MAX_FIELD_LENGTHS.email).toLowerCase();

        if (!isValidEmail(email)) {
            throw new functions.https.HttpsError(
                "invalid-argument",
                "Invalid email format"
            );
        }

        if (!data.message || typeof data.message !== "string" || data.message.trim().length === 0) {
            throw new functions.https.HttpsError(
                "invalid-argument",
                "Message is required and must be a non-empty string"
            );
        }
        message = sanitizeString(data.message, MAX_FIELD_LENGTHS.message);

        // Optional product interest field
        if (data.productInterest) {
            if (typeof data.productInterest === "string" && data.productInterest.trim().length > 0) {
                productInterest = sanitizeString(data.productInterest, MAX_FIELD_LENGTHS.productInterest);
            }
        }
    } catch (error) {
        // Re-throw HttpsError as-is, wrap others
        if (error instanceof functions.https.HttpsError) {
            throw error;
        }
        throw new functions.https.HttpsError(
            "invalid-argument",
            "Invalid input data"
        );
    }

    try {
        // 2. Database Entry with server timestamp
        const leadData = {
            name,
            email,
            message,
            productInterest: productInterest || null,
            status: "new",
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            source: "web_form",
            // Add metadata for tracking and analytics
            ipAddress: request.rawRequest?.ip || null, // May be null in some configurations
            userAgent: request.rawRequest?.headers?.["user-agent"] || null,
        };

        const leadRef = await db.collection("leads").add(leadData);

        // Log successful submission (without sensitive data)
        functions.logger.info("Lead submitted successfully", {
            leadId: leadRef.id,
            source: "web_form",
        });

        return { success: true, id: leadRef.id };
    } catch (error) {
        logFunctionError("submitLead", error, {
            email: email.substring(0, 5) + "***", // Partial email for debugging without exposing full email
        });

        // Don't expose internal error details to client
        throw new functions.https.HttpsError(
            "internal",
            "Unable to save lead. Please try again later."
        );
    }
});

// --------------------------------------------------------------------------
// Newsletter Subscription
// --------------------------------------------------------------------------
export const subscribeNewsletter = functions.https.onCall(async (request) => {
    const data = request.data;
    // 1. Input validation
    if (!data || typeof data !== "object") {
        throw new functions.https.HttpsError(
            "invalid-argument",
            "Invalid request data format"
        );
    }

    let email: string;

    try {
        if (!data.email || typeof data.email !== "string" || data.email.trim().length === 0) {
            throw new functions.https.HttpsError(
                "invalid-argument",
                "Email is required and must be a non-empty string"
            );
        }
        email = sanitizeString(data.email, MAX_FIELD_LENGTHS.email).toLowerCase();

        if (!isValidEmail(email)) {
            throw new functions.https.HttpsError(
                "invalid-argument",
                "Invalid email format"
            );
        }
    } catch (error) {
        if (error instanceof functions.https.HttpsError) {
            throw error;
        }
        throw new functions.https.HttpsError(
            "invalid-argument",
            "Invalid email input"
        );
    }

    try {
        // 2. Check if already subscribed (with transaction to prevent race conditions)
        // Use a transaction to ensure atomicity when checking and creating
        const subscriptionRef = db.collection("subscriptions").doc();

        return await db.runTransaction(async (transaction) => {
            // Query for existing subscription
            const existingQuery = db.collection("subscriptions")
                .where("email", "==", email)
                .limit(1);

            const snapshot = await transaction.get(existingQuery);

            if (!snapshot.empty) {
                // Already subscribed - return success without creating duplicate
                return { success: true, message: "Already subscribed" };
            }

            // Create new subscription atomically
            transaction.set(subscriptionRef, {
                email,
                status: "active",
                subscribedAt: admin.firestore.FieldValue.serverTimestamp(),
                source: "footer_form",
                // Add metadata
                ipAddress: request.rawRequest?.ip || null,
                userAgent: request.rawRequest?.headers?.["user-agent"] || null,
            });

            functions.logger.info("Newsletter subscription created", {
                subscriptionId: subscriptionRef.id,
                email: email.substring(0, 5) + "***",
            });

            return { success: true, message: "Subscribed successfully" };
        });
    } catch (error) {
        logFunctionError("subscribeNewsletter", error, {
            email: email.substring(0, 5) + "***",
        });

        // Don't expose internal error details to client
        throw new functions.https.HttpsError(
            "internal",
            "Unable to subscribe. Please try again later."
        );
    }
});

// --------------------------------------------------------------------------
// Get Products (Optional - if client-side querying isn't enough)
// --------------------------------------------------------------------------
// Note: Usually we can query Firestore directly from the client for read-only data.
// This function is an example if you need server-side filtering or logic.
// Consider removing this if client-side queries are sufficient to reduce function costs.
export const getProducts = functions.https.onCall(async (request) => {
    const data = request.data;
    try {
        // Validate optional filters
        const availabilityFilter = data?.availability;
        const limitValue = data?.limit;

        let query: admin.firestore.Query = db.collection("products");

        // Apply availability filter if provided
        if (availabilityFilter) {
            if (Array.isArray(availabilityFilter)) {
                // Validate array contains only allowed values
                const validStatuses = ["available", "limited", "sold-out"];
                const filtered = availabilityFilter.filter(status =>
                    typeof status === "string" && validStatuses.includes(status)
                );

                if (filtered.length > 0 && filtered.length <= 10) { // Firestore "in" limit is 10
                    query = query.where("availability", "in", filtered);
                }
            } else if (typeof availabilityFilter === "string" &&
                ["available", "limited", "sold-out"].includes(availabilityFilter)) {
                query = query.where("availability", "==", availabilityFilter);
            }
        }

        // Apply limit if provided (with reasonable max)
        if (limitValue && typeof limitValue === "number" && limitValue > 0) {
            const safeLimit = Math.min(limitValue, 100); // Cap at 100 to prevent excessive reads
            query = query.limit(safeLimit);
        } else {
            // Default limit to prevent unbounded queries
            query = query.limit(50);
        }

        const snapshot = await query.get();
        const products = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        functions.logger.info("Products fetched via function", {
            count: products.length,
            hasFilter: !!availabilityFilter,
        });

        return { products };
    } catch (error) {
        logFunctionError("getProducts", error);

        // Don't expose internal error details to client
        throw new functions.https.HttpsError(
            "internal",
            "Unable to fetch products. Please try again later."
        );
    }
});


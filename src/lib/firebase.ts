import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { initializeFirestore, type Firestore } from "firebase/firestore";
import { getAuth, type Auth } from "firebase/auth";
import { getFunctions, type Functions } from "firebase/functions";

/**
 * Validates that all required Firebase environment variables are present.
 * Throws a descriptive error in development, fails gracefully in production.
 */
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/**
 * Validates that all required Firebase configuration values are present.
 * Throws a descriptive error in development, fails gracefully in production.
 */
function validateFirebaseConfig(config: typeof firebaseConfig): void {
    const missing: string[] = [];

    if (!config.apiKey) missing.push("NEXT_PUBLIC_FIREBASE_API_KEY");
    if (!config.authDomain) missing.push("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN");
    if (!config.projectId) missing.push("NEXT_PUBLIC_FIREBASE_PROJECT_ID");
    if (!config.storageBucket) missing.push("NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET");
    if (!config.messagingSenderId) missing.push("NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID");
    if (!config.appId) missing.push("NEXT_PUBLIC_FIREBASE_APP_ID");

    if (missing.length > 0) {
        const errorMessage = `Missing required Firebase environment variables: ${missing.join(", ")}`;

        // In development, throw to catch configuration errors early
        if (process.env.NODE_ENV === "development") {
            throw new Error(errorMessage);
        }

        // In production, log error but don't crash (allows graceful degradation)
        if (typeof console !== "undefined" && console.error) {
            console.error(`[Firebase Config Error] ${errorMessage}`);
        }
    }
}

// Validate configuration before initialization
validateFirebaseConfig(firebaseConfig);

// Initialize Firebase (Singleton pattern)
// Prevents multiple initializations which can cause memory leaks and errors
const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();

/**
 * Suppress Firestore connection warnings in development.
 * These warnings are noisy and expected when Firestore isn't used on the server.
 * 
 * Note: This only suppresses specific Firestore connection warnings, not other errors.
 */
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
    // Store original console.error
    const originalError = console.error;
    
    // Override console.error to filter Firestore connection warnings
    console.error = ((...args: unknown[]) => {
        // Check if this is a Firestore connection warning
        const firstArg = args[0];
        const message = typeof firstArg === "string" ? firstArg : String(firstArg);
        
        // Skip Firestore connection warnings in development (these are expected and non-critical)
        if (
            typeof message === "string" && (
                message.includes("Could not reach Cloud Firestore backend") ||
                message.includes("Backend didn't respond within") ||
                message.includes("operate in offline mode") ||
                message.includes("@firebase/firestore") && message.includes("Could not reach")
            )
        ) {
            // Silently ignore these warnings in development - they're expected when Firestore
            // is not available or network connectivity is limited
            return;
        }
        
        // Pass through all other errors
        originalError.apply(console, args);
    }) as typeof console.error;
}

/**
 * Lazy initialization of Firestore.
 * Only initializes on the client side to avoid server-side connection issues.
 * Returns null on the server, allowing functions to gracefully fall back to static data.
 */
let db: Firestore | null = null;

function getDb(): Firestore | null {
    // Only initialize Firestore in the browser
    if (typeof window === "undefined") {
        return null;
    }

    // Lazy initialization - only create if not already initialized
    if (!db) {
        try {
            db = initializeFirestore(app, {
                experimentalAutoDetectLongPolling: true,
                ignoreUndefinedProperties: true,
            });
        } catch (error) {
            // If initialization fails, return null to allow fallback to static data
            if (process.env.NODE_ENV === "development") {
                console.warn("[Firebase] Firestore initialization failed, using fallback data:", error);
            }
            return null;
        }
    }

    return db;
}

// IMPORTANT: Auth and Functions should only be initialized in the browser or if strictly needed
// For Next.js App Router, we avoid initializing Auth on the server to prevent "invalid-api-key" errors
// if env vars are missing or if the SDK tries to access browser APIs.
const auth: Auth | null = typeof window !== "undefined" ? getAuth(app) : null;
const functions: Functions | null = typeof window !== "undefined" ? getFunctions(app) : null;

export { app, getDb, auth, functions };

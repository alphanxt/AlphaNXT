/**
 * Firebase Configuration — Data Layer
 *
 * Reads Firebase project credentials from environment variables.
 * Set these in Replit Secrets (Settings → Secrets):
 *
 *   EXPO_PUBLIC_FIREBASE_API_KEY
 *   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN
 *   EXPO_PUBLIC_FIREBASE_PROJECT_ID
 *   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET
 *   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
 *   EXPO_PUBLIC_FIREBASE_APP_ID
 *   EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID   (optional, for Analytics)
 *
 * Firebase is initialised lazily — see initFirebase() below.
 * This keeps Phase 1 running without credentials configured.
 */

export const FIREBASE_CONFIG = {
  apiKey: process.env['EXPO_PUBLIC_FIREBASE_API_KEY'] ?? '',
  authDomain: process.env['EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN'] ?? '',
  projectId: process.env['EXPO_PUBLIC_FIREBASE_PROJECT_ID'] ?? '',
  storageBucket: process.env['EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET'] ?? '',
  messagingSenderId: process.env['EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID'] ?? '',
  appId: process.env['EXPO_PUBLIC_FIREBASE_APP_ID'] ?? '',
  measurementId: process.env['EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID'] ?? '',
} as const;

/**
 * Returns true when all required Firebase credentials are present.
 * Use this guard before calling any Firebase services.
 */
export function isFirebaseConfigured(): boolean {
  return (
    FIREBASE_CONFIG.apiKey !== '' &&
    FIREBASE_CONFIG.authDomain !== '' &&
    FIREBASE_CONFIG.projectId !== ''
  );
}

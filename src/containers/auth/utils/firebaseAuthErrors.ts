import type { AuthErrorCode } from '@/containers/auth/types';
// Firebase auth error codes we translate. Kept as constants so the
// mapper is easy to read and easy to extend when Firebase ships a new
// one we care about.
const FIREBASE_INVALID_CREDENTIAL = 'auth/invalid-credential';
const FIREBASE_INVALID_LOGIN_CREDENTIALS = 'auth/invalid-login-credentials';
const FIREBASE_WRONG_PASSWORD = 'auth/wrong-password';
const FIREBASE_USER_NOT_FOUND = 'auth/user-not-found';
const FIREBASE_EMAIL_IN_USE = 'auth/email-already-in-use';
const FIREBASE_WEAK_PASSWORD = 'auth/weak-password';
const FIREBASE_POPUP_CLOSED = 'auth/popup-closed-by-user';
const FIREBASE_NETWORK = 'auth/network-request-failed';
const FIREBASE_TOO_MANY_REQUESTS = 'auth/too-many-requests';
/**
 * Map a thrown Firebase auth error to a vendor-neutral `AuthErrorCode`.
 * Unknown Firebase codes collapse to `'unknown'` so the UI can render a
 * generic message without leaking Firebase's internal taxonomy.
 */
export function mapFirebaseAuthError(err: unknown): AuthErrorCode {
    throw new Error("public-skeleton: not implemented");
}
/** True when the user closed the Google popup — neither an error nor a success. */
export function isPopupClosed(err: unknown): boolean {
    throw new Error("public-skeleton: not implemented");
}

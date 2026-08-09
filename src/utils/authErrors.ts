export type AuthMode = 'login' | 'signup' | 'google' | 'forgot';
const FIREBASE_CODE_TO_MESSAGE: Record<string, string> = {
    'auth/invalid-credential': 'Invalid email or password. Please check and try again.',
    'auth/wrong-password': 'Invalid email or password. Please check and try again.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/email-already-in-use': 'This email is already in use. Try logging in instead.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
    'auth/network-request-failed': 'Network error. Please check your internet connection.',
    'auth/user-disabled': 'This account has been disabled. Please contact support.',
    'auth/operation-not-allowed': 'This sign-in method is not allowed. Please contact support.',
    'auth/popup-blocked': 'Popup was blocked by your browser. Please allow popups for this site.',
    'auth/popup-closed-by-user': 'Sign-in was cancelled.',
    'auth/cancelled-popup-request': 'Sign-in was cancelled.'
};
const DEFAULT_MESSAGE: Record<AuthMode, string> = {
    login: "Couldn't sign you in. Please try again.",
    signup: "Couldn't create your account. Please try again.",
    google: 'Google sign-in failed. Please try again.',
    forgot: "Couldn't send the reset link. Please try again."
};
const ROLE_MISMATCH_MESSAGE = 'This account is registered as a Partner. Please use the GoAsia Partner portal, or create a new client account here.';
interface ErrorLike {
    code?: string;
    message?: string;
}
export function formatAuthError(err: unknown, mode: AuthMode = 'login'): string {
    throw new Error("public-skeleton: not implemented");
}

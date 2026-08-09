'use client';
import { sendPasswordResetEmail } from 'firebase/auth';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useState } from 'react';
import { auth } from '../services/firebase';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type CustomError = {
    message: string;
    /**
     * Field-level errors keyed by input `name`. The form attaches
     * `aria-invalid` + `aria-describedby` from this map; the banner
     * at the top of the form reads `message` for the human summary.
     */
    byField?: Record<string, string>;
};
/**
 * Map Firebase auth error codes to i18n keys specific to the
 * forgot-password flow. Unlike `mapFirebaseAuthError` which returns
 * vendor-neutral `AuthErrorCode`, this maps directly to the precise
 * copy we want for each Firebase code.
 */
function mapFirebaseError(t: ReturnType<typeof useTranslations>, code: string): string {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Dedicated hook for the standalone /auth/forgot-password page.
 *
 * Separated from `useLogin` so the focused page doesn't pull in
 * sign-in state (email/password fields, Google handler, login
 * callback). The inline "Forgot password?" link on the sign-in form
 * still uses `useLogin.forgotPassword` — both paths share the same
 * `sendPasswordResetEmail` call and the same i18n catalog, but
 * neither page owns the other's state.
 *
 * `success` flips to true after Firebase accepts the request. The
 * form swaps to a confirmation card while `success` is true;
 * clicking "Send again" calls `reset()` to flip back to the form,
 * keeping the previously-entered email so the user can re-submit
 * without retyping.
 */
export const useForgotPassword = (): {
    email: string;
    setEmail: (value: string) => void;
    loading: boolean;
    errors?: CustomError;
    success: boolean;
    submit: () => Promise<void>;
    reset: () => void;
    clearFieldError: (field: string) => void;
    cooldownSecondsRemaining: number;
} => {
    throw new Error("public-skeleton: not implemented");
};

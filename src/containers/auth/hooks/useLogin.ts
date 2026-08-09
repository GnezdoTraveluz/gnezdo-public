'use client';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useState } from 'react';
import { appRoutes } from '@/config/appRoutes';
import { signIn } from '@/containers/auth/services/signIn';
import { type LoginData, type UserRole, type AuthErrorCode } from '@/containers/auth/types';
import feathersClient from '@/services/feathersClient';
import useCompleteAuthStore from '@/store/completeAuth';
import { auth, signInWithEmailAndPassword } from '../services/firebase';
import { bannerKeyFor } from '../utils/authErrors';
import { mapFirebaseAuthError } from '../utils/firebaseAuthErrors';
type CustomError = {
    message: string;
    code?: AuthErrorCode;
    /**
     * Field-level errors keyed by input `name`. Forms attach
     * `aria-invalid` + `aria-describedby` from this map; the
     * top-of-form banner still reads `message` for the human summary.
     */
    byField?: Record<string, string>;
};
/**
 * Resolve a hook-emitted `AuthErrorCode` to a localized banner string.
 * Centralized here so every error path inside this hook renders the
 * same way (the form's banner just prints `errors.message`).
 */
function localize(t: ReturnType<typeof useTranslations>, mode: 'signin' | 'google', code: AuthErrorCode): string {
    throw new Error("public-skeleton: not implemented");
}
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const useLogin = (): {
    errors?: CustomError;
    data: LoginData;
    updateData: (value: Partial<LoginData>) => void;
    login: () => Promise<void>;
    loading: boolean;
    googleLoading: boolean;
    handleGoogleSignIn: () => Promise<void>;
    clearFieldError: (field: string) => void;
} => {
    throw new Error("public-skeleton: not implemented");
};

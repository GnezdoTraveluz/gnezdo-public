'use client';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useState } from 'react';
import { appRoutes } from '@/config/appRoutes';
import feathersClient from '@/services/feathersClient';
import useCompleteAuthStore from '@/store/completeAuth';
import { auth } from '../services/firebase';
import { signIn } from '../services/signIn';
import { type AuthErrorCode, type InitialData, type UserRole } from '../types';
import { bannerKeyFor } from '../utils/authErrors';
import { isPopupClosed, mapFirebaseAuthError } from '../utils/firebaseAuthErrors';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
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
function localize(t: ReturnType<typeof useTranslations>, mode: 'signup' | 'google', code: AuthErrorCode): string {
    throw new Error("public-skeleton: not implemented");
}
export const useRegister = (): {
    errors?: CustomError;
    data: InitialData;
    updateData: (value: Partial<InitialData>) => void;
    confirmPassword: string;
    setConfirmPassword: (value: string) => void;
    register: () => Promise<void>;
    loading: boolean;
    handleGoogleSignIn: () => Promise<void>;
    googleLoading: boolean;
    clearFieldError: (field: string) => void;
} => {
    throw new Error("public-skeleton: not implemented");
};

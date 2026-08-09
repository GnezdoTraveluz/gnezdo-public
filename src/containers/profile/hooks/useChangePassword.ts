'use client';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { EmailAuthProvider, auth, linkWithCredential, reauthenticateWithCredential, updatePassword } from '@/containers/auth/services/firebase';
import { useProfileTranslations } from '@/hooks/useTranslations';
import { refreshCurrentUserCookie } from '@/services/refreshCurrentUserCookie';
import { makeChangePasswordSchema, type ChangePasswordFormValues } from '../schemas/changePasswordSchema';
type FieldErrors = Partial<Record<keyof ChangePasswordFormValues, string>>;
/**
 * Returns true if the signed-in Firebase user has an email/password provider
 * linked. Google-only users have no password and must use the "Set password"
 * path (`linkWithCredential`) instead of the reauth + updatePassword path.
 */
function detectHasPassword(): boolean {
    throw new Error("public-skeleton: not implemented");
}
export const useChangePassword = (): {
    hasPassword: boolean;
    currentPassword: string;
    setCurrentPassword: (v: string) => void;
    newPassword: string;
    setNewPassword: (v: string) => void;
    confirmPassword: string;
    setConfirmPassword: (v: string) => void;
    fieldErrors: FieldErrors;
    cooldownSecondsRemaining: number;
    /** True for ~8s after a successful "Set password" so the section can show
     *  a persistent inline confirmation (the sonner toast fades at 4s). */
    passwordJustSet: boolean;
    submit: (values: ChangePasswordFormValues) => Promise<void>;
} => {
    throw new Error("public-skeleton: not implemented");
};

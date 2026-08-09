import { type UserInfo } from 'firebase/auth';

export interface InitialData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
    role?: UserRole;
    companyName?: string;
}

export interface LoginData {
    email: string;
    password: string;
    remember?: boolean;
}

export interface RegisterData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
    type?: string;
}

export interface CompanyData {
    companyId: string;
    companyName: string;
    companyOwnerId?: string;
}

export type CustomError = { message: string; code?: string };

export interface UserData {
    firstName?: string;
    lastName?: string;
    phone?: string | null;
    email?: string;
    jwt?: string;
    feathersId: string;
    role: UserRole;
    companyName?: string;
    userMeta?: UserInfo[];
}

export interface OptionsType {
    value: string | number;
    label: string | number;
}

export type UserRole = 'super_admin' | 'manager' | 'client';
export const RolesEnum = {
    SUPER_ADMIN: 'super_admin',
    MANAGER: 'manager',
    CLIENT: 'client'
} as const;

/**
 * Vendor-neutral error codes emitted by the auth hooks. Firebase's own
 * `auth/*` codes live behind `mapFirebaseAuthError`; everything the
 * UI sees is one of these. The hooks render the localized message
 * via `bannerKeyFor(mode, code)` so the three locales stay in sync.
 */
export type AuthErrorCode = 'invalid_email' | 'invalid_credentials' | 'email_in_use' | 'weak_password' | 'required' | 'network' | 'account_inactive' | 'unknown';

/**
 * Which surface the auth action ran on. Used by `bannerKeyFor` to pick
 * the right i18n catalog (`signin_failed_*` vs `signup_failed_*`).
 * Google and forgot-password fall through to the sign-in keys today;
 * add dedicated keys here if the copy needs to diverge.
 */
export type AuthMode = 'signin' | 'signup' | 'google' | 'forgot' | 'complete_profile';

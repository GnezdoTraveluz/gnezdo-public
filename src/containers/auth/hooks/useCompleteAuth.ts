import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { useTranslations } from 'next-intl';
import { type FormEvent, useState } from 'react';
import feathersClient from '@/services/feathersClient';
import useCompleteAuthStore, { type CompleteAuthData } from '@/store/completeAuth';
import { auth } from '../services/firebase';
import { signIn } from '../services/signIn';
interface ErrorType {
    message: string;
    code?: string;
    /** Per-field errors keyed by input `name`. Forms attach `aria-invalid` +
     * `aria-describedby` from this map; the top-of-form banner still reads
     * `message` for the human summary. Mirrors `useRegister.CustomError.byField`. */
    byField?: Record<string, string>;
}
const NAMED_MISSING_KEY = 'auth.validation_required_named';
const useCompleteAuth = () => {
    throw new Error("public-skeleton: not implemented");
};
export default useCompleteAuth;

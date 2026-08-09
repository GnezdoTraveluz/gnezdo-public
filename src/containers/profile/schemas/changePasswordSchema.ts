import { z } from 'zod';
const MIN_PASSWORD_LENGTH = 8;
/**
 * Schema factory for the change-password form.
 *
 * Takes a translator function so that zod's .refine() error messages are
 * localised — mirrors the pattern used elsewhere in the app where zod-i18n
 * is not available.
 */
export function makeChangePasswordSchema(t: (key: string) => string, requireCurrentPassword: boolean) {
    throw new Error("public-skeleton: not implemented");
}
export type ChangePasswordFormValues = z.infer<ReturnType<typeof makeChangePasswordSchema>>;

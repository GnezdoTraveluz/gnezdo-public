import { useTranslations as useNextIntlTranslations } from 'next-intl';
/**
 * ICU MessageFormat params — `{ key: 'value', count: 3 }` substitutes
 * `{key}` / `{count}` placeholders declared in the translation string.
 * The value type is intentionally permissive so callers can pass either
 * next-intl's `Record<string, string | number | Date>` shape or our
 * extended `string | number | Date | null | undefined` shape without casts.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TranslationParams = Record<string, any>;
// Generic translation function type — accepts ICU params so consumers can
// interpolate `{key}` / `{start}` / `{end}` etc. without losing type info.
export type TranslationFunction<T extends string = string> = (key: T, params?: TranslationParams) => string;
// General translation hook
export function useTranslations(namespace?: string) {
    throw new Error("public-skeleton: not implemented");
}
// Typed translation hooks for project-specific namespaces
export function useAuthTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useMainMenuTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useDashboardTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useBookingsTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useStaysTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function usePropertiesTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useMessagesTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useReviewsTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useReportsTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useIntegrationsTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useChannexTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useUsersTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useSettingsTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
export function useProfileTranslations(): TranslationFunction {
    throw new Error("public-skeleton: not implemented");
}
// Server-side translation utilities
export async function getTranslations(namespace?: string) {
    throw new Error("public-skeleton: not implemented");
}
export async function getAuthTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getMainMenuTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getDashboardTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getBookingsTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getStaysTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getPropertiesTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getMessagesTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getReviewsTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getReportsTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getIntegrationsTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getChannexTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getUsersTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getSettingsTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}
export async function getProfileTranslations(): Promise<TranslationFunction> {
    throw new Error("public-skeleton: not implemented");
}

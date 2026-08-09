import { routing } from './routing';

// Single source of truth for the locale list lives in `i18n/routing.ts`
// (consumed by next-intl's middleware, request config, and `createNavigation`).
// This module is the surface other parts of the app import from when they
// need the locale union, the default, or human-readable labels — it stays a
// thin re-export rather than redefining the array so the routing config
// can't drift from "what callers think the locales are".

export const locales = routing.locales;
export const defaultLocale = routing.defaultLocale;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
    ru: 'Русский',
    en: 'English',
    uz: 'Oʻzbekcha'
};

export const localeLabels: Record<Locale, string> = {
    ru: 'RU',
    en: 'EN',
    uz: 'UZ'
};

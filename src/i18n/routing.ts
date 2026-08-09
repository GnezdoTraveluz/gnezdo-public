import { defineRouting } from 'next-intl/routing';

// Single source of truth for the locale list — `i18n/config.ts` and
// `config/constants.ts` both re-export this for places that only need
// the type or array.
export const routing = defineRouting({
    locales: ['ru', 'en', 'uz'] as const,
    defaultLocale: 'ru'
});

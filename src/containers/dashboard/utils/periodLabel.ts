import type { PeriodValue } from '@/components/custom/charts/PeriodSwitcher';
type Translator = (key: string) => string;
/**
 * Map PeriodValue → dashboard i18n key. These keys already exist in all three
 * locales (en/ru/uz) under the `dashboard.*` namespace:
 *   period_today, period_7d, period_30d, period_3m,
 *   period_this_week, period_last_week, period_this_month, period_custom.
 */
const PRESET_KEYS: Record<PeriodValue, string> = {
    today: 'period_today',
    last7days: 'period_7d',
    last30days: 'period_30d',
    this_week: 'period_this_week',
    last_week: 'period_last_week',
    last_3_months: 'period_3m',
    this_month: 'period_this_month',
    all: 'period_today', // not a real preset; falls back so callers never see ''
    custom: 'period_custom'
};
/**
 * Returns a human-readable label for a period value, localised via the
 * provided translator. The translator MUST come from `useTranslations('dashboard')`
 * so the keys resolve correctly. Without a translator, falls back to the
 * raw English key (used only by unit tests / non-render callers).
 */
export function periodLabel(period: PeriodValue, customRange?: {
    startDate: string;
    endDate: string;
}, locale?: string, t?: Translator): string {
    throw new Error("public-skeleton: not implemented");
}

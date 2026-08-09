import { useLocale, useTranslations } from 'next-intl';
import { Logo } from '@/components/custom/Logo';
import { LocaleSwitcher } from '@/components/locale-switcher';
interface AuthFormPanelProps {
    titleKey: string;
    subtitleKey: string;
    children: React.ReactNode;
    /** Optional footer slot — usually a "Already have an account? Sign in" link. */
    footer?: React.ReactNode;
}
/**
 * White card wrapper that holds the brand wordmark + locale switcher
 * (top row), title, subtitle, form slot, and an optional footer.
 *
 * Locale switcher lives inside the card (right of the wordmark) so it
 * doesn't float outside the form and force a scroll-to-reach position
 * on mobile — the in-card placement keeps both controls visible at the
 * top of the form.
 */
export function AuthFormPanel({ titleKey, subtitleKey, children, footer }: AuthFormPanelProps) {
    throw new Error("public-skeleton: not implemented");
}

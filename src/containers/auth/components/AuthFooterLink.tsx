'use client';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
interface AuthFooterLinkProps {
    promptKey: string;
    linkKey: string;
    href: string;
}
/**
 * "Don't have an account? Sign up" style link used at the bottom of
 * each form. `promptKey` is the leading sentence, `linkKey` is the
 * clickable label.
 */
export function AuthFooterLink({ promptKey, linkKey, href }: AuthFooterLinkProps) {
    throw new Error("public-skeleton: not implemented");
}

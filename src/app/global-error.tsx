'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
// Cap for the inline retry spinner. Matches the shared ErrorPage's
// RETRY_FALLBACK_MS ceiling so the two surfaces behave consistently.
const RETRY_PENDING_MS = 3000;
/**
 * Root-level error boundary. Catches errors thrown in the locale layout
 * itself (when the per-locale `error.tsx` can't render — locale-level
 * failures, missing translations, etc.). Must include its own `<html>`
 * and `<body>` because the parent layouts may have failed.
 *
 * Styling uses HSL triplets from globals.css (Linen / Forest Floor /
 * Honey Gold / Brick) since Tailwind utility classes need a compiled
 * stylesheet that may not have loaded by the time this renders.
 *
 * Mirrors the layout of the shared `<ErrorPage>` shell but renders
 * without i18n / Next.js context (the parent boundary is the only
 * thing we can rely on). Inline SVG keeps the brick-stack atom
 * Tailwind-independent.
 */
export default function GlobalError({ error, reset }: {
    error: Error & {
        digest?: string;
    };
    reset: () => void;
}) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';
interface SectionCardProps extends Omit<React.ComponentProps<'section'>, 'title'> {
    /** Hash anchor used by the left-rail nav (e.g. `#personal`). */
    anchor: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    /**
     * Optional element rendered to the right of the title — typically the
     * section's "Save changes" status indicator or a chip. Sits inside the
     * header on a single row so the title and status never fight for space.
     */
    aside?: React.ReactNode;
    children: React.ReactNode;
}
/**
 * Shared surface for every section on /profile.
 *
 * Visual contract:
 *   - Paper White (`bg-card`) on the Linen body — the boundary is the
 *     Sage Mist border, no shadow at rest.
 *   - Title at Title weight (600 / 1.125rem).
 *   - Description in Stone Gray body weight when provided.
 *   - 24px padding on all sides.
 *
 * The component is purely presentational — it owns layout, not state. Save
 * buttons / status indicators are passed in via `aside` so each section
 * controls its own dirty/saved UX.
 */
export function SectionCard({ anchor, title, description, aside, children, className, ...rest }: SectionCardProps) {
    throw new Error("public-skeleton: not implemented");
}

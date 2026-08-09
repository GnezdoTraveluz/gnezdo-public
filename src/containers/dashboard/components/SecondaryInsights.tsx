'use client';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
interface SecondaryInsightsProps {
    /** Each tab in the bottom sheet corresponds to one widget surface. */
    revenue: React.ReactNode;
    channels: React.ReactNode;
    activity: React.ReactNode;
}
/**
 * Progressive disclosure shell for the secondary dashboard widgets
 * (Revenue by Property, Source Mix, Recent Activity).
 *
 * - Mobile (<768px): renders a sticky "More insights" trigger button +
 *   bottom sheet with three internal tabs. The full widget surfaces live
 *   inside the sheet so the first fold stays focused on Greeting +
 *   Period + Revenue hero + Trend + Schedule.
 * - Desktop (>=768px): renders the children INLINE in a 12-col grid
 *   (Revenue + Channels side by side, RecentActivity full-width
 *   underneath). This replaces the previous "DesktopContainer renders
 *   the desktop grid; SecondaryInsights returns null" pattern, which
 *   caused a structural hydration mismatch + flash on phones.
 *
 * Both branches mount at the same time. CSS picks the visible one:
 * `md:hidden` on the Sheet wrap, `hidden md:block` on the desktop
 * grid. The `useIsMobile` hook is no longer consulted for structural
 * branching, so its post-mount value flip has no visible effect.
 *
 * Honey Gold appears exactly once on mobile (the trigger button).
 */
export function SecondaryInsights({ revenue, channels, activity }: SecondaryInsightsProps) {
    throw new Error("public-skeleton: not implemented");
}

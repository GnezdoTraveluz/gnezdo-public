'use client';
import { ArrowLeft, CalendarClock, ClipboardCheck, Eye, MapPin, ShieldCheck, Sparkles, Tag } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { StatusChip } from '@/components/custom/StatusChip';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PROPERTY_TYPE_FILTERS } from '@/containers/properties/types';
import { CURRENCIES } from '@/utils/config';
import type { Property } from '@/api/properties/types';
import type { ComponentType, SVGProps } from 'react';
interface PendingModerationViewProps {
    property: Property;
    /** Navigates the client back to the properties list. */
    onBackToList: () => void;
}
/**
 * Compact moderation-status banner for a `client`-owned property whose
 * `moderationStatus` is still `'pending'`. Renders ABOVE the editable form
 * — the form stays live so the client can correct data while they wait.
 *
 * Per the design system, status is communicated via a `StatusChip` (never
 * coloured text) and the body uses the Boutique Concierge palette —
 * Linen background, Forest Floor ink, Honey Gold as the single accent on
 * the pending chip and the "under review" eyebrow. Status updates on its
 * own when the manager flips `moderationStatus` server-side; the banner
 * re-renders automatically because it reads from the same property record
 * the page is wired to.
 */
export function PendingModerationView({ property, onBackToList }: PendingModerationViewProps) {
    throw new Error("public-skeleton: not implemented");
}
interface ReviewItemProps {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    text: string;
}
function ReviewItem({ icon: Icon, text }: ReviewItemProps) {
    throw new Error("public-skeleton: not implemented");
}
interface NextItemProps {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    text: string;
}
function NextItem({ icon: Icon, text }: NextItemProps) {
    throw new Error("public-skeleton: not implemented");
}

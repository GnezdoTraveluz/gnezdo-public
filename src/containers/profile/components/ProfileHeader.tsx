'use client';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useProfileTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import type { User } from '@/api/users/types';
import type { UserData } from '@/containers/auth/types';
interface ProfileHeaderProps {
    user: User;
    currentUser: UserData;
}
/**
 * Hero header for /profile.
 *
 * Layout: 96px avatar on the left, name + role chip + "Member since"
 * line stacked on the right. Read-only avatar for v1 — pulls URL from
 * the Firebase OAuth `userMeta[0].photoURL` if present, falls back to
 * initials on the Forest Floor background.
 *
 * The role chip uses Badge `secondary` so it reads as a quiet status
 * (Forest-tinted background); the member-since line is Stone Gray body.
 *
 * Container width matches the rest of the page (max ~1024px) and the
 * card uses the same Paper-White / Sage-Mist border / flat-by-default
 * treatment as every section card below it.
 */
export function ProfileHeader({ user, currentUser }: ProfileHeaderProps) {
    throw new Error("public-skeleton: not implemented");
}
function makeInitials(firstName?: string, lastName?: string, email?: string): string {
    throw new Error("public-skeleton: not implemented");
}
function formatMemberSince(timestamp: number | undefined, t: (key: string, values?: Record<string, string | number | Date>) => string): string {
    throw new Error("public-skeleton: not implemented");
}
function prettifyRole(role: string): string {
    throw new Error("public-skeleton: not implemented");
}

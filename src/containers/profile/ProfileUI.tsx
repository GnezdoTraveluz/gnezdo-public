'use client';
import { useRouter } from 'next/navigation';
import * as React from 'react';
import { useProfileTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import feathersClient from '@/services/feathersClient';
import { AccountSection } from './components/AccountSection';
import { PersonalSection } from './components/PersonalSection';
import { PreferencesSection } from './components/PreferencesSection';
import { ProfileHeader } from './components/ProfileHeader';
import { ProfileSectionNav } from './components/ProfileSectionNav';
import { TelegramSection } from './components/TelegramSection';
import { PROFILE_SECTIONS } from './utils/buildProfileSections';
import type { ProfileSectionId, ProfileUIProps } from './types';
/**
 * Smart container for /profile.
 *
 * Layout:
 *   - Hero header card at the top (ProfileHeader)
 *   - Two-column body on lg+: 240px left rail of section anchors + stacked
 *     section cards on the right. Single-column on md and below; section
 *     nav collapses into a sticky chip-row just below the top bar.
 *
 * Owns:
 *   - The intersection-observer that drives the active section indicator
 *     on the nav (no router needed — pure DOM scroll-spy).
 *   - The max-width shell that caps the page at ~1024px so the two-column
 *     layout reads cleanly on wide screens without stretching cards across
 *     a 4K monitor.
 */
export default function ProfileUI({ initialUser, currentUser, initialCurrency }: ProfileUIProps) {
    throw new Error("public-skeleton: not implemented");
}

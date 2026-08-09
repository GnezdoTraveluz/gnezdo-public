import type { ProfileSectionDescriptor, ProfileSectionId } from '../types';

/**
 * Stable, ordered list of sections rendered on /profile.
 *
 * The order here defines the visual order in the page (left rail on lg+,
 * stacked cards on the right; sticky chip-row on md and below).
 *
 * Add new sections by appending to this list; the rest of the page
 * (header, nav, anchors) will pick them up automatically.
 */
export const PROFILE_SECTION_ORDER: readonly ProfileSectionId[] = ['personal', 'telegram', 'preferences', 'account'] as const;

export const PROFILE_SECTIONS: readonly ProfileSectionDescriptor[] = [
    { id: 'personal', anchor: '#personal', labelKey: 'section_personal' },
    { id: 'telegram', anchor: '#telegram', labelKey: 'section_telegram' },
    { id: 'preferences', anchor: '#preferences', labelKey: 'section_preferences' },
    { id: 'account', anchor: '#account', labelKey: 'section_account' }
] as const;

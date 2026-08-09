import type { User } from '@/api/users/types';
import type { UserData } from '@/containers/auth/types';
import type { CurrencyType } from '@/types';

/**
 * Container-internal type surface for /profile.
 *
 * The page SSR fetches the canonical `User` (the Feathers record), the
 * session cookie's `UserData` (lighter shape used by chrome), and the
 * active display `CurrencyType` — then hands all three to `ProfileUI`.
 *
 * Everything downstream of `ProfileUI` reads from these props instead of
 * fetching its own data; the container is the single source of truth.
 */
export interface ProfileUIProps {
    initialUser: User;
    currentUser: UserData;
    initialCurrency: CurrencyType;
}

export type ProfileSectionId = 'personal' | 'telegram' | 'preferences' | 'account';

/** Section descriptor driving the left-rail / sticky-chip-row nav. */
export interface ProfileSectionDescriptor {
    id: ProfileSectionId;
    /** Stable hash anchor — used by both the nav links and the cards' `id`. */
    anchor: string;
    /** i18n key for the section's visible label (under `profile.*`). */
    labelKey: 'section_personal' | 'section_telegram' | 'section_preferences' | 'section_account';
}

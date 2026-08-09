import { type Property } from '@/api/properties/types';
import { type User } from '@/api/users/types';

export interface UsersWithChannexRow {
    user: User;
    propertyCount: number;
    cities: string[];
    /** Property rows attached to this user, joined server-side via the populated `owner` field. */
    properties: Property[];
}

export type TabKey = 'room-types' | 'rate-plans' | 'rules' | 'tasks' | 'mapping';

export const CHANNEX_TABS: readonly TabKey[] = ['room-types', 'rate-plans', 'rules', 'tasks', 'mapping'] as const;

export type SortField = 'name' | 'email' | 'role' | 'properties' | 'cities';
export type SortDir = 'asc' | 'desc';

export interface ChannexLabels {
    pageTitle: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    empty: string;
    colName: string;
    colEmail: string;
    colRole: string;
    colProperties: string;
    colCities: string;
    expand: string;
    collapse: string;
    propTitle: string;
    propCity: string;
    propType: string;
    propChannexId: string;
    propSyncStatus: string;
    propUpdatedAt: string;
    propLinked: string;
    propUnlinked: string;
    propSeeConfig: string;
    propNoCities: string;
    sortAsc: string;
    sortDesc: string;
}

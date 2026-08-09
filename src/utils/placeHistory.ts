export interface HistoryPlace {
    id: string;
    mainText: string;
    secondaryText: string;
    location?: {
        latitude: number;
        longitude: number;
    };
    formattedAddress?: string;
    source?: 'google' | 'gps' | 'map' | 'history';
}
const MAX_ENTRIES = 10;
const KEY_PREFIX = '@goasia_place_history_';
const ANON_KEY = `${KEY_PREFIX}anon`;
const isBrowser = (): boolean => typeof window !== 'undefined' && !!window.localStorage;
const keyFor = (userId?: string | null): string => (userId ? `${KEY_PREFIX}${userId}` : ANON_KEY);
export function getHistory(userId?: string | null): HistoryPlace[] {
    throw new Error("public-skeleton: not implemented");
}
export function addToHistory(userId: string | null | undefined, place: HistoryPlace): HistoryPlace[] {
    throw new Error("public-skeleton: not implemented");
}
export function removeFromHistory(userId: string | null | undefined, id: string): HistoryPlace[] {
    throw new Error("public-skeleton: not implemented");
}
export function clearHistory(userId?: string | null): void {
    throw new Error("public-skeleton: not implemented");
}

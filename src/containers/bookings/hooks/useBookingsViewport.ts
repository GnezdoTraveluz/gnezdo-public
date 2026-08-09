'use client';
import { useSyncExternalStore } from 'react';
export const BOOKINGS_MOBILE_QUERY = '(max-width: 767px)';
export type BookingsViewportMode = 'mobile' | 'desktop';
const subscribe = (onStoreChange: () => void): (() => void) => {
    throw new Error("public-skeleton: not implemented");
};
const getSnapshot = (): boolean => window.matchMedia(BOOKINGS_MOBILE_QUERY).matches;
const getServerSnapshot = (): boolean => false;
export function useBookingsViewport(): BookingsViewportMode {
    throw new Error("public-skeleton: not implemented");
}

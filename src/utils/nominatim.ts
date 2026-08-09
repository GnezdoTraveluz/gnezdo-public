export interface NominatimAddress {
    country: string;
    countryCode: string;
    region?: string;
    city?: string;
    postalCode?: string;
    addressLine1?: string;
    displayName?: string;
}
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org';
const APP_NAME = 'goasia-booking-front';
const headers = (): HeadersInit => ({
    Accept: 'application/json',
    'User-Agent': `${APP_NAME}/1.0 (contact@goasia.app)`
});
export async function reverseGeocode(lat: number, lon: number): Promise<NominatimAddress | null> {
    throw new Error("public-skeleton: not implemented");
}
export interface NominatimSearchResult {
    lat: string;
    lon: string;
    display_name: string;
    address?: Record<string, string | undefined>;
}
export async function searchAddresses(query: string, limit = 5): Promise<NominatimSearchResult[]> {
    throw new Error("public-skeleton: not implemented");
}
export function parseAddress(data: {
    address?: Record<string, string | undefined>;
    display_name?: string;
}): NominatimAddress {
    throw new Error("public-skeleton: not implemented");
}
export function buildPlaceLabel(address: NominatimAddress | null, fallback: string): {
    mainText: string;
    secondaryText: string;
    formattedAddress: string;
} {
    throw new Error("public-skeleton: not implemented");
}

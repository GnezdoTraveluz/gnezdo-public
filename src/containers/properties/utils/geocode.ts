export interface GeocodeResult {
    lat: number;
    lng: number;
}
/**
 * Free-text address lookup via OSM Nominatim — used by `LocationSection`'s
 * "find on map" affordance to turn address/city/country into coordinates.
 * Dependency-free (plain `fetch`); returns `null` on empty results or any
 * network/parse failure so callers can show a toast without try/catch.
 */
export async function geocode(query: string): Promise<GeocodeResult | null> {
    throw new Error("public-skeleton: not implemented");
}

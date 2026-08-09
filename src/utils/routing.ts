type LatLng = {
    latitude: number;
    longitude: number;
};
export interface RouteGeometry {
    coordinates: Array<[
        number,
        number
    ]>; // [lat, lng] for Leaflet
    distanceMeters: number;
    durationSeconds: number;
}
const OSRM_URL = 'https://router.project-osrm.org/route/v1/driving';
const TIMEOUT_MS = 5000;
export async function getRoute(from: LatLng, to: LatLng): Promise<RouteGeometry | null> {
    throw new Error("public-skeleton: not implemented");
}
export function buildGoogleMapsUrl(from: LatLng, to?: LatLng | null): string {
    throw new Error("public-skeleton: not implemented");
}

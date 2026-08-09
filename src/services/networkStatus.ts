type NetworkStatus = 'online' | 'offline';
type Subscriber = (status: NetworkStatus) => void;
let currentStatus: NetworkStatus = typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'online';
const subscribers = new Set<Subscriber>();
export function getNetworkStatus(): NetworkStatus {
    throw new Error("public-skeleton: not implemented");
}
export function setNetworkStatus(status: NetworkStatus): void {
    throw new Error("public-skeleton: not implemented");
}
export function subscribeNetworkStatus(cb: Subscriber): () => void {
    throw new Error("public-skeleton: not implemented");
}

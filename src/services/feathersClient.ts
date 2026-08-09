import auth from '@feathersjs/authentication-client';
import { feathers } from '@feathersjs/feathers';
import socketio from '@feathersjs/socketio-client';
import { env } from 'next-runtime-env';
import { io } from 'socket.io-client';
const feathersClient = feathers();
// Read next-runtime-env vars once, with defensive fallbacks. Two reasons
// we don't trust the env reads blindly:
//   1. next-runtime-env reads `window.__ENV` on the client, populated by
//      `<PublicEnvScript />` in <head>. If for any reason (build cache,
//      dev-server restart timing, script insert order) the env object
//      isn't populated by module-evaluation time, `env()` returns
//      undefined and socket.io-client falls back to `window.location.origin`
//      — i.e. the Next.js dev server (port 3000), not the backend (3030).
//      That "wrong port" fallback was causing WS connect-fail + tight
//      reconnect loop on top of the original configuration.
//   2. The backend has NO URL prefix on socket.io; it listens at
//      `/socket.io/`. `NEXT_PUBLIC_SOCKET_PATH` is meant for the REST
//      API (`/api/v1`) — using it as the socket.io `path` would 404
//      every request. Always default socket.io path to `/socket.io`.
const apiSocketBase = env('NEXT_PUBLIC_SOCKET_URL') ?? 'http://localhost:3030';
const socketPath = '/socket.io';
// Bounded reconnect: socket.io defaults to infinite retries with
// exponential backoff. When pointed at the wrong port (see above) that
// produced a tight reconnect loop on the user-visible "WebSocket closed
// before connection established" log. Capping retries keeps a bad config
// from melting a developer laptop and surfaces the misconfiguration
// quickly via the error event.
const socket = io(apiSocketBase, {
    path: socketPath,
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 8,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 10000,
    timeout: 20000
    // Note: do NOT add `forceNew: true` here. That setting makes
    // socket.io create a fresh connection per `io()` call, ignoring the
    // shared singleton. Under React StrictMode (dev double-mount) + the
    // module being evaluated once per top-level import, this leaked
    // connections per second and contributed to the CPU spike.
});
const isBrowser = typeof window !== 'undefined';
const storage = isBrowser
    ? window.localStorage
    : {
        getItem: () => null,
        setItem: () => {
            throw new Error("public-skeleton: not implemented");
        },
        removeItem: () => {
            throw new Error("public-skeleton: not implemented");
        }
    };
feathersClient.configure(socketio(socket));
feathersClient.configure(auth({ storage }));
export default feathersClient;

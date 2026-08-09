import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';
// Sonner (and any library that probes prefers-color-scheme) needs a
// matchMedia stub in jsdom. No-op unless the test actually inspects
// media-query state.
if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
    Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: (query: string) => ({
            matches: false,
            media: query,
            onchange: null,
            addListener: () => undefined, // deprecated API kept for old callers
            removeListener: () => undefined,
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
            dispatchEvent: () => false
        })
    });
}
// `cmdk` (used by the country-code picker popover) instantiates a
// `ResizeObserver` on the popover content wrapper to size its scroll
// container. jsdom does not ship one, so we stub a no-op observer —
// tests do not inspect cmdk's measured dimensions.
if (typeof window !== 'undefined' && typeof window.ResizeObserver !== 'function') {
    class ResizeObserverStub {
        observe(): void {
            throw new Error("public-skeleton: not implemented");
        }
        unobserve(): void {
            throw new Error("public-skeleton: not implemented");
        }
        disconnect(): void {
            throw new Error("public-skeleton: not implemented");
        }
    }
    Object.defineProperty(window, 'ResizeObserver', {
        writable: true,
        value: ResizeObserverStub
    });
}
// cmdk also calls `scrollIntoView` on each `<CommandItem>` so the
// keyboard-navigated row is visible inside the scroll container. jsdom
// does not implement scrolling — stub a no-op on every element prototype.
if (typeof Element !== 'undefined' && typeof Element.prototype.scrollIntoView !== 'function') {
    Element.prototype.scrollIntoView = function scrollIntoView(): void {
        throw new Error("public-skeleton: not implemented");
    };
}
// ── Firebase client mock ─────────────────────────────────────────────────────
// The auth services import the Firebase client at module load:
//
//   services/firebase.ts:13   const app = initializeApp(firebaseConfig);
//   services/firebase.ts:15   const auth = getAuth(app);
//
// In tests, the env vars (`NEXT_PUBLIC_FIREBASE_*`) come from
// `.env.example` placeholders, so `initializeApp` throws
// `Firebase: Error (auth/invalid-api-key)` on import — which kills the
// whole test module before any assertion runs. We don't have an emulator
// wired up here (the commented `connectAuthEmulator` call in firebase.ts
// shows one was once planned), so stub the SDK at the import boundary.
vi.mock('firebase/app', () => ({
    initializeApp: vi.fn(() => ({ __sentinelApp: true })),
    getApps: vi.fn(() => []),
    getApp: vi.fn(() => ({ __sentinelApp: true }))
}));
// Hoisted auth-verb mocks. Exposed via `globalThis.__firebaseAuthMocks`
// so individual tests can override the resolved value (e.g. make
// `createUserWithEmailAndPassword` return a never-resolving promise to
// keep the form's loading state on long enough to assert against it).
// Defaults: every verb resolves immediately with a fake User so the
// happy path doesn't hang.
const authMocks = vi.hoisted(() => ({
    createUserWithEmailAndPassword: vi.fn(),
    signInWithEmailAndPassword: vi.fn(),
    signInWithPopup: vi.fn()
}));
const fakeUser = {
    uid: 'test-uid',
    email: 'test@example.com',
    displayName: null,
    photoURL: null,
    phoneNumber: null,
    emailVerified: true,
    isAnonymous: false,
    providerId: 'firebase',
    metadata: {},
    refreshToken: '',
    tenantId: null,
    delete: () => Promise.resolve(),
    getIdToken: () => Promise.resolve('test-id-token'),
    getIdTokenResult: () => Promise.resolve({
        authTime: '',
        expirationTime: '',
        issuedAtTime: '',
        signInProvider: '',
        signInSecondFactor: '',
        token: ''
    }),
    reload: () => Promise.resolve(),
    toJSON: () => ({})
};
authMocks.createUserWithEmailAndPassword.mockResolvedValue({
    user: fakeUser,
    providerId: null,
    operationType: 'signIn'
});
authMocks.signInWithEmailAndPassword.mockResolvedValue({
    user: fakeUser,
    providerId: null,
    operationType: 'signIn'
});
authMocks.signInWithPopup.mockResolvedValue({
    user: fakeUser,
    providerId: null,
    operationType: 'signIn'
});
(globalThis as {
    __firebaseAuthMocks?: typeof authMocks;
}).__firebaseAuthMocks = authMocks;
vi.mock('firebase/auth', () => ({
    getAuth: vi.fn(() => ({ __sentinelAuth: true, currentUser: null })),
    // `GoogleAuthProvider` is `new`-ed in `services/firebase.ts` and the
    // login/register hooks, so the mock must be a class (or function with
    // prototype) — a plain `vi.fn(() => obj)` throws "is not a
    // constructor" the first time the source code does `new ...()`.
    GoogleAuthProvider: class {
        constructor() {
            throw new Error("public-skeleton: not implemented");
        }
    },
    createUserWithEmailAndPassword: authMocks.createUserWithEmailAndPassword,
    signInWithEmailAndPassword: authMocks.signInWithEmailAndPassword,
    signInWithPopup: authMocks.signInWithPopup,
    sendPasswordResetEmail: vi.fn(() => Promise.resolve()),
    signOut: vi.fn(() => Promise.resolve()),
    onAuthStateChanged: vi.fn(() => () => undefined),
    connectAuthEmulator: vi.fn()
}));

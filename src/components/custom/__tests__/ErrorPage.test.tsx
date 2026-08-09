import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toast } from 'sonner';
// `ErrorPage` now calls `router.refresh()` after `reset()` to clear sticky
// SSR failures. `renderWithProviders` does not mount Next's app-router
// (per its docstring), so `useRouter` throws unless we stub it here.
vi.mock('next/navigation', () => ({
    useRouter: () => ({
        refresh: vi.fn(),
        replace: vi.fn(),
        push: vi.fn(),
        back: vi.fn(),
        forward: vi.fn()
    })
}));
import { CompassAtom } from '@/components/custom/ErrorPageAtoms';
import { renderWithProviders } from '@/test-utils/renderWithProviders';
import { ErrorPage } from '../ErrorPage';
// Mirrors `RETRY_FALLBACK_MS` in ErrorPage.tsx — the window during which
// the boundary is allowed to recover before we surface a failure toast.
// Keep this in sync if the constant moves.
const RETRY_FALLBACK_MS = 5000;
function renderError(props: Partial<React.ComponentProps<typeof ErrorPage>> = {}) {
    throw new Error("public-skeleton: not implemented");
}
describe('<ErrorPage>', () => {
    throw new Error("public-skeleton: not implemented");
});

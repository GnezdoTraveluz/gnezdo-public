import { act, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { CountryCode } from 'libphonenumber-js';
import { renderWithProviders } from '@/test-utils/renderWithProviders';
import { CountryCodePicker } from './CountryCodePicker';
function setup(initial: CountryCode | null = null) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * The picker trigger is a `<button role="combobox" aria-expanded ...>`.
 * After Phase 8 the popover also renders a `<CommandInput>` (cmdk) which
 * jsdom+testing-library also resolve to `role=combobox` — so role-based
 * queries return multiple matches. The trigger is the ONLY `<button>`
 * with that role (the search input renders as `<input>`), so look it up
 * directly by tag.
 */
function getTrigger(): HTMLButtonElement {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Open the popover by clicking the trigger. `PopoverContent` is configured
 * with `onOpenAutoFocus={(e) => e.preventDefault()}`, so focus stays on the
 * trigger even after Radix opens the popover — no need to force focus back.
 */
function openPicker() {
    throw new Error("public-skeleton: not implemented");
}
function typeKey(trigger: HTMLButtonElement, key: string) {
    throw new Error("public-skeleton: not implemented");
}
describe('CountryCodePicker — type-to-select UX (Phase 7)', () => {
    throw new Error("public-skeleton: not implemented");
});

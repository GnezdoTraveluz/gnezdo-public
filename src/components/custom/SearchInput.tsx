'use client';
import { Search, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { forwardRef, type ComponentProps } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
interface SearchInputProps extends Omit<ComponentProps<typeof Input>, 'value' | 'onChange' | 'type'> {
    value: string;
    onChange: (next: string) => void;
    /** Optional side-effect after the X is clicked (e.g. blur, focus a sibling). */
    onClear?: () => void;
    /** Tailwind classes applied to the outer `relative` wrapper. */
    containerClassName?: string;
}
/**
 * Reusable search input with an inline magnifier icon and a conditional
 * clear (X) button. Promoted to `src/components/custom/` because 8 list
 * pages render the same triple (`<div className="relative">` + `<Search>`
 * icon + `<Input>` + optional `<X>` clear) and BookingsHeader already had
 * the inline X pattern.
 *
 * The X only renders when `value` is non-empty AND `disabled` is false.
 * Clicking it sets `value` to `''` (via `onChange`) and invokes `onClear`
 * for any caller side-effect. Focus stays in the input by default — the
 * input is a controlled field, so the next render paints the cleared
 * value; the X disappears, focus remains.
 *
 * `forwardRef` is exposed because BookingsHeader wires a `/` keyboard
 * shortcut (`searchInputRef.current?.focus()`).
 *
 * Uses `type="text"` (not `type="search"`) on purpose — Chrome/Webkit
 * render a builtin UA clear X for `type="search"` inputs, which would
 * stack on top of our themed X and produce two stacked clear buttons.
 * The `inputMode="search"` still gives mobile users the right keyboard.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(({ value, onChange, onClear, containerClassName, className, disabled, ...rest }, ref) => {
    throw new Error("public-skeleton: not implemented");
});
SearchInput.displayName = 'SearchInput';

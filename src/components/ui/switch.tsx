'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';

/**
 * Plain toggle switch — built without `@radix-ui/react-switch` to avoid
 * adding a new dependency. Mirrors the visual behaviour of the Radix-based
 * Switch (`data-[state=checked]:bg-primary`) so consumers can apply the
 * same Tailwind variants.
 *
 * ARIA: root button is `role="switch"` with `aria-checked`.
 */
export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
    { className, checked: checkedProp, defaultChecked, onCheckedChange, onClick, disabled, ...props },
    ref
) {
    const [uncontrolledChecked, setUncontrolledChecked] = React.useState<boolean>(defaultChecked ?? false);
    const isControlled = checkedProp !== undefined;
    const checked = isControlled ? Boolean(checkedProp) : uncontrolledChecked;

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;
        const next = !checked;
        if (!isControlled) setUncontrolledChecked(next);
        onCheckedChange?.(next);
        onClick?.(event);
    };

    return (
        <button
            ref={ref}
            type="button"
            role="switch"
            aria-checked={checked}
            data-state={checked ? 'checked' : 'unchecked'}
            disabled={disabled}
            onClick={handleClick}
            className={cn(
                'focus-visible:ring-ring focus-visible:ring-offset-background inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                checked ? 'bg-primary' : 'bg-input',
                className
            )}
            {...props}
        >
            <span
                className={cn(
                    'bg-background pointer-events-none block h-4 w-4 rounded-full shadow-lg ring-0 transition-transform',
                    checked ? 'translate-x-4' : 'translate-x-0'
                )}
            />
        </button>
    );
});

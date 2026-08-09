'use client';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils'; // adjust path if needed
import type { ComponentProps } from 'react';
interface NumberFieldProps extends Omit<ComponentProps<typeof Input>, 'value' | 'onChange' | 'type' | 'inputMode'> {
    value: number | undefined;
    onChange: (value: number | undefined) => void;
    /** Optional read‑only suffix (e.g. currency symbol) shown on the right */
    suffix?: string;
}
export function NumberField({ value, onChange, suffix, className, ...props }: NumberFieldProps) {
    throw new Error("public-skeleton: not implemented");
}

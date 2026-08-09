'use client';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
interface SegmentedFieldOption {
    value: string;
    label: string;
}
interface SegmentedFieldProps {
    value: string | undefined;
    onChange: (value: string) => void;
    options: SegmentedFieldOption[];
    /** When `true`, every trigger is rendered with `disabled={true}` (read-only mode). */
    disabled?: boolean;
}
/**
 * Segmented toggle built on shadcn `Tabs`, used in place of a `Select` for
 * fields with exactly two options (yes/no booleans, 2-value enums) — a full
 * -width control makes the choice scannable at a glance in a long form.
 */
export function SegmentedField({ value, onChange, options, disabled }: SegmentedFieldProps) {
    throw new Error("public-skeleton: not implemented");
}

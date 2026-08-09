'use client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
const TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => {
    throw new Error("public-skeleton: not implemented");
});
interface TimeFieldProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    /** Localized placeholder shown in the trigger when no time is picked. */
    placeholder?: string;
}
/**
 * Single shadcn `Select` with 30-minute-step options (`00:00`…`23:30`, 48
 * total) that reads/writes an `"HH:mm"` string — the backend format is
 * unchanged, only the input UX is friendlier than a free-text field.
 */
export function TimeField({ value, onChange, disabled, placeholder }: TimeFieldProps) {
    throw new Error("public-skeleton: not implemented");
}

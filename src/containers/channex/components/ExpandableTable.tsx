'use client';
import { ChevronRight } from 'lucide-react';
import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';
interface ExpandableTableProps {
    /** Whether the row is currently expanded. Controlled. */
    open: boolean;
    /** Called when the user toggles the row. */
    onToggle: () => void;
    /** Summary row content (rendered as a `<tr>`). */
    summary: ReactNode;
    /** Expanded content (rendered as one or more `<tr>`s after the summary). */
    children: ReactNode;
    /** Accessible label for the toggle button. */
    expandLabel: string;
    collapseLabel: string;
    isOpen: boolean;
}
/**
 * First expandable-row primitive in the project. Uses native
 * `<details>` / `<summary>` semantics for free keyboard support
 * (Enter/Space toggle, screen-reader announcement of expanded state).
 *
 * Container-local — single consumer (UsersTable). Promote to
 * `src/components/custom/` only if a second container adopts it.
 *
 * Layout: the component renders its own `<tbody>` so callers can drop
 * `<ExpandableTable>` directly inside a shadcn `<Table>` without managing
 * row nesting. Chevron rotation is driven by `[open]` on the
 * `<summary>` element via Tailwind's `data-[open]:` variant.
 */
export function ExpandableTable({ open, onToggle, summary, children, expandLabel, collapseLabel, isOpen }: ExpandableTableProps) {
    throw new Error("public-skeleton: not implemented");
}

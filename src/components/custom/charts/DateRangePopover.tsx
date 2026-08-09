'use client';
import { format } from 'date-fns';
import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
export type DateRangePopoverProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    value?: {
        startDate: string;
        endDate: string;
    };
    onApply: (range: {
        startDate: string;
        endDate: string;
    }) => void;
    onCancel?: () => void;
    labels: {
        apply: string;
        cancel: string;
        start: string;
        end: string;
        placeholder: string;
    };
};
export type DateRangePopoverContentProps = {
    value?: {
        startDate: string;
        endDate: string;
    };
    labels: {
        apply: string;
        cancel: string;
        start: string;
        end: string;
        placeholder: string;
    };
    onApply: (range: {
        startDate: string;
        endDate: string;
    }) => void;
    onCancel?: () => void;
};
export function DateRangePopoverContent({ value, labels, onApply, onCancel }: DateRangePopoverContentProps) {
    throw new Error("public-skeleton: not implemented");
}
export function DateRangePopover({ open, onOpenChange, value, onApply, onCancel, labels }: DateRangePopoverProps) {
    throw new Error("public-skeleton: not implemented");
}

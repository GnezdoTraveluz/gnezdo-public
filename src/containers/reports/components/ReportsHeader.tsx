'use client';
import { Download } from 'lucide-react';
import { PeriodSwitcher, type PeriodValue } from '@/components/custom/charts/PeriodSwitcher';
import { Button } from '@/components/ui/button';
interface ReportsHeaderProps {
    title: string;
    subtitle: string;
    exportLabel: string;
    period: PeriodValue;
    periodLabels: Partial<Record<PeriodValue, string>>;
    onExport: () => void;
    customLabels?: {
        apply: string;
        cancel: string;
        start: string;
        end: string;
        placeholder: string;
    };
    onCustomApply?: (range: {
        startDate: string;
        endDate: string;
    }) => void;
    customRange?: {
        startDate: string;
        endDate: string;
    };
}
/**
 * Title row + period switcher + export button. The Finance placeholder
 * tab was removed from `REPORTS_TABS`, so the export button is always
 * enabled here; restore the disabled-state plumbing when the Finance
 * module ships (see critique snapshot for the prior `exportDisabled` /
 * `exportDisabledHint` pattern).
 */
export function ReportsHeader({ title, subtitle, exportLabel, period, periodLabels, onExport, customLabels, onCustomApply, customRange }: ReportsHeaderProps) {
    throw new Error("public-skeleton: not implemented");
}

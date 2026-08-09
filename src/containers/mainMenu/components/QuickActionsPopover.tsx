'use client';
import { Building2, CalendarPlus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslations } from '@/hooks/useTranslations';
import { useRouter } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { type UserRole } from '../../auth/types';
interface QuickActionsPopoverProps {
    role: UserRole;
    onAction?: () => void;
}
const isManagerPlus = (role: UserRole) => role === 'manager' || role === 'super_admin';
export function QuickActionsPopover({ role, onAction }: QuickActionsPopoverProps) {
    throw new Error("public-skeleton: not implemented");
}
export function QuickActionsTrigger({ onClick, 'aria-expanded': ariaExpanded, 'aria-haspopup': ariaHasPopup, 'aria-label': ariaLabel }: {
    onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
    'aria-expanded': React.AriaAttributes['aria-expanded'];
    'aria-haspopup': React.AriaAttributes['aria-haspopup'];
    'aria-label': React.AriaAttributes['aria-label'];
}) {
    throw new Error("public-skeleton: not implemented");
}

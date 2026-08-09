import { Check, Circle, Clock, XCircle } from 'lucide-react';

import type { ChannexChannelActivationStatus } from '@/api/channex/types';
import type { ComponentType } from 'react';

const STATE = {
    pending: 'bg-cta/18 text-cta-hover border-cta/50',
    inProgress: 'bg-secondary/14 text-secondary border-secondary/40',
    settled: 'bg-primary/12 text-primary border-primary/40',
    destructive: 'bg-destructive/12 text-destructive border-destructive/40',
    muted: 'bg-muted text-muted-foreground border-border'
} as const;

export const ACTIVATION_STATUS_META: Record<
    ChannexChannelActivationStatus,
    {
        labelKey: string;
        badgeClassName: string;
        leadingIcon?: ComponentType<{ className?: string }>;
        descriptionKey?: string;
    }
> = {
    pending_review: {
        labelKey: 'activation_status_pending_review',
        badgeClassName: STATE.pending,
        leadingIcon: Clock,
        descriptionKey: 'activation_status_pending_review_help'
    },
    ready: {
        labelKey: 'activation_status_ready',
        badgeClassName: STATE.inProgress,
        leadingIcon: Circle,
        descriptionKey: 'activation_status_ready_help'
    },
    live: {
        labelKey: 'activation_status_live',
        badgeClassName: STATE.settled,
        leadingIcon: Check
    },
    deactivated: {
        labelKey: 'activation_status_deactivated',
        badgeClassName: STATE.muted,
        leadingIcon: XCircle
    }
};

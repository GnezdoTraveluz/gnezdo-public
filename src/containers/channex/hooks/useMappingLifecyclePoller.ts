import { useEffect, useRef } from 'react';
import { isPendingActivation } from '@/containers/channex/utils/pendingActivation';
import feathersClient from '@/services/feathersClient';
import type { ChannexChannelMapping, ChannexChannelActivationStatus } from '@/api/channex/types';
const POLL_INTERVAL_MS = 3000;
export function useMappingLifecyclePoller(mappingId: string | undefined, status: ChannexChannelActivationStatus | undefined | null, onUpdate: (mapping: ChannexChannelMapping) => void): void {
    throw new Error("public-skeleton: not implemented");
}

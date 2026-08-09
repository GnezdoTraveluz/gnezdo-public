import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { ACTIVATION_STATUS_META } from '@/containers/channex/utils/activationStatusMeta';
import type { ChannexChannelActivationStatus } from '@/api/channex/types';
interface Props {
    status: ChannexChannelActivationStatus | undefined | null;
    showDescription?: boolean;
    loading?: boolean;
}
export function MappingActivationChip({ status, showDescription = false, loading = false }: Props) {
    throw new Error("public-skeleton: not implemented");
}

import { ErrorBoundary } from '@/components/ErrorBoundary/ErrorBoundary';
import { MiniAppRootInner } from './MiniAppRootInner';
import type { ReactNode } from 'react';
interface Props {
    children: ReactNode;
}
const miniAppErrorFallback: React.ReactElement = (<div className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 py-10 text-center">
        <h2 className="text-base font-medium">TG_BOOTSTRAP_CRASH</h2>
        <p className="text-muted-foreground text-sm">Mini App bootstrap failed. Please reopen from the bot menu.</p>
    </div>);
export function MiniAppRoot({ children }: Props): React.ReactElement {
    throw new Error("public-skeleton: not implemented");
}

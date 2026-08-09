'use client';
import { Component, type ErrorInfo, type ReactNode } from 'react';
interface Props {
    fallback: ReactNode;
    children: ReactNode;
}
interface State {
    error: Error | null;
}
export class ErrorBoundary extends Component<Props, State> {
    override state: State = { error: null };
    static getDerivedStateFromError(error: Error): State {
        throw new Error("public-skeleton: not implemented");
    }
    override componentDidCatch(error: Error, info: ErrorInfo): void {
        throw new Error("public-skeleton: not implemented");
    }
    override render(): ReactNode {
        throw new Error("public-skeleton: not implemented");
    }
}

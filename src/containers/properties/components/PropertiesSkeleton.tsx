'use client';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
interface PropertiesSkeletonProps {
    count?: number;
}
/**
 * Stateless — placeholder grid while the properties fetch resolves.
 *
 * Mirrors the real PropertyCard silhouette so the swap to real content
 * causes zero CLS. Card surface, hero (16/9), three-line body (title +
 * price + meta), and footer with up to three action placeholders all
 * match the real card geometry per the vertical-tightening brief.
 */
export function PropertiesSkeleton({ count = 6 }: PropertiesSkeletonProps) {
    throw new Error("public-skeleton: not implemented");
}

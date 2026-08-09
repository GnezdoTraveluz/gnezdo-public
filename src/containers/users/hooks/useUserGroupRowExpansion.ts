'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { apiServices } from '@/api/services';
import { shouldHideSuperadminRow } from '@/containers/users/utils/roleFilter';
import { useIsManager } from '@/hooks/useRole';
import feathersClient from '@/services/feathersClient';
import type { User } from '@/api/users/types';
/**
 * Per-group expand state + lazy server fetch + real-time patching.
 *
 * Each expanded group triggers one `feathersClient.service('users').find`
 * with `{ userGroupId }`. The result is cached until the row collapses or
 * unmounts. Real-time user events (`created` / `patched` / `updated` /
 * `removed`) re-key the cached list in place so a freshly-assigned user
 * shows up the moment they appear on the wire.
 *
 * Custom-logic hook, lives inside the users container (one consumer) per
 * the container-vs-global rule.
 */
export const useUserGroupRowExpansion = (): {
    expandedIds: Set<string>;
    isExpanded: (groupId: string) => boolean;
    toggle: (groupId: string) => void;
    members: (groupId: string) => User[];
    isLoading: (groupId: string) => boolean;
    hasLoaded: (groupId: string) => boolean;
} => {
    throw new Error("public-skeleton: not implemented");
};

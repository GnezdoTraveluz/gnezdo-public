'use client';
import { notification } from 'antd';
import { createContext, type FC, type PropsWithChildren, useMemo } from 'react';
import type { NotificationInstance } from 'antd/es/notification/interface';
export const NotificationsContext = createContext<{
    api?: NotificationInstance;
}>({});
export const NotificationsProvider: FC<PropsWithChildren> = ({ children }) => {
    throw new Error("public-skeleton: not implemented");
};

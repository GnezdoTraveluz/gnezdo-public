import { Danger, TickSquare, Warning2 } from 'iconsax-react';
import { type FC } from 'react';
import { IoIosClose } from 'react-icons/io';
import { notificationColors } from '@/components/custom/notification/config';
import { type NotificationTypes } from '@/components/custom/notification/types';
export const Notification: FC<{
    type?: NotificationTypes;
    message: string;
    description?: string;
    undo?: () => void;
    onClose?: () => void;
}> = ({ message, description, undo, type = 'success', onClose }) => {
    throw new Error("public-skeleton: not implemented");
};

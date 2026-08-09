'use client';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { getPublicEnv } from '@/config/environment';
import { telegramLink } from '@/containers/profile/services/telegramLink';
export interface TelegramBlock {
    telegramId: number;
    username?: string;
    linkedAt: number;
    notifyEnabled: boolean;
}
export function TelegramSection({ telegram }: {
    telegram: TelegramBlock | null;
}) {
    throw new Error("public-skeleton: not implemented");
}

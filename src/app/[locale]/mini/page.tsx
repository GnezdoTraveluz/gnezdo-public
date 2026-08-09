'use client';
import { initData, openTelegramLink } from '@telegram-apps/sdk';
import { useRawInitData, useSignal } from '@telegram-apps/sdk-react';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { getPublicEnv } from '@/config/environment';
import { auth, signInWithCustomToken } from '@/containers/auth/services/firebase';
import { establishTelegramCookies } from '@/containers/telegram/actions/establishTelegramCookies';
import { exchangeTelegramInitData, type TelegramExchangeResult } from '@/containers/telegram/actions/exchangeTelegramInitData';
import { parseStartParam } from '@/containers/telegram/parseStartParam';
import { useTranslations } from '@/hooks/useTranslations';
import feathersClient from '@/services/feathersClient';
type Phase = {
    kind: 'loading';
} | {
    kind: 'error';
    code: string;
    message: string;
} | {
    kind: 'redirecting';
} | {
    kind: 'notLinked';
};
function openBotChat(botUsername: string): void {
    throw new Error("public-skeleton: not implemented");
}
export default function MiniAppPage(): React.ReactElement {
    throw new Error("public-skeleton: not implemented");
}

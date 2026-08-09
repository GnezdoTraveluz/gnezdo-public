export type TelegramExchangeOk = {
    kind: 'ok';
    firebaseCustomToken: string;
    user: {
        id: string;
        firstName: string;
        lastName: string;
        role: string;
        email: string;
    };
};
export type TelegramExchangeErrCode = 'TG_NO_INITDATA' | 'TG_EXCHANGE_THREW' | 'TG_FIREBASE_SIGNIN' | 'TG_FIREBASE_TOKEN' | 'TG_FEATHERS' | 'TG_COOKIE' | 'TG_BOOTSTRAP_TIMEOUT' | 'TG_NO_PENDING_CONTACT' | 'TG_USER_CREATE_FAILED' | 'TG_SIGNATURE' | 'TG_EXPIRED' | 'TG_FORMAT' | 'TG_NOT_LINKED' | 'NETWORK' | 'UNKNOWN';
export type TelegramExchangeErr = {
    kind: 'err';
    code: TelegramExchangeErrCode;
    message: string;
};
export type TelegramExchangeResult = TelegramExchangeOk | TelegramExchangeErr;
type RawBody = {
    firebaseCustomToken?: unknown;
    user?: unknown;
    code?: unknown;
    message?: unknown;
    error?: unknown;
    data?: {
        code?: unknown;
    };
};
const TRANSPORT_ERRORS: Record<string, TelegramExchangeErrCode> = {
    network: 'NETWORK',
    invalid_body: 'UNKNOWN',
    invalid_input: 'TG_NO_INITDATA',
    upstream_malformed: 'UNKNOWN'
};
function resolveErrCode(parsed: RawBody): TelegramExchangeErrCode {
    throw new Error("public-skeleton: not implemented");
}
export async function exchangeTelegramInitData(input: {
    initData: string;
}): Promise<TelegramExchangeResult> {
    throw new Error("public-skeleton: not implemented");
}

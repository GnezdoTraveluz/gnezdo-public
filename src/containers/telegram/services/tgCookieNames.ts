export const TG_JWT_COOKIE = 'tg_jwt';
export const TG_CURRENT_USER_COOKIE = 'tg_currentUser';
export const TG_COOKIE_MAX_AGE_SECONDS = 24 * 60 * 60;

export interface TelegramUserCookie {
    feathersId: string;
    role: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string | null;
    companyName?: string;
    userMeta?: unknown;
}

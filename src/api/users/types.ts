/**
 * Role enum matching the backend schema exactly: `'super_admin' | 'client' | 'manager'`.
 * Used everywhere in new code (D1 from the users plan).
 */
export type UserRoleLiteral = 'super_admin' | 'client' | 'manager';

export interface User {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    firebaseUid: string;
    role: UserRoleLiteral | string;
    companyId?: string;
    companyName?: string;
    /** One-time group assignment for the `client` role. Omitted/empty when not yet assigned. */
    userGroupId?: string;
    status?: 'active' | 'inactive' | string;
    pushToken?: string;
    timezone?: string;
    notificationsEnabled?: boolean;
    /** Telegram-linked account info, present when the user has connected Telegram. */
    telegram?: {
        telegramId: number;
        username?: string;
        linkedAt: number;
        notifyEnabled: boolean;
    };
    // `type` field is reserved for future use (individual / legal-entity)
    // but is not on the backend schema today. Keeping the interface narrow.
    createdAt: number;
    updatedAt: number;
}

type regexOption = { $regex: string; $options: string };

export interface FetchUsersQuery {
    query?: {
        _id?: string;
        $limit?: number;
        $skip?: number;
        $sort?: {
            createdAt?: number;
        };
        companyId?: string;
        role?: string;
        userGroupId?: string;
        firstName?: regexOption;
        lastName?: regexOption;
        email?: regexOption;
        phone?: regexOption;
        $or?: Array<{ firstName: regexOption } | { lastName: regexOption } | { email: regexOption } | { phone: regexOption }>;
        createdAt?: number;
        updatedAt?: number;
    };
}

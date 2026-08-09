/**
 * Invitation types — D1-aligned role enum (`'super_admin' | 'client' | 'manager'`).
 * Mirrors the backend `invitations` service shape; the backend `after.create`
 * hook wraps the result with `{ invitation, inviteUrl }`.
 */
export type InvitationRole = 'super_admin' | 'client' | 'manager';

export interface Invitation {
    _id: string;
    email: string;
    role: InvitationRole;
    /** Present when the role is `client` and the inviter selected a group. */
    userGroupId?: string | null;
    invitedBy?: string;
    /** Signed token included in the invite URL. */
    token?: string;
    /** Epoch ms. */
    expiresAt: number;
    /** Epoch ms once the invitee signs up. */
    consumedAt?: number | null;
    createdAt: number;
    updatedAt?: number;
}

export interface InvitationCreateInput {
    email: string;
    role: InvitationRole;
    userGroupId?: string | null;
}

/**
 * Wrapper returned by the backend `after.create` hook so the UI can hand the
 * recipient a copy-pasteable invite URL without an extra round-trip.
 */
export interface InvitationCreateResult {
    invitation: Invitation;
    inviteUrl: string;
}

type regexOption = { $regex: string; $options: string };

export interface InvitationsQuery {
    query?: {
        _id?: string;
        $limit?: number;
        $skip?: number;
        $sort?: {
            createdAt?: number;
            expiresAt?: number;
        };
        /**
         * `email` accepts either an exact match (`string`) or a Mongo regex
         * operator (`{ $regex, $options }`). The BE `invitation.schema.ts`
         * `querySyntax` only allows the regex shape at the top level — wrapping
         * in `$or` items would fail validation (`must NOT have additional
         * properties: '$regex'`).
         */
        email?: string | regexOption;
        role?: InvitationRole;
        userGroupId?: string | null;
        invitedBy?: string;
        /** Convenience filter — `null` for unconsumed, an `{$gt: 0}` shape for consumed. */
        consumedAt?: number | null | { $ne: number | null };
        /**
         * Reserved for future use — only valid if the BE schema is extended to
         * allow `$regex` on `email` inside `$or` items (mirroring
         * `users.schema.ts`). Today, prefer the top-level `email` filter.
         */
        $or?: Array<{ email: regexOption }>;
    };
}

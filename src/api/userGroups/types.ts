export interface UserGroup {
    _id: string;
    /** Human-readable name shown in the UI. */
    name: string;
    /** Optional Channel Manager link populated by the sync. */
    channexGroupId?: string | null;
    createdAt: number;
    updatedAt: number;
}

export interface UserGroupCreateInput {
    name: string;
}

export interface UserGroupUpdateInput {
    name?: string;
}

type regexOption = { $regex: string; $options: string };

export interface UserGroupsQuery {
    query?: {
        _id?: string;
        $limit?: number;
        $skip?: number;
        $sort?: {
            createdAt?: number;
            name?: number;
        };
        /**
         * `name` accepts either an exact match (`string`) or a Mongo regex
         * operator (`{ $regex, $options }`). The BE `user-group.schema.ts`
         * `querySyntax` only allows the regex shape at the top level — wrapping
         * in `$or` items would fail validation (`must NOT have additional
         * properties: '$regex'`).
         */
        name?: string | regexOption;
        channexGroupId?: string | null;
        /**
         * Reserved for future use — only valid if the BE schema is extended to
         * allow `$regex` on `name` inside `$or` items (mirroring
         * `users.schema.ts`). Today, prefer the top-level `name` filter.
         */
        $or?: Array<{ name: regexOption }>;
    };
}

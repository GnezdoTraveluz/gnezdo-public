export interface Facility {
    _id: string;
    category: string;
    title: string;
    /** Locale the row's `title` is stored in. Backend seeds rows with `lang='en'`. */
    lang?: 'ru' | 'en' | 'uz';
    /** Optional per-locale title map — populated when the source has translated copies. */
    titleByLang?: { ru?: string; en?: string; uz?: string };
    channexId?: string;
    createdBy?: string;
    createdAt: number;
    updatedAt: number;
}

type regexOption = { $regex: string; $options: string };

export interface FetchFacilitiesQuery {
    query?: {
        _id?: string;
        $limit?: number;
        $skip?: number;
        $sort?: {
            createdAt?: number;
            category?: number;
            title?: number;
        };
        category?: string | regexOption;
        title?: string | regexOption;
        /** Server-side locale filter. Backend falls back to `en` when no rows match. */
        lang?: 'ru' | 'en' | 'uz';
        /** FeathersJS per-call pagination override — `false` disables pagination and returns the raw array. */
        paginate?: false;
    };
}

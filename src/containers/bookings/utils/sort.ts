/** Default bookings sort — `dates.start` descending (most recent first). */
export const DEFAULT_SORT = 'dates.start:desc';
/** Parses a `field:dir` sort string into `{ field, direction }`. */
export function parseSort(raw: string | undefined): {
    field: string;
    direction: 'asc' | 'desc';
} {
    throw new Error("public-skeleton: not implemented");
}
/** Builds a Feathers `$sort` clause from a parsed sort. */
export function toFeathersSort(sort: {
    field: string;
    direction: 'asc' | 'desc';
}): Record<string, 1 | -1> {
    throw new Error("public-skeleton: not implemented");
}

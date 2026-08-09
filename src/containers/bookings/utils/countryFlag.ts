/**
 * Convert an ISO 3166-1 alpha-2 country code to its Unicode regional-indicator
 * flag emoji. Mirrors the helper in `PhoneInput/format.ts` (private to that
 * component) — duplicated here because it is two lines and the container-vs-
 * global split in CLAUDE.md keeps this single-consumer helper local. Promote
 * to `src/lib/` once a second container reaches for it.
 */
export function countryFlagEmoji(iso: string): string {
    throw new Error("public-skeleton: not implemented");
}

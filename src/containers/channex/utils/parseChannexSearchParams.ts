export interface ParsedChannexSearchParams {
    search: string;
    page: number;
    /** Local property id (`Property._id`) the deep-link wants the
     *  list to highlight. Set by the rates-page "Open Channex" CTA
     *  via `/channex?propertyId=<localId>&action=openConfig`. The
     *  list expands the owner row containing this property and
     *  pulses the matching "Open config" button. Empty string when
     *  no deep-link. */
    hintPropertyId: string;
    /** Deep-link action. Today only `openConfig` is meaningful — it
     *  tells the table to focus the per-property "Open config"
     *  button. Empty string when no deep-link. */
    hintAction: string;
}
/**
 * Parses URL search params for the /channex list route. Mirrors
 * `parsePropertiesSearchParams.ts` exactly — same return shape, same
 * `page` clamp, same default fallback. Today only carries `search`,
 * `page`, and the deep-link `propertyId` / `action` pair; future
 * tabs/filters can land here without breaking the call site.
 */
export function parseChannexSearchParams(sp: {
    [key: string]: string | undefined;
} | undefined): ParsedChannexSearchParams {
    throw new Error("public-skeleton: not implemented");
}

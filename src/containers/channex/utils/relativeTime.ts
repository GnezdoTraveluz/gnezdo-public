/**
 * Translator type compatible with both `useTranslations('channex')` from
 * next-intl (which returns a richer `Translator<...>` shape) and the
 * project's simplified `TranslationFunction` (`(key) => string`) wrapper.
 *
 * We only need the call-with-options overload — the relative-time keys all
 * interpolate values like `{ m }`, `{ h }`, `{ d }`.
 */
type ChannexTranslator = (key: string, opts?: Record<string, string | number>) => string;
/**
 * Relative-time formatter used by tables that show "updated N min/h/d ago".
 *
 * Mirrors _archive `channelTimeAgo()` (_archive/pages/channex.tsx:195).
 * All strings live under `channex.*` i18n namespace — keys:
 *   just_now, min_ago ({m}), h_ago ({h}), d_ago ({d})
 *
 * Input contract: `number` (epoch **milliseconds**) or `null` /
 * `undefined` for "no value yet". Project-wide convention — every
 * Channex date field on the wire is epoch ms (see `fmtDate.ts:fmtTimeAgo`
 * for the sibling formatter). The previous ISO-tolerance was a
 * transport-consistency accommodation that is no longer needed:
 * `channex_sync_state` and `channex_channel_mappings` both serialise
 * timestamps as numbers. A stray string would surface as `—` instead
 * of silently coercing — the table never renders "NaN days ago".
 */
export const relativeTime = (ms: number | null | undefined, t: ChannexTranslator): string => {
    throw new Error("public-skeleton: not implemented");
};

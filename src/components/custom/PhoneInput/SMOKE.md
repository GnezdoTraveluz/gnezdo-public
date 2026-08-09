# PhoneInput smoke test matrix (Phase 9 — single-field UX)

`PhoneInput` (`src/components/custom/PhoneInput/PhoneInput.tsx`) is the shared international phone field across the app. It auto-detects the country from typed digits (no leading `+` needed), shows the full international number inline (`+998 (91) 101 01 01`), wraps the operator code in parens, and emits `{ countryIso, nationalDigits }` as the controlled value. Five callers wire it: `SignUpForm` (auth sign-up), `CompleteAuthForm` (Google profile completion), `PersonalSection` (profile edit, optional), `GeneralSection` (property edit, required + zod refine via `parsePhoneNumber`), `BookingFormDrawer` (booking customer-details, optional). Two i18n namespaces surface to it: `phone_input.*` (internal copy — placeholder, clear aria) and `property_form_errors.errors.phone.{required,tooLong,invalid}` (the zod error rendered via the `error` prop).

Run with `pnpm dev` (localhost:3000) and exercise each route directly in a browser. Country codes used below: UZ 998 / `998999011121` · US 1 / `12133734253` · RU 7 / `79251234567` · KZ 7 (shared w/ RU).

Wire shape that flows back to each form on every onChange:

```ts
{ countryIso: 'UZ', nationalDigits: '911010101' }   // controlled value
toBareDigits(value) === '998911010101'             // what hits the wire
toE164(value)       === '+998911010101'
```

Display rules:
- Empty: input is empty, placeholder shows `+998 (??) ___ __ __`
- Tentative (no country lock yet): raw digits
- Locked (dial code matched), no national: `+<dialCode>`
- Locked + 1–2 national digits: `+<dial> <digits>` (no parens yet)
- Locked + 3+ national digits: `+<dial> (<first2>) <rest grouped via AsYouType>`
- For countries whose AsYouType template already has parens (US, KZ, AU, CA, BS), the parens come from the template directly.

---

## Auto-format (typing drives the whole display)

### 1. UZ progressive (the headline UX)

1. Open the phone field in any caller.
2. Type the digits `998911010101` sequentially (no `+`, no spaces).

Expected display at each keystroke:

| After typing | Display |
|---|---|
| `9` | `9` |
| `99` | `99` |
| `998` | `+998` |
| `9989` | `+998 9` |
| `99891` | `+998 91` |
| `998911` | `+998 (91) 1` (parens wrap first 2) |
| `998911010101` | `+998 (91) 101 01 01` |

Caller(s): all five (SignUp, CompleteAuth, Personal, General, Booking).
Pass: display matches `+998 (91) 101 01 01` at the end. Wire value is `{UZ, '911010101'}`.

### 2. US (single-field UX locks `+1` on first keystroke)

1. Type `12133734253` in the input.

Expected: after the first keystroke the field becomes `+1` (lock fires immediately for the 1-digit NANP dial code). `12133734253` ends at `+1 (213) 373-4253`.
Caller(s): all five.
Pass: chip — wait, there's no chip — just confirm the input reads `+1 (213) 373-4253` and the wire value is `{US, '2133734253'}`.

### 3. RU

1. Type `79251234567`.

Expected: after `7` the field shows `+7`; after `79` it stays `+7` (no second digit since `+79` isn't a real code); the rest of the digits fall under the lock. Full display: `+7 (92) 5 123-45-67`.
Caller(s): all five.

### 4. KZ (defaults to RU when `+7` is shared)

1. Type `77012345678`.

Expected: `+7` resolves to RU per `CIS_PRIORITY` (UZ not in `+7` group → RU wins). Final display: `+7 (70) 1 234 5678`.
Caller(s): all five.
Pass: wire value is `{RU, '7012345678'}`. To send a KZ-tagged number, the consumer must override `value.countryIso` to `KZ` programmatically (no in-field picker; Phase 9 is type-to-select only).

### 5. Backspace mid-edit

1. Type `998911010101` (locks UZ, formats as `+998 (91) 101 01 01`).
2. Tap Backspace 7 times.

Expected: each backspace removes the last digit; the display re-formats progressively. Walking back through `+998 (91) 101 01 01` → `+998 (91) 101 0` → ... → `+998 91` → `+998 9` → `+998` → `99` → `9`. Once the buffer drops below `998`, the lock releases and the field shows raw tentative digits. The wire value becomes `null` only when the buffer reaches zero.

### 6. Per-country digit cap

UZ caps at 3 (dial) + 9 (national) = 12 digits. typing past 12 silently drops extra digits — the field never collapses to empty.

1. Type `9989990111219` (13 digits) in one go.

Expected: the 13th `9` is dropped at the cap; display is `+998 (99) 901 11 21` (9 national digits, the max). Wire value is `{UZ, '999011121'}`.

Caller(s): all five.
Pass: displayed national digits ≤ 9, never 10+.

---

## Empty / placeholder

### 7. Empty placeholder (UZ is the default locale)

1. Open the page with no prior value.

Expected: input is empty, placeholder shows `+998 (??) ___ __ __` (the default UZ format). No country chip is rendered (Phase 9: single-field UX).

Caller(s): all five.
Pass: input.value is the empty string, input.placeholder is `+998 (??) ___ __ __`.

### 8. Clear via × button

1. Type `998911010101`, then click the × button on the right edge of the field.

Expected: input empties, the × button disappears, the controlled value becomes `null`.
Caller(s): all five.

---

## Pre-fill (server-fed values)

### 9. Pre-fill with bare digits `998911010101`

1. Hydrate the value as `998911010101` (the wire format).
2. Load the page.

Expected: `fromE164OrFallback('998911010101', 'UZ')` parses it. PhoneInput initialises with `value={countryIso:'UZ', nationalDigits:'911010101'}`. First paint shows `+998 (91) 101 01 01`.
Caller(s): all five.

### 10. Pre-fill with E.164 `+998911010101`

Identical visual result to test 9. Both shapes parse to the same `{UZ, '911010101'}`. See `fromE164.ts:39-44`.

### 11. Pre-fill with partial — `998` (bare dial code)

Before Phase 9 this collapsed to `null` because libphonenumber-js rejected a bare dial code. Now: `fromE164OrFallback('998', 'UZ')` returns `{UZ, ''}` (short-circuit in `fromE164.ts`). Display is `+998`. No `+ ?` flicker.

### 12. Pre-fill with `+9989` (dial + 1 national digit)

`parsePhoneNumber('+9989', 'UZ')` throws `TOO_SHORT`. The `fromE164.ts` catch block catches TOO_SHORT and surfaces the locked country + raw national digits, so `+9989` round-trips to `{UZ, '9'}` instead of `null`. Display: `+998 9`.

### 13. Pre-fill with invalid string

`fromE164OrFallback('not-a-number', 'UZ')` returns `null` (no country detected). Field renders empty + UZ placeholder.

---

## Integration (end-to-end through each caller)

All integration tests follow the shape: open form → fill the phone field → submit → assert the wire value at the boundary. The wire format is always `toBareDigits(value)` = `<dialCode><nationalDigits>` (no `+`).

### 14. Sign-up submit with UZ number

1. `/[locale]/auth/register` → fill the rest → type `998911010101` in the phone field.
2. Display reads `+998 (91) 101 01 01`.
3. Click `Sign up`.

Expected: `useRegister` calls the auth server action with `phone: "998911010101"`. After Firebase → Feathers handoff the `currentUser` cookie carries `phone: "998911010101"`. Helper text reads `For booking alerts only — never shared.` (`auth.phone_helper`).

### 15. Profile save with RU number

1. `/[locale]/(home)/profile` → in Personal section change the phone field to `79251234567`.
2. Display reads `+7 (92) 5 123-45-67`.
3. Click `Save changes`.

Expected: `updateCurrentUser` called with `phone: "79251234567"`. Success toast fires. Reload shows `+7 (92) 5 123-45-67`.

### 16. Property save — required + valid

1. `/[locale]/(home)/properties/[id]/edit` → fill all required fields → phone `998911010101`.
2. `Save`.

Expected: zod's `parsePhoneNumber('+998911010101').isPossible()` returns `true`. PATCH succeeds.

### 17. Property save — invalid refine

1. Same page. Clear the phone field, click `Save`.
2. Inline error: `Phone is required` (`property_form_errors.errors.phone.required`).
3. Now type `9921` — `parsePhoneNumber('+9921').isPossible()` returns false → inline error `Enter a valid phone number` (`property_form_errors.errors.phone.invalid`).

### 18. Booking create with GB customer phone

1. From a property's calendar, create-booking drawer.
2. Customer phone field: type `447700900123`.
3. Display: `+44 (77) 00900123` (GB has no template spacing; the manual parens wrap fires).
4. `Save`.

Expected: `createBooking` is called with `customerDetails.phone: "447700900123"`. Drawer closes. Booking row appears immediately (Feathers socket event).

---

## Documented limitations (not bugs)

- **`+1` defaults to first NANP country when defaultCountry isn't in the group.** With `defaultCountry='UZ'` and user types `1`, the lock resolves to the first NANP country alphabetically (AG) — most users in UZ region don't start a phone number with `1`, but if they need US they get AG. Production callers relying on US-default should pass `defaultCountry='US'` explicitly. No in-field picker in Phase 9 — only type-to-select.
- **`+7` shared with KZ always wins for RU.** Same root cause as the chip-based version: `pickCountryForDialCode('7', 'UZ')` prefers the first CIS-priority country in the `+7` group, which is RU. KZ requires programmatic override (`value.countryIso = 'KZ'`).
- **Locked + 1–2 national digits don't add parens.** The parens wrap appears only when the user has typed at least 3 national digits (so we know where the operator code ends). Mid-edit, e.g. `+998 91`, shows raw digits.
- **GB formatting has no internal spacing.** libphonenumber-js's GB template is just `xxxxxxxxxx` (no spaces, no parens), so the GB display is `+44 (77) 00900123` (parens around operator, raw rest). Acceptable; refine to a per-country grouping table if a future caller needs better.
- **Tentative hint for single digits fires now** (LOCK_MIN_DIAL_LENGTH dropped from 2 to 1 in Phase 9 to make `+1` and `+7` lock immediately). `findTentativeMatch` gates on `>= 1` digit, so typing a single `9` already surfaces tentative UZ. Single-digit display still shows the raw digit (not the country badge — there is no badge).

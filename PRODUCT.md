# Product

## Register

product

## Users

**Primary — Property owners (clients).** Light-touch operators who run a small portfolio of hospitality properties (rentals, hotels, aparthotels, B&Bs). They want at-a-glance performance: occupancy, revenue, upcoming arrivals, channel health, unresolved reviews. They check the app between meetings, from a phone as often as a desktop. Trustworthy and efficient over flashy.

**Secondary — Property/hotel managers.** Day-to-day operators handling bookings, calendar, channel sync, reviews, stays, and guest comms across one or more properties. They live in the app — denser screens, more keyboard time, more workflow depth, less status-checking.

**Tertiary — Super-admins.** Platform staff (Gnezdo internal) running multi-tenant views: companies, users, plan limits, system health. Power-user density; deepest screens; admin-only routes.

Roles map to `super-admin | manager | client` in code. The Client role is the first screen a new signup lands on — its density and tone set the brand memory.

## Product Purpose

Gnezdo is a hospitality property management platform. It unifies distribution (channels, OTA sync), operations (bookings, stays, calendar), guest relationships (messages, reviews), and reporting (revenue, occupancy, performance) so an operator can run a property business from one workspace.

Success means: the role-appropriate screen answers "what do I do next?" in the first fold, with the minimum clicks between state change and confirmation. The app should feel operational, not consumer-y.

## Brand Personality

**Three words: bold, confident, operational.**

Tone: short, direct, no hedging. Status-forward copy ("2 bookings pending sync", not "You have some bookings to review"). Hospitality sensibility carried by content and one accent — never by pastel gradients or rounded-everything whimsy.

Persona-vs-density resolved stance: "bold and operational" describes the **default render**, not a uniform density. Client surfaces commit to confident hierarchy and number-forward presentation without becoming cluttered; manager and super-admin screens earn the right to denser layouts as the workflow depth grows.

## Anti-references

- **Generic SaaS purple gradient + Inter-on-white + 3-up card grid.** The 2024–25 AI-template scaffold. Do not produce this.
- **Legacy PMS / accounting UI.** Grey infinite-scroll tables, tiny labels, dated inputs, no hospitality sensibility. This is not 2008 desktop software.
- **Default Antd theme.** The codebase uses Antd 6, but the design must override Antd's default blue / Material-tone visual identity. Antd primitives are allowed; Antd aesthetics are not.
- **Sterile B2B cold/utilitarian.** No warmth, no hospitality. This serves hotels — a corporate-ERP look is the wrong register.

## Design Principles

1. **Operator-first density, role-graded.** Information density tuned to role: client surfaces confident and scannable, manager surfaces workflow-dense, super-admin surfaces power-dense. Bold and operational at every level, density calibrated per role.
2. **State carries meaning.** Status colors map to actual operational states (booking status, channel sync state, availability) consistently. No decorative color; one accent beyond state colors.
3. **Action surfaces, not chrome.** Every screen answers "what do I do here?" in the first fold. Secondary exploration (filters, history, raw data) lives in the second fold or a panel — never displaces the primary action.
4. **Channel + booking as a unified mental model.** Channel sync, bookings, stays, and reviews share a vocabulary and visual rhythm across surfaces. Operators never relearn.
5. **Multi-locale as default, not retrofit.** RU is primary, EN and UZ are parity. Typography, line-length, labels, and date/number formats are designed in all three locales simultaneously from the first component — never translated after the fact.

## Accessibility & Inclusion

- **WCAG 2.1 AA** across all surfaces, audited as part of polish.
- **Multi-script type:** RU (Cyrillic), EN, UZ (Latin). No RTL locales; no script-shaping complexity beyond what fonts handle natively.
- **prefers-reduced-motion: reduce** honored for every animation (entrance, Recharts, modals, drawers). Recharts has known animation defaults that must be tamed.
- **Color is never the sole signal for state.** Icon and label backup on every status indicator, channel state, and booking state.
- **Keyboard navigability** across data tables (sort, filter, pagination, row-actions), dialogs, dropdowns, popovers, calendar, and channel-sync flows.
- **Contrast floor:** 4.5:1 body, 3:1 large/bold. Tested for protanopia and deuteranopia on the status palette.
- **Language switcher** in the top bar (per CLAUDE.md) must be visible across every screen and never hidden in overflow.

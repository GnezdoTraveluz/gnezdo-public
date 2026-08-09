# Gnezdo Public Skeleton

Public, structural mirror of the Gnezdo frontend. **No business logic, no
secrets, no production endpoints.** Shape preserved (file tree, exports,
type signatures, route paths, container boundaries); function bodies are
stubs that throw `public-skeleton: not implemented`.

## What this is

A reference layout for a Next.js 16 App Router project with:

- Locale-prefixed routing (`/ru`, `/en`, `/uz`) via `next-intl`
- A `(home)` route group that gates on a server-rendered current user
- Per-feature containers (`src/containers/<feature>/{components,hooks,services}`)
- `shadcn/ui` primitives under `src/components/ui/` (MIT, from upstream)
- Strict TypeScript, Tailwind 4, Recharts, Sonner, Ant Design v6
- Server Actions for mutations (`src/api/<domain>/`)
- A Feathers client/server split (`src/services/feathersClient.ts`,
  `src/services/feathersServer.ts`)

## What this is not

- Not a runnable app. Every function body throws.
- Not a copy of the real backend contract. Service names and types are illustrative.
- Not a deployment template. `Dockerfile`, docker-compose, deploy notes are intentionally omitted.

## Layout

```
src/
  app/[locale]/        # App Router pages, locale-prefixed
    (home)/            # Authenticated routes, gated on getCurrentUser()
    (grouped)/         # Optional group for related routes
    auth/              # Login / register / complete-auth
    mini/              # Telegram Mini App bootstrap
  api/                 # Server Actions per domain (stubs)
  components/
    ui/                # shadcn/ui primitives (MIT, verbatim)
    custom/            # App-shared custom components
  containers/<feature> # Feature modules (auth, properties, channex, ...)
  hooks/               # Cross-container hooks
  i18n/locales/        # Locale JSON catalogs (ru, en, uz)
  services/            # Feathers client/server, auth utilities
  config/              # Route constants, public env accessors
  types/               # Cross-feature types
  lib/                 # Small utilities
```

## Running

Not a dev project. For reading.

```bash
pnpm install
pnpm typecheck
```

## License

MIT. See `LICENSE`.

# Simeulue Gateway — AGENTS.md

## Project

Vite + React 19 + TypeScript SPA (mobile-first travel guide for Simeulue, Indonesia). No backend — data is bundled in `src/core/data/` and `src/features/*/data/` and persisted to localStorage.

## Quick start

```bash
npm install
npm run dev      # vite dev server
npm run build    # tsc -b && vite build
npm run preview  # serve built dist
npm run typecheck # tsc -b (alias of build's first step)
```

## Architecture (feature-based)

```
src/
├── main.tsx                    # entry: QueryClientProvider + RouterProvider
├── router.ts                   # agregasi route: import rootRoute + 6 route fitur
├── core/                       # global: config, context, styles
│   ├── styles/index.css        # ported legacy/style.css + Tailwind + React-specific
│   ├── i18n/                   # useSettings store + translations (207 keys × en/id)
│   ├── stores/                 # useAppStore (UI state), useToast
│   ├── db/                     # api.ts + localDb.ts (localStorage adapter, 120ms latency)
│   ├── data/locations.ts       # 40 POIs + publicServices (dipakai lintas fitur)
│   ├── lib/utils.ts            # fmtCurr, haversine, locN/locD/biText, TYPE_ICONS/COLORS, genRoutePts, genNavSteps, etaStr, USER_LAT/LNG
│   ├── router/rootRoute.ts     # createRootRoute({ component: AppLayout }) — leaf module utk hindari circular import
│   └── types/                  # type global: Location, Booking, ItineraryData, EmgKey, NavStep, dst.
├── layouts/                    # chrome aplikasi
│   ├── AppLayout.tsx           # Splash, StatusBar, <Outlet/>, 5 modal (dari fitur), BottomNav, Toast; tutup pin sheet + modal saat ganti pathname
│   ├── components/             # Splash, StatusBar, BottomNav, Toast, SafeImg, ModalShell, DetailModal (generic, dipakai beranda + layanan)
│   └── hooks/useClock.ts
└── features/                   # 6 fitur, masing-masing punya components/ hooks/ types/ data/ views/ routes.ts
    ├── beranda/     (/)        # views/BerandaScreen + HeroSlider, WeatherBar, Stats, QuickCards, CultureScroll, FoodScroll, FoodDetail, TriviaList; WeatherModal; useCountUp; data/culture
    ├── peta/        (/map)     # views/PetaScreen + MapView, SearchBar, FilterChips, LayerToggleButton, PinSheet, NavPanel; useFavorites/useToggleFavorite; lib/constants (CHIPS, LEGEND)
    ├── perjalanan/  (/itinerary) # views/PerjalananScreen + TripModal; useItinerary/useSaveItinerary; tripGenerator; data/itinerary (interests, budgets, defaultItinerary)
    ├── layanan/     (/services) # views/LayananScreen + TransportTab, StayTab, FoodTab, PublicTab, BookingModal; useBookings/useCreateBooking; data/transport
    ├── darurat/     (/emergency) # views/DaruratScreen + InfoCard, EmgActionModal; data/emg (emgServices)
    └── akses/       (/access)  # views/AksesScreen + AccessCard
```

- **`legacy/`** — the original vanilla app (`index.html`, `style.css`, `js/`, `script.js`). Reference only; `script.js` is dead code, never edit anything in `legacy/`.
- Rule layering: `features/*` boleh import `core/`, `layouts/`, dan sesama `features/*` untuk modul bersama (mis. `DetailModal` di `layouts/`); `core/` dan `layouts/` TIDAK boleh import dari `features/*` (kecuali `AppLayout` yang merender modal fitur).

## State & i18n

- **Zustand** dengan `persist` middleware:
  - `useSettings` (`src/core/i18n/index.ts`) — `lang` (`"id"` default / `"en"`) + `currency` (`"IDR"`/`"USD"`), stored under `smg:settings`.
  - `useAppStore` (`src/core/stores/useAppStore.ts`) — UI state: filter, currentDay, svcTab, selectedPin, pinSheetOpen, navOpen, modal (`ModalState`), leaflet map refs.
  - `useToast` (`src/core/stores/useToast.ts`) — `showToast(msg)`.
- **i18n**: `T` map in `src/core/i18n/translations.ts` (207 keys × en/id, `TranslationKey` type). Use `useT()` hook (`const t = useT()` then `t("key")`) — it is reactive to lang changes. The plain global `t(key)` exists for non-reactive contexts only.

## Data & persistence

- **Data per fitur**: `beranda/data/culture.ts`, `perjalanan/data/itinerary.ts`, `layanan/data/transport.ts`, `darurat/data/emg.ts`. Data lintas fitur (`locations`, `publicServices`) di `core/data/locations.ts`.
- **TanStack Query** over a localStorage adapter (`src/core/db/localDb.ts`, 120ms simulated latency) exposed via `src/core/db/api.ts`. Keys: `smg:favorites`, `smg:bookings`, `smg:itinerary`.
- Hooks per fitur: `peta/hooks/useFavorites.ts`, `layanan/hooks/useBookings.ts`, `perjalanan/hooks/useItinerary.ts` (initialData = `defaultItinerary`). Future: swap `localDb` for a real API without touching call sites.

## Key conventions

- **Strict TS**: `strict`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` — type-only imports must use `import type`. `npm run build` fails on unused variables.
- **React 19 + TanStack Router**: navigation via `router.navigate({ to: "/map" })` (or `<Link>`). Route per fitur di `features/*/routes.ts` (parent = `rootRoute` dari `core/router/rootRoute.ts`). When navigating + opening a pin sheet, do it in a `setTimeout(..., 300)` AFTER `navigate` (AppLayout closes the pin sheet on pathname change).
- **Leaflet**: `MapView` (di `peta/components/`) creates the map in a `useEffect` with cleanup (`map.remove()`, `setMap(null)`); call `map.invalidateSize()` ~100ms after mount. `NavPanel` uses a separate `#nav-map` instance stored in `navMap`.
- **Modal pattern**: each modal subscribes to `useAppStore(s => s.modal)` and self-guards on `modal.kind`; `ModalShell` renders `id` + `className="open"` (CSS id selectors: `#detail-modal`, `#weather-modal`, `#booking-modal`, `#emg-action-modal`, `#trip-modal`). Modal fitur di `features/*/components/`, di-render global oleh `AppLayout`.
- **Motion**: `motion/react` (`motion` v12). Splash fades at 2.2s, hard-hides at 5s.
- **Helpers** (`src/core/lib/utils.ts`): `fmtCurr(amount, currencyCode)`, `haversine(...)` (km), `locN`/`locD`/`biText` (bilingual text), `TYPE_ICONS`/`TYPE_COLORS`, `distFromUser`, `genRoutePts`, `genNavSteps`, `etaStr`, `USER_LAT`/`USER_LNG`. `src/features/perjalanan/lib/tripGenerator.ts` — `generateSmartTrip`.
- **Images**: `SafeImg` component (fallback SVG placeholder on error). Hero/unsplash URLs are hotlinked.

## External resources

- npm only. Font Awesome 7 + Leaflet 1.9.4 + Tailwind CSS 3 via npm imports; Google Fonts Plus Jakarta Sans via `<link>` in `index.html`.

## Gotchas

- Plain `t()` (non-hook) does **not** re-render on lang change — components that render translations must use `useT()` (this bit us in `BottomNav`).
- `legacy/` HTML ids/classes are the source of truth for CSS selectors — check `legacy/index.html` before inventing new markup.
- Tailwind classes are used sparingly in screens; most styling is the ported legacy CSS.
- No tests, no CI, no linter. Verification = `npm run build` + manual/dev-server check (Playwright smoke tests exist ad-hoc in `/tmp/opencode/psmoke/`).

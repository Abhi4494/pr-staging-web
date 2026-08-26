# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (Next.js)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint (next lint)
```

No test runner is configured.

## Architecture

**Next.js 15 App Router** with React 19, TypeScript, Tailwind CSS 4, and SASS.

### API Layer (`src/lib/`)

- **Axios clients** in `src/lib/axios/`: `prLocalClientApi` (with Content-Type) and `prApiClientWithoutContent` (for FormData uploads). Both attach `x-auth-token` from `NEXT_PUBLIC_API_KEY`.
- Feature-specific API modules (`pcr/`, `mcr/`, `price-trends/`, `forms/`, `seo-data/`, `homepage/`, `blog/`, etc.) export async functions consumed by pages and hooks.
- Backend is a **Node** API at `NEXT_PUBLIC_LOCAL_BASE_URL` with versioned REST endpoints (`/api/v1/`). (The project was migrated from a legacy .NET app to Next/Node end-to-end; only the `login` page is still served from .NET. Self-hosted Node app sits behind IIS Application Request Routing (`ARR/3.0`), so prod responses carry an `X-Powered-By: ASP.NET` header that is an IIS default artifact, NOT evidence of a .NET backend.)
- **Cloudflare does NOT proxy `www.procurementresource.com`** (measured 2026-08-25: prod responses carry `X-Powered-By: ARR/3.0` only — no `cf-ray`, no `server: cloudflare`, i.e. DNS-only / grey-clouded). Never rely on Cloudflare-injected request headers (`cf-ipcountry`, `cf-connecting-ip`) in server code — they never arrive. This assumption is what broke geo detection site-wide; see `src/utils/detectCountry.ts`.

### Data Fetching

- **Server-side** async calls in page components, often using `Promise.allSettled()` for parallel resilient fetching.
- **ISR** via `revalidate` exports on pages (e.g., homepage: 300s).
- **Custom hooks** in `src/hooks/` for client-side data (blogs, careers, price-trends).

### Routing

- 100+ routes in `src/app/` using file-based routing with dynamic segments (`[slug]`, `[page]`) and route groups (`(pcr)`).
- `src/middleware.ts` handles URL normalization and fetches redirect mappings from the API for legacy URLs.

### State & Context

- Redux is installed but minimally used. Most state lives in React hooks.
- `LayoutPropsProvider` (`src/providers/LayoutPropsProvider.tsx`) is a generic context for passing layout props through the component tree. Use `useLayoutProps<T>()` or `useLayoutProp(key)`.

### Component Organization (`src/components/`)

- `ui/sections/` — Page-specific section components (organized by page: `about-us/`, `blog-detail/`, etc.)
- `ui/pr_header/`, `ui/pr_footer/` — Site header and footer
- `ui/common/` — Shared widgets and popups
- `ui/graphs/` — Chart components (D3, Nivo)
- `svgs/` — SVG icon components
- `seo/` — JSON-LD and structured data

### Authentication

- Cookie-based: `.AspNetCore.Cookies` for logged-in state.
- `useAuth()` hook checks `/api/auth` endpoint (returns `{ isLoggedIn }`).
- API requests use `x-auth-token` header (not user auth — it's a service key).

### Forms & CAPTCHA

- `fetchQuickFormAPI()` for JSON submissions, `fetchFormDataAPI()` for multipart.
- **Popup forms (v2, EMR-parity — 2026-08-25)**: `src/components/ui/common/popups/v2/` holds `PopupFormV2` (the body), `PopupModalV2` (a standalone shell for callers that own their own `isOpen`), and `configs.tsx` (one preset factory per variant, each taking `(productName, titleSuffix)` — the header heading is name + trailing suffix, e.g. `"Sugar" + "Price Trends"`). All four popups now render this body: Download Free Sample (via `PopupModalV2`, from `PriceCarousel`) and Request Customisation / Ask Our Analyst / Inquiry Before Buying (via `RenderPopUp` in `popups/index.tsx`, whose thin wrappers were migrated). The legacy `popups/PopupForm.tsx` is unused but kept on disk as the rollback path. Both shells portal to `document.body` (transformed ancestors otherwise clip the overlay and scope its z-index under the header) and put the scroll on the overlay, not the card.
- **Popup viewport-fit tiers (2026-08-25)**: everything up to and including the SUBMIT button must be on screen at every viewport; only the trust line below it may need scroll. Done in CSS only (no JS measuring) at the end of `src/app/globals.css` — height-keyed tiers (`≤900 / ≤780 / ≤680 / ≤560`) progressively shrink heading size, paddings and field gaps via `.pv-*` marker classes on `PopupFormV2` (`.pr-popup-v2` card, `.pv-header/.pv-title/.pv-subtitle/.pv-form/.pv-label/.pv-input/.pv-textarea/.pv-captcha/.pv-submit/.pv-note/.pv-thanks`) plus `.pv-overlay-pad` on both shells' centring wrapper. Three more tiers continue the same single-column ladder for very short viewports: `≤520` (heading clamped to 2 lines), `≤440` (1-line heading, PDF badge scaled down) and `≤380` (subtitle hidden). **One field per row ALWAYS, and the card never exceeds its max-width — 425px since 2026-08-26 (was 520px)** (user spec) — an earlier 2-column tier for short-and-wide viewports was REMOVED because the same query matches an ordinary desktop window at 200% browser zoom; it is kept commented out in `globals.css` as Tier 5 with a do-not-re-enable note. Two extra markers matter for the short tiers: `.pv-dial` (the dial-code pill carries its own `py-2.5` and otherwise sets the phone row's height) and `.pv-icon` (below ~440px tall the 34x38 PDF badge, not the text, sets the header height). The rules are UNLAYERED so they beat Tailwind's `@layer utilities` without `!important` — keep them outside any `@layer`. Verified in-browser across 30 viewports (1920x1080 → 320x480 → 740x360); the only shape that still scrolls is ≤320px tall (568x320, iPhone-5-era landscape), which cannot fit six single-column fields at any type size.
- **Request-sample thank-you flow**: every request-sample endpoint returns `showCorporateStep` plus `data.RequestSampleId` / `data.TypeId`. `false` → plain thank-you; `true` (personal address) → the "use your business email" step, which amends the lead via the `emailupdate` alias (`form/request-sample/email-update`). That body's `ReportId` key carries the **RequestSampleId**, and `TypeId` selects the table (1-3 from the response for MCR / PCR report / PCR product; price trend returns null and is sent as **4**). The amend response's `isPersonalEmail` decides between "saved but still generic" and falling through to the plain thank-you; a repeat of the address already on record is caught client-side because the endpoint accepts it silently.
- **In-banner request-sample CTAs open the popup (2026-08-25)**: `src/components/ui/common/BannerSamplePopup.tsx` exports `BannerSamplePopupProvider` (owns a `PopupModalV2` + publishes an opener on context) and `BannerSampleTrigger` (renders the same `<Link href>`, intercepts a plain left click, falls back to plain navigation with no provider — so the href stays crawlable and ctrl/cmd-click still navigates). Wired on three banners: MCR (`MCRReportsContainerPage` wraps `<Banner>`, endpoint `requestmrr` / `ReportId` / "Manufacturing Report"), PCR product (`PCRPageContainer` wraps the banner, `pcrproduct` / `ProductId` / "Product") and PCR report (both `cost-analysis/[slug]/layout.tsx` server layouts wrap `<Banner>`, `pcrreport` / `ReportId` / "PCR Report") — the context reaches CTAs built in server components because context resolves where an element is *rendered*. **Only the in-banner CTAs changed**; nav tabs, `ExtLinks`, `AdditionalLinks` and the card lists still navigate to the request-sample pages. **The Freshworks payload is byte-identical to the page each CTA replaced** (user spec 2026-08-25): the provider takes `formId` + `queryType` verbatim from that page's `<FormProviderV2 additionalData>` and builds the popup config with `requestSampleConfigV2`, whose `PopupFormV2Config.formId` / `.queryType` override the derived `${formIdPrefix}-${category}-form-v2` and `"<prefix> - <category>"` values. Pairs used: `mcr-report-request-sample-form` / "Request Sample - Manufacturing Report", `pcr-report-request-sample-form` / "Request Sample - Production Cost Report", `pcr-product-request-sample-form` / "Request Sample - Product". `cf_report_name` = `resourceName` and `cf_report_segment` = `resourceCategory` already match without an override — except on the PCR report banner, which passes `resourceName={reportDetail.name}` explicitly because its heading uses `shortName`. Presets that set neither override (price trend / the three legacy popups) are unaffected.
- **Resource-center mobile sticky strip**: `price-trend-products/BannerEnquireStrip.tsx` is one full-width red blinking button (no separate Enquire pill) that opens the same `requestpt` popup as the Enquire card in `PriceCarousel`. The blink is `.pr-enquire-blink.is-blinking` in `globals.css` (background-color pulse, class only applied while the strip is visible, disabled under `prefers-reduced-motion`).
- Canvas-based CAPTCHA: generated client-side via `generateCaptchaToken()` in `src/utils/helpers.ts`, rendered on canvas in `CaptchaInputV2`, and verified frontend-only in `FormProviderv2.tsx` by comparing user input against the generated token. The API routes (`/api/captcha/generate` and `/api/captcha/verify`) exist but are **not in use**.
- Captcha length + charset are controlled site-wide by `CAPTCHA_LENGTH` and `CAPTCHA_MODE` constants at the top of `src/utils/helpers.ts`. Current: 4 chars, alphanumeric. Future back-door: flip `CAPTCHA_MODE` to `"numeric"` for numbers-only — no other code changes required (`CaptchaInputV2` canvas adapts to whatever length is generated).
- Canvas dimensions (`CAPTCHA_CANVAS_WIDTH`, `CAPTCHA_CANVAS_HEIGHT` — same file) are consumed by every captcha canvas instance (`CaptchaInputV2`, the inline copies in `purchase/PurchaseForm` and `purchase/pcr/PCRPurchaseForm`, `popups/v2/PopupFormV2` — which since 2026-08-25 backs all four popups — and the now-unused `popups/PopupForm.tsx`) and by the shared `src/utils/drawCaptcha.ts`. If `CAPTCHA_LENGTH` ever changes, bump `CAPTCHA_CANVAS_WIDTH` accordingly (~32px per char + 32px padding) — `drawCaptcha` auto-derives char spacing from canvas width.

### Performance Patterns

- `ClientOnlyWidgets` uses dynamic imports + `requestIdleCallback` to defer non-critical widgets (LiveChat, Cookies, Toast).
- Font preloading (Inter for body, Lora for headings).
- Next.js Image component with allowed domains configured in `next.config.ts`.

### Tailwind Theme

Custom breakpoints use `desk-lg/md/sm`, `tab-lg/md/sm`, `mob-lg/md/sm` naming. Primary color is `#6B46C1`. Font families: Inter (body), Lora (headings).

### Path Alias

`@/*` maps to `src/*` (configured in `tsconfig.json`).

### Instructions
- whatever images, console logs or any other data you get save or add it inside dummy folder
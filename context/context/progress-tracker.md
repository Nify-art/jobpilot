# Progress Tracker

Update this file after every completed feature. Any AI agent reading this should immediately know what is done, what is in progress, and what is next.

---

## Current Status

**Phase:** Phase 2 — Profile Page
**Last completed:** 04 Database Schema
**Next:** 05 Profile Page — Full UI

---

## Progress

### Phase 1 — Foundation

- [x] 01 Homepage
- [x] 02 Auth
- [x] 03 PostHog Initialization
- [x] 04 Database Schema

### Phase 2 — Profile Page

- [ ] 05 Profile Page — Full UI
- [ ] 06 Profile Save Logic
- [ ] 07 AI Profile Extraction from Resume
- [ ] 08 Resume PDF Generation from Profile

### Phase 3 — Find Jobs Page

- [ ] 09 Find Jobs Page — Full UI
- [ ] 10 Adzuna Job Discovery
- [ ] 11 Filter + Sort + Pagination

### Phase 4 — Job Details Page

- [ ] 12 Job Details Page — Full UI
- [ ] 13 Company Research Agent

### Phase 5 — Dashboard

- [ ] 14 Dashboard Page — Full UI
- [ ] 15 Stats Bar — Real Data
- [ ] 16 Recent Activity — Real Data
- [ ] 17 Analytics Charts — PostHog Data

---

## Decisions Made During Build

- **SSR SDK Import Path:** Decided to import from `@insforge/sdk/ssr` and `@insforge/sdk/ssr/middleware` instead of `@insforge/ssr`, as the latter does not exist on the public npm registry and its SSR utilities are sub-exported by the main SDK package.
- **Cookie Overloads Resolution:** Implemented rest argument handlers (`...args: any[]`) inside `insforge-server.ts` and `middleware.ts` to seamlessly map cookies `set` and `delete` calls. This resolves overloaded signature mismatches between Next.js cookie stores and InsForge's custom `CookieStore` interface.
- **PKCE OAuth Callback and Verifier:** Implemented the OAuth callback as a Route Handler (`app/(auth)/callback/route.ts`) rather than a Page component. This allows the callback to dynamically write and read the HTTP-only `insforge_code_verifier` cookie using the SDK's `createAuthActions({ requestCookies, responseCookies })` interface and handle redirects reliably.
- **Temporary Dashboard Placeholder:** Added a temporary landing page at `/dashboard` displaying a placeholder message for profile setup and a sign out button, ensuring successful redirects on login before full dashboard UI implementation.

---

## Notes

- Checked and fetched the latest anonymous key and base URL directly from the InsForge MCP server (`get-anon-key` and `get-backend-metadata`) to initialize `.env.local` accurately.
- Installed `lucide-react` to support UI icons on the login page.
- Created `app/dashboard/page.tsx` as a temporary placeholder containing the `Navbar` and a profile setup informational card.



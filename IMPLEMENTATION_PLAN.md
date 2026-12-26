# IMPLEMENTATION PLAN

**Project:** Yazid — Personal Digital Space  
**Primary Source of Truth:** `CONTEXT.md`

---

## Phase 01 — Project Initialization & Analysis (Current)
- [x] Review `CONTEXT.md` and design reference alignment.
- [x] Initialize Next.js (App Router, TypeScript, Tailwind CSS, `src/` directory).
- [x] Install `lucide-react`.
- [x] Configure `Inter` font and base iOS light-mode CSS tokens in `src/app/layout.tsx` and `src/app/globals.css`.
- [x] Prepare directory structure (`src/components/*`, `src/config/`, `src/types/`, `public/images/`).
- [x] Create `DEVELOPMENT_GUIDELINES.md` and `IMPLEMENTATION_PLAN.md`.
- [ ] Review setup and confirm unresolved content/design items before Phase 02.

---

## Phase 02 — Types, Configuration & Design System Primitives
- Define TypeScript interfaces in `src/types/index.ts` (`SiteConfig`, `SocialLink`, `CampaignItem`).
- Create centralized configuration files:
  - `src/config/site.ts` (Name, Role, Tagline, Availability status, Banner & Profile image paths, Footer info).
  - `src/config/links.ts` (WhatsApp, TikTok `@yaziddev`, Instagram, GitHub, Personal Portfolio `https://yazidcodes.id`).
  - `src/config/campaigns.ts` (Empty array by default until active campaigns are provided).
- Build `src/components/ui/GlassSurface.tsx` with restrained Liquid Glass styling.

---

## Phase 03 — Core Page Sections
- **Section 01 — Hero / Profile (`src/components/profile/ProfileHero.tsx`):**
  - Full-width banner with multi-stop gradient transition into `#F2F2F7`.
  - Minimal top controls and circular profile picture near the banner transition.
  - Name, Role, Tagline, and configurable Availability indicator.
- **Section 02 — Contact & Social Links (`src/components/links/LinkList.tsx`, `LinkItem.tsx`):**
  - Interactive full-row links with icon/brand mark, label, description, and right-side chevron.
  - WhatsApp styled with highest visual priority (iOS `#007AFF` primary action feel).
  - Clean hover (desktop) and active/pressed (mobile) CSS transitions (`150–200ms`).
- **Section 03 — Campaigns & Affiliate (`src/components/campaigns/CampaignSection.tsx`, `CampaignItem.tsx`):**
  - Data-driven compact list; automatically hidden when no active campaigns exist.
- **Section 04 — Footer:**
  - Minimal footer in `src/app/page.tsx` (or a small semantic footer) with Yazid / Yazidcodes and copyright.

---

## Phase 04 — SEO, Accessibility & Responsive QA
- Complete Open Graph, social preview metadata, and favicon setup.
- Verify keyboard navigation, focus states, `prefers-reduced-motion`, and contrast ratios.
- Test responsive layout across `375px`, `390px`, `402px`, `430px`, tablet, and desktop viewports (no horizontal overflow).
- Run `npm run lint` and `npm run build` for final production verification.

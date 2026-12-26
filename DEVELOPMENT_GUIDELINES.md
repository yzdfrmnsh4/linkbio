# DEVELOPMENT GUIDELINES

**Project:** Yazid — Personal Digital Space  
**Primary Source of Truth:** `CONTEXT.md`

---

## 1. Core Principles

- **Minimal & Intentional:** Every component, style, and interaction must serve a clear purpose. Follow the Anti-AI-Slop rules in `CONTEXT.md` strictly.
- **Mobile-First:** Optimize first for `375px`, `390px`, `402px`, and `430px` viewports. On desktop, keep the interface centered and compact rather than stretching into a wide dashboard.
- **Data-Driven Configuration:** Keep all personal details, images, social URLs, WhatsApp number, availability status, and campaign items in `src/config/`. Never hardcode personal data inside UI components.
- **No Fabricated Data:** Never invent profile portraits, social usernames, URLs, statistics, or active campaigns.

---

## 2. Tech Stack & Dependencies

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack` + `src/app/globals.css`)
- **Typography:** `Inter` via `next/font/google`
- **Icons:** `lucide-react` for UI icons; official SVG / Simple Icons assets only where brand marks are needed.
- **Animations:** Native CSS transitions only (`150–200ms` for interactions, `200–300ms` for small transitions). Respect `prefers-reduced-motion`. Do not install external animation libraries.

---

## 3. Architecture & File Organization

```text
src/
  app/
    layout.tsx          # Root layout, Inter font, global metadata
    page.tsx            # Single-page entry point (Server Component)
    globals.css         # Tailwind import, iOS light-mode tokens, reduced-motion
  components/
    profile/            # ProfileHero.tsx
    links/              # LinkList.tsx, LinkItem.tsx
    campaigns/          # CampaignSection.tsx, CampaignItem.tsx
    ui/                 # GlassSurface.tsx
  config/
    site.ts             # Profile identity, banner/avatar paths, availability, footer
    links.ts            # Contact & social links (WhatsApp, TikTok, Instagram, GitHub, Portfolio)
    campaigns.ts        # Active/approved affiliate & collaboration campaigns
  types/
    index.ts            # Shared TypeScript interfaces
public/
  images/               # Local optimized assets (WebP/AVIF) for banner, avatar, campaign logos
```

- **Server Components by Default:** Keep pages and presentational components as Server Components. Only introduce `"use client"` if genuine client interactivity is required (e.g., copy-link feedback).
- **Avoid Over-Abstraction:** Keep components focused and readable without unnecessary wrapper layers.

---

## 4. Design System Rules

### Color Tokens (Light-Only Initial Release)
- **Background:** `#F2F2F7` (system background), `#FFFFFF` (primary surface)
- **Text:** `#000000` (primary), `#1C1C1E` (secondary emphasis), `#8E8E93` (muted/metadata)
- **Accent:** `#007AFF` (iOS system blue)
- **Supporting:** `#34C759` (availability/success), `#FF3B30` (destructive/warning, only if needed)

### Liquid Glass Usage
- Apply selectively on overlapping/layered surfaces (e.g., top controls, status pills, or floating surfaces over the banner) rather than every component.
- Base material: `background: rgba(255, 255, 255, 0.60)`, `backdrop-filter: blur(20px)`, `border: 1px solid rgba(255, 255, 255, 0.75)`, soft ambient shadow.
- Always prioritize text contrast and rendering performance.

### Typography Scale
- **Hero Name:** `40–48px`
- **Section Heading:** `20–24px`
- **Link Title:** `16–17px`
- **Description:** `13–14px`
- **Supporting Metadata:** `12px`

---

## 5. Accessibility, SEO & Performance

- Use semantic HTML (`<main>`, `<section>`, `<footer>`, `<nav>` where appropriate).
- Ensure full-row click targets with comfortable mobile touch heights (`>= 44px`), visible keyboard focus rings, and sufficient color contrast.
- Use `next/image` with meaningful `alt` text and `priority` on the hero banner/avatar.
- Configure Open Graph metadata, title, description, and favicon in `src/app/layout.tsx`.

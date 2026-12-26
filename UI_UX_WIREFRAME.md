# UI/UX & WIREFRAME SPECIFICATION — Yazid Personal Digital Space

**Phase:** 03 — Mobile-First UI/UX & Wireframe  
**Primary Viewports:** `375px`, `390px`, `402px`, `430px`  
**Secondary Viewports:** Tablet (`768px+`) & Desktop (`1024px+`)  
**References:** `CONTEXT.md`, `DESIGN_SYSTEM.md`, `DEVELOPMENT_GUIDELINES.md`

---

## 1. Mobile Wireframe (`375px` – `430px`)

Single-column, full-width mobile layout with `16px` (`px-4`, or `20px` on `402px+`) horizontal page margins and `#F2F2F7` system background.

```text
+---------------------------------------+  <- 375px / 390px / 402px / 430px
| [o Available]            [Share Icon] |  <- Minimal functional top controls (glass-pill)
|                                       |
|         HERO BANNER IMAGE             |  <- Full-width (h: 200px–220px)
|   (warm/editorial personal artwork)   |
|  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~  |  <- Multi-stop gradient -> #F2F2F7
|        +-------------------+          |
|        |  Profile Picture  |          |  <- 88px circle (-mt-11), 3px #FFF ring
|        |     (88x88px)    o|          |     + optional 8px #34C759 status dot
|        +-------------------+          |
|                                       |
|                Yazid                  |  <- 40px Bold #000000 (-0.025em)
|  Developer • Digital Creator • Tech   |  <- 15px Regular #1C1C1E
|        Build. Create. Explore.        |  <- 13px Regular #8E8E93
|                                       |
|  +---------------------------------+  |  <- 24px gap below profile
|  | [WA]  WhatsApp              >   |  |  <- Primary CTA (#007AFF bg, #FFF text)
|  |       Direct chat & inquiries   |  |     rounded-2xl, min-h 60px
|  +---------------------------------+  |
|                                       |  <- 12px gap
|  +---------------------------------+  |  <- iOS Inset Grouped List (#FFFFFF)
|  | [TT]  TikTok                >   |  |     rounded-2xl, 1px hairline border
|  |       @yaziddev • Coding & tech |  |     divide-y (inset hairline)
|  |---------------------------------|  |
|  | [IG]  Instagram             >   |  |
|  |       Personal updates          |  |
|  |---------------------------------|  |
|  | [GH]  GitHub                >   |  |
|  |       Code and projects         |  |
|  |---------------------------------|  |
|  | [GL]  Personal Portfolio    >   |  |
|  |       yazidcodes.id             |  |
|  +---------------------------------+  |
|                                       |
|  CAMPAIGNS  (Hidden if 0 active)      |  <- 24px gap; 12px Footnote #8E8E93
|  +---------------------------------+  |
|  | [Logo] Campaign Title       ↗   |  |  <- Compact #FFFFFF card, rounded-2xl
|  |        Short description        |  |     p-3.5 (14px), 1px hairline border
|  +---------------------------------+  |
|                                       |
|         Yazid • Yazidcodes            |  <- 32px top margin, 12px Caption
|         © 2026 All rights reserved    |     #8E8E93, minimal footer
+---------------------------------------+
```

### Viewport Adaptation (`375px` → `430px`)
* **`375px`:** `px-4` (`16px` margin), banner `h-[200px]`, avatar `88×88px`, Hero name `40px`.
* **`390px` / `402px`:** `px-4` / `px-5`, banner `h-[210px]`, comfortable breathing room without wrapping link titles.
* **`430px`:** `px-5` (`20px` margin), banner `h-[220px]`, Hero name `42px`.
* **Overflow Guarantee:** `overflow-x-hidden` on root container; long descriptions use `truncate` or `line-clamp-1` so rows never break layout.

---

## 2. Desktop & Tablet Adaptation (`768px+` / `1024px+`)

Desktop **does not** stretch the mobile UI into wide cards or turn into a multi-column dashboard. It preserves the exact personal digital profile proportions:

```text
+-------------------------------------------------------------------+
|                        #F2F2F7 Background                         |
|                                                                   |
|               +-----------------------------------+               |
|               |        Centered Column            |               |
|               |        max-w-[440px]              |               |
|               |                                   |               |
|               |  [Rounded-b-3xl or Edge-to-Edge   |               |
|               |   Banner inside 440px frame]      |               |
|               |                                   |               |
|               |        (Profile + Links +         |               |
|               |         Campaigns + Footer)       |               |
|               |                                   |               |
|               +-----------------------------------+               |
|                                                                   |
+-------------------------------------------------------------------+
```

* **Column Constraint:** Entire main column is centered (`mx-auto w-full max-w-[440px]`) with `py-0 sm:py-8` on desktop so the banner either sits cleanly at the top of the centered `440px` profile frame (`sm:rounded-t-3xl sm:overflow-hidden`) or spans full viewport width at the top while profile/links stay within `max-w-[440px]`.
  * *Recommended:* Full-bleed top banner on mobile (`rounded-none`), and on `sm+` (`640px+`) either a `max-w-[440px]` framed banner (`sm:mt-6 sm:rounded-3xl`) or subtle full-width backdrop fading cleanly into `#F2F2F7`. Using a centered `max-w-[440px]` frame with `sm:mt-6` keeps the banner cropping identical between mobile and desktop without awkward ultra-wide distortion.
* **Avatar & Hero Name (`sm+`):** Avatar scales subtly to `96×96px` (`-mt-12`), Hero name to `44px`.

---

## 3. Component Breakdown

Aligned with `CONTEXT.md` architecture (`src/components/`):

| Component | Path | Responsibility | Type |
| :--- | :--- | :--- | :--- |
| `GlassSurface` | `src/components/ui/GlassSurface.tsx` | Reusable translucent Liquid Glass container (`surface` \| `pill` variants) with WebKit blur, border, and specular highlight. | Server |
| `ProfileHero` | `src/components/profile/ProfileHero.tsx` | Renders replaceable full-width banner, bottom gradient blend, minimal top controls, circular avatar, Name, Role, Tagline, and Availability. | Server (with tiny Client child only if Copy/Share button is interactive) |
| `ShareButton` | `src/components/profile/ShareButton.tsx` | Minimal `glass-pill` icon button in top-right (uses `navigator.share` on mobile or clipboard copy with `Check` icon feedback). | Client (`"use client"`) |
| `LinkList` | `src/components/links/LinkList.tsx` | Renders Section 02: standalone primary WhatsApp CTA + iOS inset grouped container for TikTok, Instagram, GitHub, and Portfolio. | Server |
| `LinkItem` | `src/components/links/LinkItem.tsx` | Full-row clickable `<a>` with `36×36px` icon squircle, title, description, and right chevron. Supports `variant="primary" \| "default"`. | Server |
| `CampaignSection` | `src/components/campaigns/CampaignSection.tsx` | Filters `campaigns` where `active === true`. Returns `null` if empty. Renders compact section heading + list. | Server |
| `CampaignItem` | `src/components/campaigns/CampaignItem.tsx` | Compact notification-style row with campaign logo, title, short description, and external link indicator. | Server |

---

## 4. Spacing Specification

| Area | Property | Value |
| :--- | :--- | :--- |
| **Banner Height** | `h-[200px] sm:h-[220px]` | `200px` mobile, `220px` `402px+`/desktop |
| **Banner-to-Avatar Overlap** | `-mt-11 sm:-mt-12` | Half of `88px` / `96px` avatar sits over the gradient blend |
| **Avatar-to-Name** | `mt-3` (`12px`) | Tight, cohesive identity block |
| **Name-to-Role** | `mt-1.5` (`6px`) | Clear hierarchy without drifting |
| **Role-to-Tagline** | `mt-1` (`4px`) | Compact sub-info |
| **Profile-to-WhatsApp CTA** | `mt-6` (`24px`) | Distinct separation between identity and actions |
| **WhatsApp-to-Social Group** | `mt-3` (`12px`) | Visually connected action zone |
| **Link Row Padding** | `px-4 py-3` (`16px` / `12px`) | `min-h-[58px]` (`60px` for WhatsApp primary) |
| **Row Divider Inset** | `ml-[64px]` (`16px` pad + `36px` icon + `12px` gap) | Classic iOS inset separator aligned with text, not icon |
| **Links-to-Campaigns** | `mt-7` (`28px`) | Clear section break |
| **Campaign Item Gap** | `space-y-2.5` (`10px`) | Compact vertical stack |
| **Bottom-to-Footer** | `mt-10 pb-8` (`40px` / `32px`) | Balanced ending breathing room |

---

## 5. Interaction Specification

| Element | Target & Behavior | Hover (Desktop) | Active / Pressed (Mobile & Desktop) | Focus (Keyboard) |
| :--- | :--- | :--- | :--- | :--- |
| **WhatsApp CTA** | Full row `<a>` (`https://wa.me/...`), opens in new tab/app (`target="_blank" rel="noopener noreferrer"`). | Background shifts `#007AFF` → `#0066D6`; chevron nudges `translate-x-0.5` (`180ms`). | `active:scale-[0.985]` (`150ms`). | `2px` `#007AFF` outline, `2px` offset. |
| **Social / Portfolio Rows** | Full row `<a>` (`min-h-[58px]`), external links open safely in new tab. | Row background `#FFFFFF` → `#F9F9FB`; chevron nudges `translate-x-0.5` (`180ms`). | `active:bg-[#F2F2F7]` + subtle `active:scale-[0.99]` (`150ms`). | `focus-visible:outline-2 focus-visible:outline-accent` inside/around row. |
| **Campaign Item** | Full row `<a>` when `url` is present (non-clickable container if URL omitted). | Background `#FFFFFF` → `#F9F9FB`; external icon nudges slightly (`180ms`). | `active:scale-[0.985]` (`150ms`). | `2px` `#007AFF` outline, `2px` offset. |
| **Share / Copy Pill** | `44×44px` minimum hit area (`glass-pill`). Triggers Web Share API or copies URL with `250ms` icon swap (`Share` → `Check`). | Slight opacity/brightness increase (`180ms`). | `active:scale-[0.95]` (`150ms`). | `2px` `#007AFF` outline, `2px` offset. |

**Accessibility & Reduced Motion:**
- Every link has a clear accessible name (`aria-label` when helpful for screen readers).
- All CSS transitions respect `@media (prefers-reduced-motion: reduce)` already configured in `src/app/globals.css`.
- No modal popups, loading screens, or scroll-triggered animations.

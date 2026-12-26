# DESIGN SYSTEM — Yazid Personal Digital Space

**Design Direction:** Native iOS Design Language + Selective Liquid Glass  
**Appearance:** Light-Only (Initial Release)  
**Primary Font:** `Inter` (via `next/font/google`)  
**Source of Truth:** `CONTEXT.md` & `DEVELOPMENT_GUIDELINES.md`

---

## 1. Color System

All colors are defined as semantic CSS custom properties in `src/app/globals.css` and mapped to Tailwind v4 `@theme inline` tokens.

### Surface & Background Tokens
| Semantic Token | CSS Variable | Tailwind Class | Hex / RGBA | Usage |
| :--- | :--- | :--- | :--- | :--- |
| System Background | `--bg-system` | `bg-background` | `#F2F2F7` | Page canvas, iOS grouped background |
| Primary Surface | `--surface-primary` | `bg-surface` | `#FFFFFF` | Grouped link lists, campaign cards, primary containers |
| Secondary Surface | `--surface-secondary` | `bg-surface-secondary` | `#F9F9FB` | Subtle hover state on white rows, secondary icon wells |

### Label & Text Tokens
| Semantic Token | CSS Variable | Tailwind Class | Hex / RGBA | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Primary Label | `--label-primary` | `text-foreground` | `#000000` | Hero name, primary link titles, section headings |
| Secondary Label | `--label-secondary` | `text-foreground-secondary` | `#1C1C1E` | Role text, tagline, emphasis body copy |
| Tertiary Label | `--label-tertiary` | `text-foreground-muted` | `#8E8E93` | Descriptions, metadata, chevrons, footer copyright |

### Separator & Border Tokens
| Semantic Token | CSS Variable | Tailwind Class | Hex / RGBA | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Hairline Separator | `--separator` | `border-separator` | `rgba(60, 60, 67, 0.12)` | Inset dividers between grouped rows, subtle card edges |
| Opaque Separator | `--separator-opaque` | `border-separator-opaque` | `#E5E5EA` | Fallback solid divider where transparency is not desired |

### Accent & Semantic Tokens
| Semantic Token | CSS Variable | Tailwind Class | Hex / RGBA | Usage |
| :--- | :--- | :--- | :--- | :--- |
| System Blue | `--system-blue` | `text-accent` / `bg-accent` | `#007AFF` | Primary CTA (WhatsApp), focus rings, interactive accents |
| System Blue Hover | `--system-blue-hover` | `bg-accent-hover` | `#0066D6` | Desktop hover state on primary blue CTA |
| System Blue Tint | `--system-blue-tint` | `bg-accent-tint` | `rgba(0, 122, 255, 0.12)` | Soft selection highlight, subtle active icon badge |
| Success | `--system-green` | `text-success` / `bg-success` | `#34C759` | Availability indicator dot |
| Success Tint | `--system-green-tint` | `bg-success-tint` | `rgba(52, 199, 89, 0.14)` | Availability pill background tint |
| Destructive (Reserved) | `--system-red` | `text-destructive` | `#FF3B30` | Warning/error states only when strictly necessary |
| Destructive Tint | `--system-red-tint` | `bg-destructive-tint` | `rgba(255, 59, 48, 0.12)` | Soft-tinted warning pill if needed |

### Glass Tokens
| Semantic Token | CSS Variable | Value | Usage |
| :--- | :--- | :--- | :--- |
| Glass Background | `--glass-bg` | `rgba(255, 255, 255, 0.60)` | Standard Liquid Glass surface over photography/gradients |
| Glass Elevated | `--glass-bg-elevated` | `rgba(255, 255, 255, 0.78)` | Floating top controls or status pills requiring higher legibility |
| Glass Border | `--glass-border` | `rgba(255, 255, 255, 0.75)` | Outer 1px translucent specular edge |
| Glass Subtle Border | `--glass-border-subtle` | `rgba(0, 0, 0, 0.06)` | Outer edge when placed over bright white areas |

---

## 2. Typography System

**Font Family:** `Inter` is the **only** primary font family (`--font-sans: var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif`).

| Role | Mobile Size | Desktop (`sm+`) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `40px` (`2.5rem`) | `44px` (`2.75rem`) | `700` (Bold) | `1.1` (`44px`) | `-0.025em` | Hero profile name (`Yazid`) |
| **Large Title** | `28px` (`1.75rem`) | `32px` (`2rem`) | `700` (Bold) | `1.15` | `-0.02em` | Reserved for major emphasis if needed |
| **Title** | `20px` (`1.25rem`) | `22px` (`1.375rem`) | `600` (Semibold) | `1.25` | `-0.015em` | Section headings (when shown) |
| **Headline** | `16px` (`1rem`) | `17px` (`1.0625rem`) | `600` (Semibold) | `1.3` | `-0.01em` | Primary link titles, primary CTA label |
| **Body** | `15px` (`0.9375rem`) | `15px` (`0.9375rem`) | `400` (Regular) | `1.45` | `-0.005em` | Role line, primary descriptive copy |
| **Subheadline** | `13px` (`0.8125rem`) | `14px` (`0.875rem`) | `400` (Regular) | `1.38` | `0em` | Link row descriptions, campaign summaries |
| **Footnote** | `12px` (`0.75rem`) | `12px` (`0.75rem`) | `500` (Medium) | `1.33` | `0.01em` | Availability status, uppercased section labels |
| **Caption** | `12px` (`0.75rem`) | `12px` (`0.75rem`) | `400` (Regular) | `1.33` | `0em` | Footer copyright, supporting metadata |

**Readability Rules:**
- Avoid weights below `400` on light translucent surfaces.
- Keep `subheadline` and `caption` text at `#8E8E93` only on solid `#FFFFFF` / `#F2F2F7` surfaces; over glass/images, use `#1C1C1E` or `#000000` for WCAG AA contrast.

---

## 3. Spacing System

Built on a predictable **4px base grid** (`4, 8, 12, 16, 20, 24, 32, 40, 48px`):

| Token / Context | Value | Tailwind Equivalent | Notes |
| :--- | :--- | :--- | :--- |
| **Page Container Max Width** | `440px` | `max-w-[440px]` | Centered single column on desktop; full width on `375px–430px` mobile |
| **Page Horizontal Margin** | `16px` (mobile) / `20px` (`402px+`) | `px-4 sm:px-5` | Consistent outer breathing room |
| **Section Spacing** | `24px`–`32px` | `space-y-6` / `mt-8` | Vertical rhythm between Hero, Links, Campaigns, and Footer |
| **Section Header Gap** | `8px`–`10px` | `mb-2.5` | Space between section label and grouped list |
| **Link Row Vertical Gap** | `0px` (grouped) / `10px` (primary CTA) | `divide-y` / `gap-2.5` | WhatsApp CTA separated cleanly; social links grouped in an iOS inset list |
| **Row Internal Padding** | `12px 16px` | `px-4 py-3` | Comfortable vertical & horizontal density |
| **Icon-to-Text Gap** | `12px` | `gap-3` | Consistent spacing between icon container and label stack |
| **Campaign Card Padding** | `12px 14px` | `p-3.5` | Compact iOS notification-style density |

---

## 4. Shape & Geometry

| Element | Dimension / Radius | Notes |
| :--- | :--- | :--- |
| **Grouped List / Card Container** | `16px` (`rounded-2xl`) | iOS inset grouped list radius |
| **Campaign Card** | `16px` (`rounded-2xl`) | Matches iOS notification banner geometry |
| **Primary CTA Row (WhatsApp)** | `16px` (`rounded-2xl`) or `9999px` (`rounded-full`) | `16px` for row consistency, or `9999px` pill for highest hierarchy |
| **Icon Container (in Link Row)** | `36px × 36px`, `10px` (`rounded-[10px]`) | Apple squircle-inspired app icon proportions |
| **Status / Top Control Pill** | `9999px` (`rounded-full`), height `32px–36px` | Compact floating pill |
| **Profile Avatar** | `88px × 88px` (mobile) / `96px × 96px` (`sm+`), `9999px` (`rounded-full`) | `3px` ring (`#FFFFFF` / translucent white) |
| **Availability Dot** | `8px × 8px`, `9999px` (`rounded-full`) | Paired with `2px` white ring when overlaid on avatar |
| **Minimum Touch Target** | `>= 44px` height (rows `>= 56px`) | Full-row clickable area (`min-h-[56px]` for link rows, `min-h-[44px]` for icon buttons) |
| **Border Thickness** | `1px` | Hairline separators and glass edges only |

---

## 5. Liquid Glass Materials

Liquid Glass is applied **selectively** only where layering over imagery or background transitions occurs (e.g., top minimal controls, status/availability pill overlapping the banner, or elevated floating surfaces). Do **not** wrap every list item in `backdrop-filter`.

### Material 1: `glass-surface` (Standard Translucent Layer)
- **Background:** `rgba(255, 255, 255, 0.60)` (`--glass-bg`)
- **Backdrop Filter:** `blur(20px) saturate(180%)`
- **Border:** `1px solid rgba(255, 255, 255, 0.75)` (`--glass-border`)
- **Inner Highlight:** `inset 0 1px 0 rgba(255, 255, 255, 0.85)` (`--glass-highlight`)
- **Shadow:** `0 8px 24px rgba(0, 0, 0, 0.06)` (`--glass-shadow`)

### Material 2: `glass-pill` (High-Legibility Floating Control / Status Pill)
- **Background:** `rgba(255, 255, 255, 0.78)` (`--glass-bg-elevated`)
- **Backdrop Filter:** `blur(20px) saturate(180%)`
- **Border:** `1px solid rgba(255, 255, 255, 0.85)`
- **Inner Highlight:** `inset 0 1px 0 rgba(255, 255, 255, 0.90)`
- **Shadow:** `0 4px 16px rgba(0, 0, 0, 0.08)`

**Layering & Performance Rules:**
1. Limit simultaneous `backdrop-filter` elements on screen (target `<= 3` visible glass layers at once).
2. Always include `-webkit-backdrop-filter` alongside `backdrop-filter` for Safari/iOS WebKit compatibility.
3. On solid `#F2F2F7` backgrounds, prefer solid `#FFFFFF` surfaces with `1px solid rgba(60, 60, 67, 0.12)` instead of glass, as glass without underlying imagery adds GPU cost with minimal visual benefit.

---

## 6. Iconography

- **Primary Library:** `lucide-react`
- **Stroke Weight:** `1.75` (`strokeWidth={1.75}`) across all UI icons for crispness at `16px–20px`.
- **Standard Sizes:**
  - `16px` (`w-4 h-4`): Inline indicators, external arrow, right-side chevron (`ChevronRight`), top control icons.
  - `18px`–`20px` (`w-[18px] h-[18px]` / `w-5 h-5`): Link row icons inside `36px × 36px` containers.
- **Brand Marks:** For social platforms not covered by Lucide or where official brand recognition matters (e.g., WhatsApp, TikTok, Instagram, GitHub), use clean single-color inline SVGs sourced from official brand guidelines or Simple Icons, sized consistently to `18px × 18px` (`w-[18px] h-[18px]`).

---

## 7. Motion Guidelines

All motion uses **native CSS transitions only**.

| State / Context | Duration | Easing | Behavior |
| :--- | :--- | :--- | :--- |
| **Interactive Row / Button Hover (Desktop)** | `180ms` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | Subtle surface shift (`#FFFFFF` → `#F9F9FB`, or `#007AFF` → `#0066D6`); chevron nudges `translateX(2px)` |
| **Active / Pressed State (Mobile & Desktop)** | `150ms` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | Subtle tactile compression `scale(0.985)` + slight opacity/background feedback |
| **Focus Visible (Keyboard)** | `150ms` | `ease-out` | `2px` solid `#007AFF` outline with `2px` offset (`focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2`) |
| **Small UI Transitions** | `250ms` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | E.g. copy-link confirmation state |
| **Reduced Motion (`prefers-reduced-motion: reduce`)** | `0.01ms` | — | Globally disables transitions and transforms via `globals.css` |

**Prohibited:** Parallax scrolling, continuous floating loops, bounce springs, blur transitions, or external animation libraries.

# PROJECT CONTEXT
## Yazid — Personal Digital Space

**Project Type:** Personal Link-in-Bio Website  
**Brand:** Yazid / Yazidcodes  
**Primary Identity:** Developer & Digital Creator  
**Design Direction:** iOS Design Language + Liquid Glass  
**Development Approach:** Mobile-First  
**Status:** Planning & Design Preparation

---

# 1. PROJECT OVERVIEW

Build a modern personal link-in-bio website that acts as the central digital identity of Yazid.

The website is designed to introduce the person behind the brand, provide access to social media platforms, share professional contact information, showcase external portfolio links, and display selected affiliate campaigns or collaborations.

This is NOT a conventional developer portfolio.

The website should function as a minimal personal digital hub where visitors can easily discover and access important links.

## Main Objectives

1. Introduce Yazid's personal identity.
2. Provide direct access to WhatsApp.
3. Connect visitors to social media accounts.
4. Direct visitors to GitHub and the personal portfolio website.
5. Display affiliate campaigns and collaboration links.
6. Deliver a premium and consistent mobile experience.

## Brand Positioning

Yazid represents a personal digital identity built around:

- Web development.
- Digital content creation.
- Technology exploration.
- AI-assisted development.
- Digital projects and experimentation.

Brand personality:

- Minimalist.
- Creative.
- Modern.
- Approachable.
- Technology-oriented.
- Professional without being overly corporate.

---

# 2. DESIGN DIRECTION

## Core Design Philosophy

Use Apple's iOS interface design language as the primary visual reference.

Combine:

- Native iOS visual principles.
- Liquid Glass material.
- Minimalist interface composition.
- Soft translucent surfaces.
- Clear typography hierarchy.
- Subtle interaction feedback.

The website must feel like a thoughtfully designed iOS-inspired digital experience.

Do not create a generic glassmorphism website.

Do not reproduce an entire iPhone operating system or simulate an iOS desktop.

Use iOS design principles naturally within a web interface.

## Visual Direction

**Appearance:** Light only for the initial release.

**Primary background:**
- #F2F2F7 — iOS-inspired system background.
- #FFFFFF — Primary surfaces.

**Primary text:**
- #000000 — Main labels.
- #1C1C1E — Secondary emphasis.

**Secondary text:**
- #8E8E93 — Secondary labels.

**Accent:**
- #007AFF — iOS-inspired system blue.

**Supporting colors:**
- #34C759 — Success and availability indicators.
- #FF3B30 — Destructive or warning states, only when necessary.

Use these as starting tokens, not rigid rules. Refine them through visual testing.

## Typography

Primary font: **Inter**.

Use Inter consistently across the entire interface.

Typography guidelines:

- Strong and readable profile name.
- Clear hierarchy between headings and descriptions.
- Native-feeling label sizes.
- Appropriate line heights.
- Avoid unnecessary font variations.
- Avoid oversized typography that reduces usability on mobile.

Use a restrained type scale.

Suggested starting scale:

- Hero name: 40–48px.
- Section heading: 20–24px.
- Link title: 16–17px.
- Description: 13–14px.
- Supporting metadata: 12px.

Adapt sizes based on viewport width.

## Iconography

Use Lucide React with consistent stroke weight and proportions.

Icon guidelines:

- Use simple, recognizable icons.
- Keep icon sizes consistent.
- Avoid mixing multiple icon libraries.
- Avoid decorative icons without a purpose.
- Prefer recognizable brand logos for social platforms when necessary, using appropriate official assets or Simple Icons.

## Liquid Glass Design Language

Use Liquid Glass selectively.

Characteristics:

- Semi-transparent surfaces.
- Background blur.
- Subtle white highlights.
- Thin translucent borders.
- Soft ambient shadows.
- Natural layering.

Suggested CSS material:

- background: rgba(255, 255, 255, 0.60)
- backdrop-filter: blur(20px)
- border: 1px solid rgba(255, 255, 255, 0.75)
- subtle ambient shadow.

Adjust transparency and blur according to the actual background.

Do not apply glass effects to every component.

Prioritize text readability and performance.

---

# 3. HERO & PROFILE DESIGN

The hero is the most important visual element.

## Background Banner

Create an immersive banner image at the top of the page.

Requirements:

- Full-width image.
- Portrait or landscape artwork depending on the selected asset.
- Appropriate background cropping.
- Smooth transition into the main background.
- Gradient overlay at the bottom.
- No abrupt image-to-background boundary.

Use a layered gradient to transition from the banner image to the main page background.

The banner should be replaceable without modifying component code.

## Profile Picture

- Circular profile image.
- Positioned near the transition between banner and main content.
- Subtle border or translucent ring.
- Optional small availability indicator.
- Responsive dimensions.

Do not generate or invent a personal portrait.

Use the actual supplied profile image.

## Personal Information

Display:

**Name:** Yazid

**Role:** Developer • Digital Creator • Tech Enthusiast

**Tagline:** Build. Create. Explore.

**Availability:** Configurable status.

Avoid adding unnecessary biographies.

The profile should feel personal, simple, and recognizable.

---

# 4. INFORMATION ARCHITECTURE

The website should be a single-page experience.

No unnecessary subpages.

## Section 01 — Hero / Profile

Contains:

- Background banner.
- Minimal top controls.
- Profile picture.
- Personal name.
- Role description.
- Short tagline.
- Availability indicator.

## Section 02 — Contact & Social Links

Display the following links as individual interactive rows.

### WhatsApp
Primary contact.

- Clear WhatsApp identity.
- Short description.
- Direct WhatsApp action.
- Highest visual priority.

### TikTok
Personal content platform.

- Account: @yaziddev.
- Description: Coding, technology, and digital creation.

### Instagram
Personal social media presence.

- Account URL to be configured.
- No invented username.

### GitHub
Development and open-source presence.

- Profile URL to be configured.
- Description: Code and projects.

### Personal Portfolio
External website.

- URL: https://yazidcodes.id
- Description: Personal website and professional work.

Each row should have:
- Icon or brand mark.
- Primary label.
- Supporting description.
- Right-side navigation indicator.
- Tap interaction.

Do not create unnecessary cards or nested layouts.

## Section 03 — Campaigns & Affiliate

A dedicated section for selected promotional links and collaborations.

Potential content:
- Affiliate campaigns.
- Sponsored promotions.
- Recommended tools.
- Collaboration links.

Requirements:

- Display only active or approved campaigns.
- Each campaign must have its own title, description, logo, and destination URL when available.
- Keep the layout compact.
- Make campaign content data-driven.
- Support multiple campaigns.
- Hide the entire section when no active campaigns exist.

Do not invent campaign information or assume previous promotional deals are still active.

## Section 04 — Footer

Minimal footer containing:

- Yazid / Yazidcodes.
- Copyright information.
- Optional small closing message.

Avoid unnecessary footer navigation.

---

# 5. USER EXPERIENCE

## Primary User Journey

1. Visitor opens the website from a social media bio.
2. Visitor immediately sees Yazid's profile identity.
3. Visitor discovers available contact and social links.
4. Visitor selects the desired destination.
5. Visitor can discover additional campaigns if interested.

The most important actions should be accessible without complicated navigation.

## Interaction Principles

- Entire link rows should be clickable.
- Provide visible hover feedback on desktop.
- Provide subtle pressed feedback on mobile.
- External links should behave appropriately.
- WhatsApp should open a direct conversation.
- Avoid unnecessary popup dialogs.
- Avoid forced loading screens.
- Avoid excessive scroll-triggered animations.

---

# 6. RESPONSIVE DESIGN

Mobile-first is mandatory.

Primary optimization target:

- 375px.
- 390px.
- 402px.
- 430px.

Also support:

- Tablets.
- Desktop screens.

## Mobile

- Single-column layout.
- Full-width content.
- Comfortable touch targets.
- Compact profile composition.
- Consistent vertical spacing.
- Minimal navigation.
- No horizontal overflow.

## Desktop

Do not simply stretch the mobile interface.

Keep the same visual language while constraining the content width.

The page should remain centered and compact, like a personal digital profile.

Avoid creating an unrelated desktop dashboard.

---

# 7. TECHNICAL STACK

## Required Technologies

- Next.js.
- TypeScript.
- Tailwind CSS.
- Inter font.
- Lucide React.
- CSS transitions.
- Next.js App Router.

## Architecture

Use reusable components, but avoid excessive component abstraction.

Suggested structure:

src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    profile/
      ProfileHero.tsx
    links/
      LinkList.tsx
      LinkItem.tsx
    campaigns/
      CampaignSection.tsx
      CampaignItem.tsx
    ui/
      GlassSurface.tsx
  config/
    site.ts
    links.ts
    campaigns.ts
  types/
    index.ts

Adjust this structure only when there is a clear reason.

## Content Configuration

Keep editable personal information in configuration files.

Examples:

- Profile details.
- Banner image.
- Profile image.
- WhatsApp number.
- Social URLs.
- Portfolio URL.
- Campaign details.

Avoid hardcoding personal links inside UI components.

## Performance

- Use optimized images.
- Prefer WebP or AVIF when suitable.
- Use Next.js Image where appropriate.
- Avoid unnecessary JavaScript.
- Avoid heavy animation libraries.
- Avoid excessive backdrop-filter layers.
- Avoid unnecessary client components.
- Prefer server components when possible.

## SEO

Include:

- Page title.
- Meta description.
- Open Graph metadata.
- Social sharing preview.
- Favicon.
- Appropriate semantic HTML.

## Accessibility

- Meaningful alt text.
- Accessible link labels.
- Keyboard navigation.
- Sufficient contrast.
- Visible focus states.
- Appropriate touch target sizes.

---

# 8. ANIMATION GUIDELINES

Animation must be minimal and purposeful.

Allowed:

- Opacity transitions.
- Small translate transitions.
- Subtle scale feedback.
- Smooth hover states.
- Gentle entrance animation when appropriate.

Suggested duration:

- Interaction: 150–200ms.
- Small transitions: 200–300ms.

Avoid:

- Complex parallax.
- Continuous floating animations.
- Excessive blur transitions.
- Large bouncing effects.
- Scroll hijacking.
- Decorative animation loops.

Respect prefers-reduced-motion.

Use CSS transitions as the default implementation.

---

# 9. ANTI-AI-SLOP RULES

These rules are mandatory.

1. Do not add components without a clear purpose.
2. Do not add random decorative elements.
3. Do not use excessive gradients.
4. Do not overuse glassmorphism.
5. Do not create repetitive cards.
6. Do not use unnecessary animations.
7. Do not add fake statistics or social proof.
8. Do not invent personal information.
9. Do not add unnecessary sections.
10. Do not change the approved design direction without permission.

The interface must look intentional, balanced, and professionally art-directed.

Less is more.

---

# 10. PROJECT SUCCESS CRITERIA

The project is considered successful when:

- The mobile interface feels polished and natural.
- The visual language is consistently iOS-inspired.
- Liquid Glass is implemented with restraint.
- The banner-to-background transition looks seamless.
- All links work correctly.
- Campaign content is configurable.
- The page is responsive.
- Typography and spacing are consistent.
- Performance is optimized.
- No unnecessary components or effects are present.

**Final principle: Build a minimal, elegant, functional personal digital space — not another AI-generated portfolio template.**
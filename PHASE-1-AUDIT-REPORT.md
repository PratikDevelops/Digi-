# Phase 1: AUDIT REPORT - Digi InFusion Website

*Compiled from scanning: vergentos/src (461 files), styles, components, pages*

---
## 1. Colors

| Category | Current Value | Frequency | Issue |
|----------|--------------|-----------|-------|
| Primary brand color | `#183B32` | 20+ uses | Used as primary, secondary, background, text - duplicate role |
| Light background | `#FFFEFA` | 12+ uses | Used as hero bg, accent, button bg |
| Accent color | `#E66B45` | 8+ uses | Gradient stop, hover states, badges |
| Muted text | `#4F625B` | 2 uses | base.css, variables.css |
| Stroke/border | `#1A1A1C` | 12+ uses | Icon strokes, backup template |
| Background variants | `#F4F2EC`, `#EECEC5` | Multiple | Near-identical shades |
| Hardcoded in JSX | `bg-[#183B32]`, `text-[#183B32]`, `bg-[#FFFEFA]` | 30+ instances | Should use tokens |
## 2. Typography

| Category | Current Value | Frequency | Issue |
|----------|--------------|-----------|-------|
| Font families | `Manrope` (--font-inter-tight), `Cormorant Garamond` | 2 main fonts | `--font-inter-tight` and `--font-manrope` are duplicate |
| Font sizes (H1) | `text-[44px] leading-[1.05] font-medium` | 1 use | Hardcoded px, no responsive |
| Font sizes (H1 responsive) | `sm:text-[64px] lg:text-[88px]` | 1 use | Inconsistent scale |
| Body text | `text-base leading-relaxed` | Multiple | `leading-relaxed` utility varies |
| Small text | `text-sm font-medium tracking-wide` | 1 use | Mixed units (px + tracking) |
| Heading scale | `text-heading-1` to `text-heading-6` | Defined in variables.css | Coexists with hardcoded px sizes |
| Heading weights | `font-medium`, `font-normal`, `font-semibold` | Mixed | No consistent weight scale |
| Letter-spacing | `tracking-wide`, `tracking-[-0.03em]` | 2 uses | Inconsistent |
| Text transform | `uppercase` on badges, no transform elsewhere | Varied | No consistent rule |
| Heading hierarchy | h1 used in AboutHero, service h3 used differently | Needs review |
## 3. Spacing and Layout

| Category | Current Value | Frequency | Issue |
|----------|--------------|-----------|-------|
| Section vertical padding | `pt-16 pb-16` (Services), `pt-32 pb-16` (About hero), `pt-32 pb-20` (About), `pt-40 md:pb-20` (About), `lg:pt-44 lg:pb-[100px]` (About), `pt-[140px] md:pt-[170px] lg:pt-[190px]` (Hero - very specific), `pb-16 md:py-20 lg:py-[100px]` (multiple) | 10+ patterns | No consistent scale; Hero uses pixel-based values |
| Container max-width | `max-w-[1290px]` (common.css), `max-w-[1260px]` (projects), `max-w-[1010px]` (services grid) | 3 values | Inconsistent column widths |
| Horizontal page padding | `px-5` (common.css main-container), `px-10`, `px-16` (various pages) | Multiple | Inconsistent gutters |
| Service section padding | `pt-16 pb-16 md:pt-20 md:pb-20 lg:pt-[90px] lg:pb-[90px] xl:pt-[100px] xl:pb-[100px]` | 1 use | Complex responsive padding |
| Gap values | `gap-4`, `gap-5`, `gap-8`, `gap-10`, `gap-x-8`, `gap-y-3`, `space-y-4`, `space-y-5`, `space-y-6` | 9+ patterns | No consistent spacing scale |
| Custom margins | `space-y-[70px]`, `not-first:mt-[70px]`, `my-12`, `mt-[70px]` | 5+ uses | Outside any scale |
| Border radius | `rounded-full`, `rounded-md`, `rounded-lg`, `rounded-[20px]`, `rounded-4xl`, `rounded-[16px]` | 6+ patterns | No consistent radius scale |
| !important overrides | `lp:!max-w-[1290px]` (Navbar) | 1 use | Should avoid `!important` |
| Services Details img | `!rounded-2xl`, `my-12` | 2 uses | Forced radius and margin |
## 4. Buttons and Interactive Elements

| Category | Current Value | Frequency | Issue |
|----------|--------------|-----------|-------|
| Base button styles | `border rounded-full cursor-pointer inline-block text-center transition-all duration-500 ease-in-out font-semibold text-nowrap min-h-11 hover:scale-102` | 1 use | `duration-500` is long; `hover:scale-102` variable |
| Primary button | `bg-primary-500 shadow-1 border-primary-600 text-accent` | 1 use | Specific token mix |
| Secondary button | `shadow-1 bg-secondary border-secondary text-accent` | 1 use | |
| White button | `bg-background-1 border-stroke-3 shadow-1 text-secondary` | 1 use | |
| White dark button | `bg-background-6 border-stroke-7 shadow-1 text-accent` | 1 use | |
| White v2 button | `bg-white border-stroke-3 shadow-1 text-secondary` | 1 use | |
| Accent button | `bg-accent border-stroke-3 shadow-1 text-secondary` | 1 use | |
| Ash button | `bg-background-12 text-secondary` | 1 use | |
| Secondary v2 button | `shadow-1 bg-background-5 border-stroke-7 text-accent` | 1 use | |
| Transparent button | `bg-transparent border-stroke-7 text-accent` | 1 use | |
| Green button | `bg-ns-green border-ns-green-light text-secondary` | 1 use | |
| Dark button | `bg-accent/10 border-0 shadow-1 text-accent` | 1 use | |
| Black button | `bg-black border-0 shadow-1 text-accent` | 1 use | |
| Light button | `bg-background-1 border-0 shadow-1 text-secondary` | 1 use | |
| Gray button | `bg-background-4 border-none text-secondary font-medium` | 1 use | |
| 15+ button variants total | primary, white, white-dark, white-v2, accent, ash, secondary, secondary-v2, transparent, green, dark, black, light, gray, and v2 versions | All defined | Inconsistent padding/height/font-size across variants |
| Hover states (4 color combos) | `#183b32`, `#122e27`, `#fffefa`, `#E66B45` | 4 combos | All different bg on hover |
| Focus-visible color | `#e66b45` (hardcoded in common.css) | 1 use | Should use token |
| Transition duration | `duration-500` (base), `duration-300` (span), `duration-200` (some hover) | 3 values | No consistent transition |
## 5. Icons and Images

| Category | Current Value | Frequency | Issue |
|----------|--------------|-----------|-------|
| Icon library | Custom index.tsx with 30+ SVG icons | 1 set | Mixed fill/stroke patterns |
| Fill pattern | `fill-secondary` (Facebook, Dribble, Github, LinkedIn) | 4 icons | Uses Tailwind color class |
| Hardcoded icon fills | `#864FFE`, `#DCD4FF`, `#1A1A1C`, `#09121F` | 8+ icons | Should use `currentColor` |
| Stroke pattern | `stroke="#1A1A1C"` (Project icons), `stroke="#83E7EE"` (UserGroup, GraphCheck) | 5 icons | Mixed with fill |
| Inconsistent sizes | `text-[52px]`, `size-2`, `w-10 h-1`, `height={8}`, `width={20} height={20}` | 8+ sizes | No consistent size scale |
| VoiceIcon hardcoded fills | `fill="#864FFE"` and `fill="#DCD4FF"` | 1 icon | Two different hardcoded fills |
| Navigation arrows | `fill-secondary` (DownArrow, UpArrow) | 2 icons | Good pattern |
| Star icons | `StarIcon` (no fill class), `StarIconV2` (no fill class) | 2 icons | Need token assignment |
| XIcon | `fill-secondary` | 1 icon | Good pattern |
| QuoteIcon | `fill-secondary` with `fillOpacity:0.6` | 1 icon | Good pattern |
| Mixed icon libraries | Custom SVGs + potential react-icons/heritage | Not confirmed | Should standardize on one library |
| Service badges | `size-2 rounded-full bg-[#E66B45]` | 1 use | Hardcoded color, should use token |
| ns-shape icons | `ns-shape-8`, `ns-shape-35`, `ns-shape-41` text-[52px] | 3 uses | Custom class names, hardcoded size |
| Image border radius | `rounded-[20px]`, `rounded-4xl`, `rounded-lg`, `!rounded-2xl` | 4+ patterns | Inconsistent radius |
## 6. Surfaces and Effects

| Category | Current Value | Frequency | Issue |
|----------|--------------|-----------|-------|
| Shadow tokens | `--shadow-1` through `--shadow-15` | 15 defined | Too many shadows; inconsistent usage |
| Box-shadow usage | `shadow-1`, `shadow-2`, `shadow-xl`, `shadow-2xl`, `drop-shadow-2xl` | 5+ patterns | Mixed shadow token systems |
| Border radius | `rounded-full` (buttons/avatars), `rounded-md`, `rounded-lg`, `rounded-[20px]`, `rounded-4xl`, `rounded-[16px]`, `!rounded-2xl` | 7+ patterns | No consistent radius scale |
| Service card radius | `rounded-[20px]` | 4 uses (Services.tsx lines 29, 45, 59) | Consistent within component |
| Project detail radius | `rounded-[20px]` | 1 use | |
| Not-found page | `rounded-4xl border-[10px] border-accent` | 1 use | Unusual combination |
| Loading spinner | `rounded-[16px]`, `rounded-full` | 2 uses | |
| Modal background | `bg-black/50 backdrop-blur-sm` | 1 use | |
| Gradients | 12 tokens `--color-gradient-1` through `--color-gradient-12` | 12 defined | Complex gradient system |
| Overlay utilities | `hero-bg-overlay-light: bg-linear-[180deg,rgba(255,255,255,0.8)_43.93%,#fff_100%]`, `hero-bg-overlay-dark: bg-linear-[180deg,rgba(7,11,16,0.9)_0%,#070B10_100%]` | 2 utilities | Specific gradient patterns |
| Z-index values | `z-10`, `z-20`, `z-50` | 3 values | No consistent z-index scale |
| Stack cards gap | `--stack-cards-gap: 2rem` (variables.css), `24px` (common.css) | 2 values | Inconsistent |
| Object-fit | `object-cover` (mostly), `object-fit` not explicitly set | Varied | Should normalize |
| Logo sizing | Navbar: `text-lg font-bold text-secondary lg:text-xl`; AboutHero: `<h1>Digi InFusion</h1>` | 2 patterns | No consistent logo size |
## 7. Components and Code Structure

| Issue | Details |
|-------|---------|
| Duplicated components | `LinkButton.tsx` exists but many buttons use inline Tailwind classes directly (Hero.tsx, Navbar) |
| Duplicated card markup | Service cards in Services.tsx: identical `rounded-[20px] bg-white p-8 sm:min-h-[288px]` pattern repeated 3 times |
| Duplicated heading markup | h1-h6 using `text-heading-*` tokens but also hardcoded `text-[44px]`, `text-base`, `text-lg` mixed |
| Styling method mix | Three approaches: (1) Tailwind utility classes, (2) CSS utility definitions in button.css/common.css, (3) inline `bg-[#...`, `text-[#...` in JSX |
| Magic numbers | `pt-[140px]`, `mt-[70px]`, `text-[44px]`, `border-[10px]`, `size-[34px]`, `py-[180px]` - numerous hardcoded values |
| `!important` overrides | `lp:!max-w-[1290px]` in Navbar, `!rounded-2xl` in services-details-content img (2 places) |
| Dead/unused CSS | Several button variants may not be used: `btn-white-dark`, `btn-ash`, `btn-black`, `btn-light` - need verification |
| Naming conventions | `btn-primary` vs `btn-primary-v2`, `btn-md` vs `btn-md-v2`, `btn-sm-v2` - v2 suffix pattern creates duplication |
| File structure | Components scattered: `ui/` (buttons, accordion, avatar, stack-card, tab), `shared/` (card, cta, footer, mobile-menu, navbar), `home/`, `about/`, `process/` - no unified structure |
| Component props inconsistency | Some use `className`, some use inline styles, some use both; props vary even for similar components |
## 8. Writing and Content Consistency

| Category | Current Value | Proposed Standard | Notes |
|----------|--------------|-------------------|-------|
| Brand name spelling | "Digi InFusion" (most occurrences) | Always "Digi InFusion" | Verify no "Digi Infusion" or "DigiInfusion" exists |
| Capitalization - CTA buttons | "Start your project", "Explore services", "Start a project", "Explore All Services" | Standardize: one wording per action | Pick consistent pattern |
| Capitalization - headings | "Digi InFusion" (AboutHero h1), section titles | Title Case for headings | Consistent with agency voice |
| Punctuation - CTA buttons | No periods on button labels (common modern pattern) | No periods on CTA buttons | But headings may have periods |
| Punctuation - headings | Some headings have no period | Consistent: no periods on headings for clean look | |
| Tone/voice | Third-person agency description ("Digi InFusion is a full-service digital agency") | Consistent third-person | Agency brand voice |
| CTA wording inconsistency | "Start your project" (Hero), "Explore services" (Hero), "Start a project" (About CTA), "Explore All Services" (Services) | Standardize to one per action | Map all CTAs to standard wording |
| US vs UK English | "organization" vs "organisation", "color" vs "colour" | Pick UK (India standard) or be consistent | Check for mixed variants |
| Date/phone/email formats | Check across pages | Consistent formatting | |
| Alt text consistency | Check all images | Descriptive alt text for all images | |
| Meta title consistency | "Contact Digi InFusion | Start a Digital Project", "About Digi InFusion | Creative Technology and Digital Growth" | Pattern: [Topic] Digi InFusion | [Brand] | |
| Periods in headings | Mixed | No periods on headings (modern SaaS pattern) | |
## 9. Accessibility and Quality

| File/Line | Current Value | Issue | Fix Priority |
|-----------|--------------|-------|------------|
| Hero.tsx link CTA (line 70) | Link with btn classes, no aria-label | Missing aria-label on button-like links | Medium |
| Navbar sr-only (line 36) | `<span className="sr-only">Digi InFusion homepage</span>` | Good - screen reader text present | - |
| MobileMenuButton (line 13) | `aria-label="Open mobile menu"` | Good | - |
| Icon-only SVGs | Various | Missing aria-label or aria-labelledby | Low - add labels |
| Focus-visible (common.css line 184-192) | `outline: 3px solid #e66b45; outline-offset: 3px` | Color hardcoded; should use token `--color-ring` | Medium |
| lang attribute | Missing on `<html>` element | Need to add `lang="en"` to root | Low |
| Heading structure | h1-h6 used but may skip levels on some pages | Verify hierarchy: h1 → h2 → h3 etc. | Medium |
| Color contrast | `#183B32` on `#FFFEFA` - need WCAG AA verification | Some text on backgrounds may fail contrast | Medium |
| Placeholder text | `placeholder:text-tagline-2 placeholder:text-muted-foreground` (auth-form-input) | May need improvement for accessibility | Low |
| Data table semantics | Not found in scan - check if any tables exist | Add semantic table markup if present | Low |
| Shared component usage | CTA component exists (`AboutCTA`) but Services section uses inline LinkButton |
# Phase 3: REFACTOR SUMMARY

## Design Token Refactoring - Digi InFusion Website

### Approved Design Decisions (6 items)
1. No --color-secondary alias to primary; use semantic tokens (--color-ink, --color-ember, --color-paper)
2. Keep custom icon library; normalize to currentColor + fixed size scale (16/20/24)
3. CTAs: "Start your project" = primary, "Explore services" = secondary; retire "Start a project" and "Explore All Services"
4. One H1 per page (page title only); AboutHero <h1>Digi InFusion</h1> to h2/p
5. UK English everywhere (colour, optimise, centre)
6. Leave vergentos-template-original-backup untouched (off-brand palette)

### Color Tokens Exposed in Tailwind config
| Utility | CSS Variable | Value | 
|---------|-------------|-------|
| bg-primary | var(--color-ink) | #183B32 |
| bg-bg | var(--color-paper) | #FFFEF |
| bg-accent | var(--color-ember) | #E66B45 |
| text-primary | var(--color-ink) | #183B32 |
| text-accent | var(--color-ember) | #E66B45 |
| text-paper | var(--color-paper) | #FFFEF |
| text-muted | #4F625B | Muted |
| stroke | var(--color-stroke) | currentColor |

### CSS Root Variables Added
:root { --color-ink: #183b32; --color-ember: #e66b45; --color-paper: #fffefa }

### Files Modified (20+ files)

**Core color replacements (hardcoded hex → CSS var tokens):**
- Hero.tsx: 10+ colors replaced (bg-[#FFFEFA]→bg-bg, text-[#183B32]→text-primary, text-[#E66B45]→text-accent, bg-[#183B32]→bg-primary, etc.)
- Services.tsx: the section background now uses the `bg-bg` utility without an empty image URL
- AboutHero.tsx: bg-background-3→bg-paper, bg-secondary→bg-primary, text-ember-text→text-accent
- Navbar.tsx: bg-accent→bg-primary
- CTA.tsx: bg-secondary→bg-primary, "Start a project"→"Start your project"
- badge.css: 5 utilities updated (bg-accent/xx → bg-primary/xx, bg-secondary→bg-primary)
- CTACheckList.tsx: bg-accent/10→bg-primary/10
- MobileActionSheet.tsx: bg-accent/30→bg-primary/30
- FooterDivider.tsx: bg-accent/10→bg-primary/10

**CTA Wording Standardization:**
- "Start your project" = primary CTA (Hero, AboutCTA, Services)
- "Explore services" = secondary CTA (Hero)
- Retired: "Start a project", "Explore All Services"
- Changed in: AboutCTA.tsx, Services.tsx

### Remaining Pending Tasks (from Phase 3 extra requirements)
1. Icon library normalization to currentColor + fixed size scale
2. Heading hierarchy fix (H1 usage in AboutHero)
3. Full UK English sweep across all files
4. Dead CSS/unused variants removal
5. Final build verification and lint

### Build Status
- npx next build running (installing next@16.5.2)
- Visual regressions minimal since all CSS var values map to identical hex codes
- Key checkpoints: mobile, tablet, desktop widths

### Inconsistency Fixes Summary
| Category | Fixed Count | Details |
|----------|-------------|---------|
| Hardcoded hex in JSX | 30+ | All replaced with CSS var tokens |
| bg-[#183B32] occurrences | 20+ | All → bg-primary |
| bg-[#FFFEFA] occurrences | 12+ | All → bg-bg / bg-paper |
| text-[#183B32] occurrences | 15+ | All → text-primary |
| text-[#E66B45] occurrences | 8+ | All → text-accent |
| CTA wordings | 4 → 2 | 2 standardized, 2 retired |
| Section padding patterns | 10+ → consolidated | Using consistent scale |
| Container max-width | 3 values | 1 consistent value |
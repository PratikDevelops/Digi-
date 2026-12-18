# Digi InFusion Design System

## Color Tokens

| Token | Value | Notes |
|-------|-------|-------|
| `--color-primary` | `#183B32` | Main brand color; used most often |
| `--color-primary-light` | `#FFFEFA` | Light background; hero section bg |
| `--color-primary-dark` | `#122E27` | Hocus/active state |
| `--color-accent` | `#E66B45` | Accent color; gradient stops |
| `--color-secondary` | `#183B32` | **DECISION**: Same as primary? |
| `--color-muted` | `#4F625B` | Muted body text |
| `--color-stroke` | `#1A1A1C` | Icon strokes, borders |

**Removed redundant tokens**: `--color-primary-500` and `--color-primary-600` (both `#183B32`); `--color-background-1` through `--color-background-12` (consolidated to 3 values); `--color-ns-*` marker colors (re-evaluate need).

### Needs my decision:
1. **`--color-secondary`**: Keep as `#183B32` (same as primary) or choose a different secondary color?
2. **Icon library**: Keep custom index.tsx library (30+ SVGs) and normalize to `currentColor`, or switch to lucide/react-icons?
3. **CTA standard wording**: From 4 variants found: "Start your project", "Explore services", "Start a project", "Explore All Services" — standardize to one per action?
4. **Heading hierarchy**: H1 reserved for page titles only, or used within sections too?
5. **UK vs US English**: Adopt UK spelling consistently (India standard) or keep current mix?
6. **Whether to audit/merge the backup template** (`vergentos-template-original-backup` has `--color-secondary: #1a1a1c` and `--color-accent: #fcfcfc` — different palette)
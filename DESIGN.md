# Design System

## Product Positioning

A portfolio landing page for Marco Gomes (freelance software developer) targeting Spanish-speaking small businesses and freelancers who need a professional web presence but don't have developer resources.

## Mode: Persuade (Experience)

Single-page portfolio that showcases work and converts visitors to WhatsApp conversations. The experience leads from first viewport through the artifacts.

## Visual World: Professional Minimalist

Clean, confident, and technically credible. Uses a restrained palette that lets the work speak.

### Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--ink` | `#1a2128` | Primary body text, nav links |
| `--text` | `#2b2b2b` | Secondary text |
| `--muted` | `#6d7a85` | Placeholder text, muted UI |
| `--accent` | `#0e76bc` | Primary action button, links |
| `--accent-deep` | `#0b66a4` | Hover states, CTA gradient end |
| `--line` | `#dcdbdb` | Card borders |
| `--pill-bg` | `#eaf4fb` | Tag backgrounds |
| `--pill-fg` | `#0b66a4` | Tag text |
| `--card-bg` | `#f4f7f9` | Service card background |
| `--card-line` | `#e3e9ee` | Service card border |
| `--whatsapp` | `#25d366` | WhatsApp button |
| `--whatsapp-deep` | `#1eb857` | WhatsApp hover |
| `--whatsapp-ink` | `#128c4a` | WhatsApp outline text |

### Typography

- **Display:** Source Sans 3, 30px/1.2, 600 weight (headline)
- **Body:** Source Sans 3, 14px/1.8, 400 weight
- **Label:** Source Sans 3, 13.5px/1.4, 600 weight (section titles, nav)

### Spacing Scale

- Page padding: 48px (desktop), 18px (mobile)
- Section gap: 48px (desktop), 40px (mobile)
- Element gap: 10-16px
- Button padding: 22px horizontal, 44px height

### Components

**Hero Section**
- Centered, full-width
- Headline: 30px, balanced text wrap
- Subheadline: 15.5px, muted color
- Single CTA: Primary button only (WhatsApp contact)

**Project Cards**
- Horizontal carousel (desktop)
- 258px fixed width with 16px gap
- White background, 12px border radius
- Gradient header bar with project initials
- Tag chips below description
- Hover lift with subtle shadow

**Service Cards**
- 2-column grid (desktop), single column (mobile)
- 16px padding, 12px radius
- Accent icon at top
- 15px title, 13px description

**CTA Section**
- Left-aligned in desktop view
- Dark gradient background (accent → accent-deep → ink)
- White text throughout
- WhatsApp button as primary CTA

**Navigation**
- Sticky, transparent until scrolled
- Blur effect on scroll (Safari)
- 26px logo, name in nav
- 3 links: Proyectos, Servicios, Contacto

**Footer**
- Dark background (ink)
- Brand and nav links left-aligned
- Copyright centered

## States & Interactions

- Button hover: background darken/solid → light/outline transition
- Link hover: accent color
- Card hover: translateY(-2px), subtle shadow
- Carousel nav: border and icon color accent, tooltip accessible

## Responsive Behavior

- Breakpoint: 729px
- Page container: min(800px, calc(100% - 48px))
- Nav logo collapses to icon-only on mobile
- Service grid: 2 cols → 1 col
- Project cards: 258px → 78% of container
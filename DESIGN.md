# Design System

## Product Positioning

A portfolio landing page for Marco Gomes (freelance software developer) targeting Spanish-speaking small businesses and freelancers who need a professional web presence but don't have developer resources.

## Mode: Persuade (Experience)

Single-page portfolio that showcases work and converts visitors to WhatsApp conversations. The experience leads from first viewport through the artifacts.

## Visual World: Professional Minimalist

Clean, confident, and technically credible. Uses a restrained palette that lets the work speak.

### Palette

| Token             | Value     | Usage                          |
| ----------------- | --------- | ------------------------------ |
| `--ink`           | `#1a2128` | Primary body text, nav links   |
| `--text`          | `#2b2b2b` | Secondary text                 |
| `--muted`         | `#5a646e` | Placeholder text, muted UI     |
| `--accent`        | `#0e76bc` | Primary action button, links   |
| `--accent-deep`   | `#0b66a4` | Hover states, CTA gradient end |
| `--line`          | `#dcdbdb` | Card borders                   |
| `--pill-bg`       | `#eaf4fb` | Tag backgrounds                |
| `--pill-fg`       | `#0b66a4` | Tag text                       |
| `--card-bg`       | `#f4f7f9` | Service card background        |
| `--card-line`     | `#e3e9ee` | Service card border            |
| `--whatsapp`      | `#25d366` | WhatsApp button                |
| `--whatsapp-deep` | `#1eb857` | WhatsApp hover                 |
| `--whatsapp-ink`  | `#128c4a` | WhatsApp outline text          |

### Typography

- **Display:** Source Sans 3, 32px/1.18, 600 weight (headline)
- **Body:** Source Sans 3, 14px/1.8, 400 weight
- **Label:** Source Sans 3, 13.5px/1.4, 600 weight (section titles, nav)
- **Selection:** accent background, white text

### Spacing Scale

- Page padding: 48px (desktop), 18px (mobile)
- Section gap: 52px (desktop), 44px (mobile)
- Element gap: 10-16px
- Button padding: 24px horizontal, 44px height
- Content max-width: 600px (desktop), 330px (mobile)

### Components

**Hero Section**

- Centered, full-width
- Headline: 32px, balanced text wrap
- Subheadline: 15.5px, muted color
- Dual CTAs: Primary (WhatsApp) + secondary (View Projects)
- SVG chevron icons on buttons

**Project Cards**

- Horizontal carousel (desktop), vertical stack (mobile)
- 258px fixed width with 16px gap (desktop), 78% container (mobile)
- White background, 12px border radius
- Gradient header bar with project initials
- Client name, project title, description, tag chips
- Hover lift with deeper shadow

**Service Cards**

- 2-column grid (desktop), single column (mobile)
- 18px padding, 12px radius
- Accent icon at top
- 15px title, 13px description
- Hover lift with translateY(-4px)

**CTA Section**

- Left-aligned in desktop view, full-width (mobile)
- Dark gradient background (accent → accent-deep → ink)
- White text throughout with proper contrast
- WhatsApp button as primary CTA

**Navigation**

- Sticky, transparent until scrolled
- Blur effect on scroll (Safari native)
- 26px logo, name in nav (hidden on mobile)
- 3 links: Proyectos, Servicios, Contacto
- Focus-visible outline for accessibility

**Footer**

- Dark background (ink)
- Brand and nav links left-aligned, flex-wrap on mobile
- Footer links with white text, hover/focus state
- Copyright centered at bottom

## States & Interactions

- Button hover: darken + translateY(-1px) lift
- Button focus: accent outline ring
- Link hover: accent color
- Card hover: translateY(-4px), deeper shadow
- Carousel nav: scale(1.05) + border/accent color
- Skip link: translateY entry from off-screen top
- Smooth scroll-behavior for anchor navigation

## Responsive Behavior

- Breakpoint: 729px
- Page container: min(800px, calc(100% - 48px))
- Nav logo collapses to icon-only on mobile
- Service grid: 2 cols → 1 col
- Project cards: 258px → 78% of container
- Hero buttons: flex-wrap on mobile

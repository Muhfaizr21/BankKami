# Bankami — DESIGN Specification

**Versi:** 1.0 (pilot)
**Audience:** Warga peternak/peduli lingkungan, pengurus bank sampah, koordinator RT/RW
**Vibe:** Warm, trusted, action-oriented — neutral canvas dengan single accent color

## 1. Visual Language

### Color Tokens
| Token | Value | Role |
|-------|-------|------|
| `--color-cream-paper` | `#f5f1e4` | Page canvas — warm off-white |
| `--color-ink-black` | `#2c2e2a` | Primary text, borders, nav |
| `--color-pure-white` | `#ffffff` | Elevated surfaces, nav background |
| `--color-fresh-grass` | `#8ed462` | **Single structural accent** — nav strokes, borders, toggle fills |
| `--color-sandstone` | `#e0dbce` | Secondary surface |
| `--color-stone-gray` | `#80827f` | Muted text, secondary links |

**Anti-Purple Rule:** No default AI gradients, no purple glows. Single accent (`#8ed462`) locked whole page.

### Typography — Inter Single-Family
- **Font Family:** `Inter`, `ui-sans-serif`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `Roboto`, `sans-serif`
- **Weights:** 400 (regular), 500 (medium)
- **Scale (px)** | **Line** | **Token**
  - 15px | 1.5 | `--text-body-sm`
  - 18px | 1.5 | `--text-body-lg`
  - 20px | 1.25 | `--text-subheading`
  - 30px | 1.2 | `--text-heading-sm`
  - 53px | 1.15 | `--text-heading` (tracking: -2.12px)
  - 81px | 1.2 | `--text-heading-lg` (tracking: -4.86px)
  - 140px | 0.95 | `--text-display` (tracking: -8.4px)
  - 144px | 0.95 | `--text-display-lg` (tracking: -8.64px)

**No default Inter override** — this is the system type scale.

### Spacing & Layout
- **Base unit:** 4px
- **Page max-width:** 1200px
- **Section gap:** 80px
- **Card padding:** 21px
- **Element gap:** 20px

**Layout Rhythm:**
- Hero: full-bleed headline + subhead + CTA button
- Feature cards: max 3 columns desktop, 1 column mobile
- Single CTA per section
- Navigation: floating pill bar (optional, secondary)

### Border Radius
- **Nav/buttons:** 50px
- **Cards:** 50px
- **Small elements:** 10px

### Surfaces Stack
| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | Cream Paper | `#f5f1e4` | Page canvas |
| 1 | Pure White | `#ffffff` | Cards, modals, elevated areas |
| 2 | Sandstone | `#e0dbce` | Secondary surfaces (no shadows) |

**No box-shadows** — elevation via surface color contrast only.

## 2. Components

### Hero Block
- Cream background (`#f5f1e4`)
- Headline: 140px Inter weight 500, `#2c2e2a`, letter-spacing -8.4px, line-height 0.95
- Subheadline: 20px Inter weight 400, `#2c2e2a`, centered
- CTA button: 50px radius pill, fresh-grass fill, white text 15px Inter 500, small circle icon accent at right
- No card wrapper — text sits directly on cream canvas

### Feature Card
- White surface (`#ffffff`), 50px radius, 21px padding
- Heading: 30px Inter weight 500, `#2c2e2a`
- Body: 18px Inter weight 400, `#2c2e2a`
- No shadow, no border
- Card sits on cream canvas (`#f5f1e4`)

### CTA Button (Primary)
- Pill shape, 50px radius
- Fresh-grass (`#8ed462`) fill OR pure white with fresh-grass text
- 15px Inter 500 text, white (`#ffffff`)
- 20px horizontal padding, 11px vertical padding
- Small circle icon (`#ffffff`) at right edge as action affordance
- Hover: background fresh-grass opacity 10%, text remains white

### Footer Accent
- Full-width fresh-grass (`#8ed462`) section at page bottom
- 50px+ padding, warm closing visual
- Contrasts with cream canvas above

## 3. Do's and Don'ts

### Do
- Use `#f5f1e4` cream as page canvas — never `#ffffff` as primary background
- Set border-radius 50px for all cards, buttons, nav containers
- Headline at 140px Inter weight 500, `#2c2e2a`, letter-spacing -8.4px, line-height 0.95
- Use `#8ed462` green as **only** brand-structural accent in UI chrome
- Use `#2c2e2a` for all primary text, borders, icons
- Embed small chromatic circle icon inside CTA buttons
- Float navigation as white pill bar with 50px radius

### Don't
- Don't introduce second typeface for display — Inter at extreme sizes is defining choice
- Don't use accent colors (green, coral, blue) as functional states for success/error
- Don't use sharp corners (0–4px radius) on cards or buttons
- Don't place white cards directly on white backgrounds — separate with cream canvas contrast
- Don't use shadows or gradients for elevation
- Don't use more than one chromatic accent per UI component
- Don't reduce display type below 53px for primary page headings

## 4. Quick Start — CSS Custom Properties

```css
:root {
  /* Colors */
  --color-cream-paper: #f5f1e4;
  --color-ink-black: #2c2e2a;
  --color-pure-white: #ffffff;
  --color-fresh-grass: #8ed462;
  --color-sandstone: #e0dbce;
  --color-stone-gray: #80827f;

  /* Typography — Font Families */
  --font-inter: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  /* Typography — Scale */
  --text-body-sm: 15px;
  --leading-body-sm: 1.5;
  --text-body-lg: 18px;
  --leading-body-lg: 1.5;
  --text-subheading: 20px;
  --leading-subheading: 1.25;
  --text-heading-sm: 30px;
  --leading-heading-sm: 1.2;
  --text-heading: 53px;
  --leading-heading: 1.15;
  --tracking-heading: -2.12px;
  --text-heading-lg: 81px;
  --leading-heading-lg: 1.2;
  --tracking-heading-lg: -4.86px;
  --text-display: 140px;
  --leading-display: 0.95;
  --tracking-display: -8.4px;
  --text-display-lg: 144px;
  --leading-display-lg: 0.95;
  --tracking-display-lg: -8.64px;

  /* Typography — Weights */
  --font-weight-regular: 400;
  --font-weight-medium: 500;

  /* Spacing */
  --spacing-unit: 4px;
  --spacing-4: 4px;
  --spacing-20: 20px;
  --spacing-60: 60px;

  /* Border Radius */
  --radius-lg: 10px;
  --radius-2xl: 20px;
  --radius-3xl: 25.5px;
  --radius-full: 50px;
  --radius-full-2: 63.75px;

  /* Named Radii */
  --radius-nav: 50px;
  --radius-cards: 50px;
  --radius-small: 10px;
  --radius-buttons: 50px;
}
```
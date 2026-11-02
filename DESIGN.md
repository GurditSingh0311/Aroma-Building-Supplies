---
name: Industrial Blueprint Modern
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#3f4851'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#6f7883'
  outline-variant: '#bfc7d3'
  surface-tint: '#00639c'
  primary: '#006098'
  on-primary: '#ffffff'
  primary-container: '#007abf'
  on-primary-container: '#fdfcff'
  inverse-primary: '#98cbff'
  secondary: '#565e71'
  on-secondary: '#ffffff'
  secondary-container: '#dbe2f9'
  on-secondary-container: '#5c6477'
  tertiary: '#bb0018'
  on-tertiary: '#ffffff'
  tertiary-container: '#e3222a'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cee5ff'
  primary-fixed-dim: '#98cbff'
  on-primary-fixed: '#001d33'
  on-primary-fixed-variant: '#004a77'
  secondary-fixed: '#dbe2f9'
  secondary-fixed-dim: '#bfc6dc'
  on-secondary-fixed: '#141b2c'
  on-secondary-fixed-variant: '#3f4759'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb3ad'
  on-tertiary-fixed: '#410003'
  on-tertiary-fixed-variant: '#930011'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  canvas-bg: '#F7F9FC'
  surface-card: '#FFFFFF'
  border-subtle: '#E2E8F0'
  border-medium: '#CBD5E1'
  text-primary: '#101828'
  text-muted: '#475467'
  badge-red: '#E9272E'
  badge-red-soft: '#FEE4E2'
  success-green: '#16A34A'
typography:
  display-hero:
    fontFamily: Space Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 38px
    fontWeight: '700'
    lineHeight: 46px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Space Grotesk
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.03em
  label-technical:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
The design system delivers an authoritative, precision-engineered, and dependable digital showroom tailored for contractors, commercial developers, and tradespeople in the Fraser Valley. It balances industrial ruggedness with contemporary digital clarity, evoking reliability, rapid turnaround, and local logistical excellence.

The design movement combines **Corporate Modern** with **Architectural Blueprint Minimalism**: crisp structural lines, clean architectural data grids, clear hierarchy, high legibility, and deliberate functional color accents. Visual clutter is stripped away in favor of high-contrast product specifications, explicit inventory indicators, and direct pathways to phone inquiries, RFQs (Request for Quotes), and contractor yard pickups.

## Colors
The palette balances industrial presence with clean digital usability:
- **Primary (`#1296E8`)**: Vivid construction blue representing structural reliability, utility, and modern service. Reserved for primary conversion actions, active states, key interactive links, and focus rings.
- **Secondary (`#101828`)**: Deep industrial slate/navy anchoring the structure. Used for high-impact display headlines, solid headers, technical table headers, and structural footers.
- **Tertiary (`#E9272E`)**: Canadian accent red. Deployed with precision for urgent clearance tags, "BC Made" badges, flash promotions, and critical stock notices. Never used for general buttons to preserve its alerting power.
- **Neutral (`#64748B`) & Canvas (`#F7F9FC`)**: Cool, clean architectural grays that keep pages glare-free in field conditions, while pure `#FFFFFF` creates distinct, elevated cards for individual product listings and technical spec sheets.

## Typography
The system uses **Space Grotesk** for display headers, product titles, numerical gauges, and technical badges to convey architectural rigor and engineering precision. **Work Sans** provides a sturdy, highly legible sans-serif for body descriptions, contractor instructions, specification values, and forms.

Letter spacing is tightened slightly on large display headlines for impact and density, while technical labels and metadata tags receive positive tracking to improve legibility on job-site mobile devices.

## Layout & Spacing
The layout follows a 12-column fluid grid system with a maximum content container width of `1280px`. 
- **Mobile (< 768px)**: 4-column layout, `1rem` side margins, `1rem` column gutters. Components stack into clean, thumb-friendly vertical cards with 48px minimum touch targets.
- **Tablet (768px - 1024px)**: 8-column layout, `1.5rem` margins and gutters, supporting dual-column product comparison and filtered catalog browsing.
- **Desktop (> 1024px)**: 12-column layout, `2rem` outer margins, `1.5rem` gutters. Accommodates persistent left-hand facet filters for material categories, thickness, lengths, and grades alongside a 3-column product grid.

The spatial rhythm uses an 8px base grid (`0.5rem` increments) to create dense, information-rich technical sections that contractors can scan without excessive scrolling.

## Elevation & Depth
Depth is created primarily through crisp, low-contrast structural outlines paired with subtle ambient shadows, steering clear of floaty, ethereal aesthetics:

1. **Base Surface (Canvas)**: `#F7F9FC` serves as the grounding plane.
2. **Layer 1 (Card & Content Blocks)**: `#FFFFFF` resting on the canvas, bounded by a `1px solid #E2E8F0` border and an ambient shadow: `0 1px 3px rgba(16, 24, 40, 0.05), 0 1px 2px rgba(16, 24, 40, 0.03)`.
3. **Layer 2 (Interactive Hover / Selected Cards)**: Hovered catalog cards elevate with a slight border shift to `#1296E8` and an ambient shadow: `0 10px 15px -3px rgba(16, 24, 40, 0.08), 0 4px 6px -4px rgba(16, 24, 40, 0.04)`.
4. **Layer 3 (Floating Drawers & Modals)**: Quick-quote sheets and contractor phone-docking bars float with `0 20px 25px -5px rgba(16, 24, 40, 0.12), 0 8px 10px -6px rgba(16, 24, 40, 0.06)`, framed with `#CBD5E1`.

## Shapes
To reinforce an industrial, architectural tone, elements use a **Soft (`1`)** roundedness profile:
- Buttons, input controls, chips, and cards use an exact radius of `4px` (`0.25rem`).
- Large containers, banner modules, and modals use `8px` (`0.5rem`).
- Badges and technical indicators use `3px` or straight 90-degree industrial bevels to echo lumber stamps, steel tags, and blueprint notes. Circular shapes are strictly limited to status indicators and avatar initials.

## Components

### Buttons
- **Primary CTA ("Request a Quote", "Call Dispatch")**: Solid `#1296E8` background, `#FFFFFF` text, `4px` radius, font weight 600, uppercase letter-spacing. Hover: `#0E7DC4`. Focus: 3px ring of `#1296E8` with 2px white offset.
- **Secondary CTA ("Download Spec Sheet", "Filter Materials")**: `#101828` background with `#FFFFFF` text, or high-contrast outlined `#101828` with `1.5px` border.
- **Tertiary / Utility**: Ghost button with `#101828` text and an underline on hover.

### Product Specification Cards (Non-Ecommerce)
- White card background with `1px solid #E2E8F0`. 
- Header includes product code (Space Grotesk, 12px) and stock status ("In Stock - Chilliwack Yard").
- Midsection features high-resolution product photography on neutral `#F1F5F9` background.
- Spec summary grid (Dimensions, Material Grade, Treatment) presented in structured alternating key-value rows.
- Footer action: Prominent full-width button: "Add to Quote Request" or "Direct Contractor Call".

### Chips & Technical Badges
- **Clearance / Hot Deal**: Solid `#FEE4E2` background, `#E9272E` text, `1px solid #FDA29B`.
- **Grade & Dimension Badges**: `#F1F5F9` background, `#101828` text, `1px solid #CBD5E1`, Space Grotesk technical typography.
- **Stock Status Indicator**: Circular `8px` dot (`#16A34A` for In-Stock, `#E9272E` for Order-In) followed by uppercase bold label.

### Form Inputs & Quote Builder
- Text inputs, dimension counters, and dropdowns feature a `1px solid #CBD5E1` border, `4px` radius, `#FFFFFF` background, and `16px` body text for zero iOS auto-zoom issues.
- Active/focused state: `1.5px solid #1296E8` with an ambient blue shadow ring (`rgba(18, 150, 232, 0.15)`).

### Spec Tables & Lists
- Striped alternating table rows (`#FFFFFF` and `#F8FAFC`) with `1px solid #E2E8F0` dividing lines.
- Dense vertical padding (`10px 16px`) for rapid comparison of lumber dimensions, steel gauge, insulation R-values, and drywall grades.
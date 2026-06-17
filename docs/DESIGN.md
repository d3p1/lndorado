---
name: Rose Quartz Minimalist
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#504444'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#827473'
  outline-variant: '#d4c2c2'
  surface-tint: '#7b5455'
  primary: '#7b5455'
  on-primary: '#ffffff'
  primary-container: '#d4a5a5'
  on-primary-container: '#5d3a3b'
  inverse-primary: '#ecbbba'
  secondary: '#5f5e5b'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfdb'
  on-secondary-container: '#636260'
  tertiary: '#685c56'
  on-tertiary: '#ffffff'
  tertiary-container: '#bdada7'
  on-tertiary-container: '#4c413c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad9'
  primary-fixed-dim: '#ecbbba'
  on-primary-fixed: '#2f1314'
  on-primary-fixed-variant: '#603d3e'
  secondary-fixed: '#e5e2de'
  secondary-fixed-dim: '#c8c6c2'
  on-secondary-fixed: '#1c1c1a'
  on-secondary-fixed-variant: '#474744'
  tertiary-fixed: '#f0dfd8'
  tertiary-fixed-dim: '#d3c3bc'
  on-tertiary-fixed: '#221a16'
  on-tertiary-fixed-variant: '#50443f'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  display:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Outfit
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Outfit
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Outfit
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Outfit
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 1.5rem
  margin-mobile: 1rem
  margin-desktop: 2.5rem
  stack-xs: 0.5rem
  stack-md: 1.5rem
  stack-lg: 3rem
---

## Brand & Style
The brand personality is high-end, serene, and intentionally understated. It targets a sophisticated audience that appreciates editorial clarity and soft aesthetics. The UI should evoke a sense of calm, quality, and effortless luxury.

The design style is a hybrid of **Minimalism** and **Soft-Modernism**. It relies on generous whitespace, a restricted pastel palette, and precise typographic hierarchies. By removing unnecessary visual noise and focusing on "breathing room," the design system creates an airy environment where content feels curated rather than cluttered.

## Colors
The color palette is built around a monochromatic "Dusty Rose" core, supported by warm, organic neutrals to avoid the clinical feel of pure white.

- **Primary (#D4A5A5):** A sophisticated, desaturated pink used for key actions, active states, and subtle branding accents.
- **Secondary/Surface (#F9F6F2):** A warm cream used as the primary background color to provide a softer contrast than white.
- **Tertiary (#E8D7D0):** A muted sand-pink used for secondary containers, hover states, and structural dividers.
- **Neutral (#2D2D2D):** A deep charcoal used exclusively for typography and iconography to ensure high legibility and a grounded, professional feel.

## Typography
This design system uses **Outfit** across all levels to maintain a geometric yet approachable feel. The typography relies on weight contrast and tight letter-spacing for headlines to create an editorial look. 

Body text utilizes a generous line height (1.6) to enhance the "airy" quality of the layout. Labels and small metadata should use slightly increased tracking to maintain clarity against the soft background colors.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy for desktop to maintain a premium, centered feel, transitioning to a fluid model for smaller breakpoints.

- **Desktop:** 12-column grid, 1200px max width, 24px gutters.
- **Tablet:** 8-column grid, fluid width, 24px margins.
- **Mobile:** 4-column grid, fluid width, 16px margins.

Spacing is governed by a 4px baseline, but large-scale components should favor "stack-lg" (48px) intervals to emphasize the minimalist aesthetic and prevent overcrowding.

## Elevation & Depth
Depth is expressed through **Tonal Layering** rather than traditional heavy shadows. 

1. **Base:** The primary background surface (#F9F6F2).
2. **Flat Layers:** Use the Tertiary color (#E8D7D0) for inset sections or non-interactive cards to create structural separation.
3. **Soft Elevation:** For interactive elements (cards, menus), use "Ambient Shadows"—extremely soft, low-opacity shadows (4-8% opacity) tinted with the Primary color (#D4A5A5) to make elements feel like they are gently floating above the cream surface. 
4. **Glassmorphism:** Use subtle backdrop blurs (10px) on navigation bars to maintain the "airy" feel while scrolling.

## Shapes
The shape language is consistently **Rounded**. This softens the geometric nature of the Outfit typeface and aligns with the gentle brand personality.

- **Base Radius:** 0.5rem (8px) for buttons and small inputs.
- **Large Radius:** 1rem (16px) for cards and main containers.
- **Extra Large Radius:** 1.5rem (24px) for featured promotional blocks or large image containers.

## Components
- **Buttons:** Primary buttons use the Primary pink fill with Charcoal text. Secondary buttons are outlined in the Primary color with no fill. Always use 0.5rem roundedness.
- **Input Fields:** Use a subtle Tertiary color border (#E8D7D0) with the Secondary cream fill. On focus, the border transitions to Primary pink.
- **Cards:** Elevate cards with a 1px solid border in the Tertiary color and a soft Primary-tinted shadow. Use a 1rem corner radius.
- **Chips:** Small, pill-shaped elements using the Tertiary color as a background and Label-sm typography.
- **Lists:** Items separated by low-contrast, 1px horizontal lines in #E8D7D0.
- **Navigation:** Top-level navigation should be clean with plenty of horizontal padding, utilizing the semi-transparent glass effect.
- **Images:** All images should feature the 1rem rounded corner treatment to match the UI containers.
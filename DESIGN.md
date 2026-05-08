---
name: Mita Pay
colors:
  surface: '#fbf8fe'
  surface-dim: '#dcd9df'
  surface-bright: '#fbf8fe'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f2f9'
  surface-container: '#f0edf3'
  surface-container-high: '#eae7ed'
  surface-container-highest: '#e4e1e7'
  on-surface: '#1b1b20'
  on-surface-variant: '#464650'
  inverse-surface: '#303035'
  inverse-on-surface: '#f3eff6'
  outline: '#777681'
  outline-variant: '#c7c5d1'
  surface-tint: '#535999'
  primary: '#02044b'
  on-primary: '#ffffff'
  primary-container: '#1a1f5e'
  on-primary-container: '#8388cd'
  inverse-primary: '#bec2ff'
  secondary: '#835500'
  on-secondary: '#ffffff'
  secondary-container: '#feae2c'
  on-secondary-container: '#6b4500'
  tertiary: '#0f1315'
  on-tertiary: '#ffffff'
  tertiary-container: '#24272a'
  on-tertiary-container: '#8b8e91'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e0e0ff'
  primary-fixed-dim: '#bec2ff'
  on-primary-fixed: '#0d1253'
  on-primary-fixed-variant: '#3b4180'
  secondary-fixed: '#ffddb4'
  secondary-fixed-dim: '#ffb955'
  on-secondary-fixed: '#291800'
  on-secondary-fixed-variant: '#633f00'
  tertiary-fixed: '#e0e3e6'
  tertiary-fixed-dim: '#c4c7ca'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#44474a'
  background: '#fbf8fe'
  on-background: '#1b1b20'
  surface-variant: '#e4e1e7'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  button:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-margin: 20px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
  section-padding: 32px
---

## Brand & Style

This design system is built for a premium fintech experience, prioritizing clarity, trust, and a sophisticated aesthetic. The brand personality is "Quietly Powerful"—it avoids flashy gimmicks in favor of high-precision layouts and a refined color palette. 

The style sits at the intersection of **Minimalism** and **Corporate Modern**. It utilizes generous whitespace to reduce cognitive load during financial transactions, paired with high-end typographic scales. The interface relies on subtle depth rather than flat surfaces to guide the user's eye toward critical actions. Every element is designed to feel intentional, secure, and technologically advanced, evoking a sense of "digital private banking" for the modern user.

## Colors

The palette is anchored by a deep, authoritative Blue (#1A1F5E) to establish trust and stability. The Gold accent (#F5A623) is used sparingly for primary actions and highlights, creating a "premium" feel without overwhelming the functional clarity of the app.

- **Primary:** Use for headers, primary buttons, and active states.
- **Accent:** Reserved for high-conversion CTAs and specific financial highlights (e.g., rewards, special offers).
- **Backgrounds:** Use White (#FFFFFF) for primary surfaces and Light Gray (#F5F7FA) for section backgrounds and secondary containers to create subtle contrast.
- **Typography:** Dark (#1A1A2E) for primary text and headings; Gray (#8A8FAB) for secondary labels and hints.

## Typography

The chosen typeface is **Hanken Grotesk**, a clean, sharp, and contemporary sans-serif that balances professional precision with modern approachability. 

The typographic hierarchy utilizes tight letter-spacing on larger headings to maintain a premium "editorial" look, while body text uses standard spacing for maximum legibility. Financial figures and amounts should always use `headline-md` or larger to ensure they are the most prominent elements on the screen.

## Layout & Spacing

This design system follows a **Mobile-First, Fluid Grid** philosophy. On mobile devices, use a standard 4-column layout with 20px outer margins and 16px gutters.

The spacing rhythm is based on a 4px baseline, ensuring all components align to a mathematical scale. Padding within cards and modals should remain consistent at 20px to provide a spacious, premium feel. Vertical rhythm is established through consistent stack units: use 8px for related items (label + input) and 24px for distinct content sections.

## Elevation & Depth

To maintain a clean and minimal aesthetic, depth is conveyed through **Ambient Shadows** and **Tonal Layers**. 

Shadows should be extra-diffused and low-opacity. For cards, use a shadow with a 15px-20px blur, 0px offset, and a subtle tint of the primary color (opacity 4-6%) to make elements appear as if they are floating gently above the surface. 

Background containers should use the Light Gray (#F5F7FA) to differentiate between the page background and interactive card surfaces. Avoid heavy borders; instead, let the subtle shadows and color changes define the boundaries of content.

## Shapes

The shape language is controlled and sophisticated, utilizing varied corner radii to distinguish between different types of UI elements:

- **Primary Buttons:** 14px radius (Rounded)
- **Input Fields:** 12px radius (Soft/Rounded)
- **Cards & Modals:** 16px radius (Rounded-LG)
- **Chips & Tags:** Fully pill-shaped (Rounded-XL)

Icons must follow an **Outlined** style with a 1.5px or 2px stroke weight to complement the clean lines of the Hanken Grotesk typeface.

## Components

### Buttons
- **Primary:** Deep Blue background, White text, 52px height, 14px radius. 
- **Secondary/Ghost:** Outlined with Primary Blue, or Gold background for specific conversion points.
- **States:** Hover should deepen the color by 10%; active states should involve a subtle scale-down (0.98x).

### Input Fields
- **Styling:** 12px radius, 1px border (#8A8FAB). On focus, the border transitions to Primary Blue with a subtle 2px glow.
- **Labels:** Floating or top-aligned labels in `label-md` gray.

### Cards
- **Styling:** 16px radius, White background, subtle ambient shadow.
- **Padding:** Uniform 20px padding for all internal content.

### Icons
- Use consistent 24px bounding boxes.
- Outlined style only. Avoid solid fills unless used as an "Active" state in the bottom navigation bar.

### Lists & Transactions
- Use a 1px Light Gray bottom border for list items. 
- Transaction amounts: Use success green for credits (+) and neutral dark for debits (-).

### Additional Components
- **Progress Bars:** For financial goals, using a Gold fill on a Light Gray track.
- **Balance Display:** High-contrast section using the primary Blue background with White and Gold text.
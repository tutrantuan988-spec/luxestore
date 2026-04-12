# 🎨 LUXESTORE - DESIGN SYSTEM

> **Style:** Luxury Minimalism (Apple + Shopify Hybrid)
> **Philosophy:** Premium white space meets dark cinematic product focus
> **Mood:** Sophisticated, Aspirational, Effortless
> **Created:** 2026-04-12

---

## 1. Visual Theme & Atmosphere

### Mood
**Sophisticated Luxury** - A perfect balance of minimalism and drama. Clean Apple-inspired layouts with Shopify's bold product photography and cinematic dark sections.

### Density
**Balanced** - Generous white space for breathing room, but dense product grids for browsing efficiency.

### Philosophy
> "Less is more, but make it luxurious"

- **Subtraction:** Remove everything unnecessary
- **Elevation:** What remains must be exceptional
- **Contrast:** Light vs dark creates drama
- **Focus:** Product is the hero, always

### Design Principles
1. **Premium First:** Every pixel screams quality
2. **Product Hero:** Photography drives the experience
3. **Effortless:** Friction-free shopping journey
4. **Trust:** Signals everywhere (reviews, badges, guarantees)
5. **Responsive:** Perfect on every device

---

## 2. Color Palette & Roles

| Color Name | Hex | RGB | Role |
|------------|-----|-----|------|
| **Black** | `#000000` | `0, 0, 0` | Primary brand, headers, dark sections |
| **White** | `#FFFFFF` | `255, 255, 255` | Background, cards, clean sections |
| **Gold** | `#D4AF37` | `212, 175, 55` | Luxury accent, CTAs, highlights |
| **Charcoal** | `#1A1A1A` | `26, 26, 26` | Body text, readable on white |
| **Off-White** | `#FAFAFA` | `250, 250, 250` | Subtle backgrounds, cards |
| **Gray-100** | `#F5F5F5` | `245, 245, 245` | Borders, dividers (light) |
| **Gray-300** | `#D1D1D1` | `209, 209, 209` | Disabled states, placeholders |
| **Gray-700** | `#404040` | `64, 64, 64` | Secondary text |
| **Gray-900** | `#0A0A0A` | `10, 10, 10` | Footer, dark sections |
| **Success** | `#10B981` | `16, 185, 129` | Success states, in stock |
| **Error** | `#EF4444` | `239, 68, 68` | Error states, out of stock |
| **Warning** | `#F59E0B` | `245, 158, 11` | Warning states, low stock |

### Color Usage
- **Hero Sections:** Black background + White text + Gold accents
- **Product Grids:** Off-white background + White cards
- **CTAs:** Gold background + Black text (primary), Black background + White text (secondary)
- **Footer:** Gray-900 background + White text

---

## 3. Typography Rules

### Font Families
- **Display:** `'Playfair Display', serif` - Elegant, luxury
- **Headings:** `'Inter', sans-serif` - Modern, clean
- **Body:** `'Inter', sans-serif` - Readable, professional
- **Accent:** `'Futura', sans-serif` - Bold CTAs (fallback: Inter)

### Type Scale

| Element | Font | Size | Weight | Line Height | Letter Spacing |
|---------|------|------|--------|-------------|----------------|
| **H1 (Hero)** | Playfair Display | 72px / 4.5rem | 700 | 1.1 | -0.02em |
| **H2 (Section)** | Inter | 48px / 3rem | 700 | 1.2 | -0.01em |
| **H3 (Card Title)** | Inter | 32px / 2rem | 600 | 1.3 | 0 |
| **H4 (Product Name)** | Inter | 24px / 1.5rem | 600 | 1.4 | 0 |
| **Body Large** | Inter | 18px / 1.125rem | 400 | 1.6 | 0 |
| **Body** | Inter | 16px / 1rem | 400 | 1.6 | 0 |
| **Body Small** | Inter | 14px / 0.875rem | 400 | 1.5 | 0 |
| **Caption** | Inter | 12px / 0.75rem | 500 | 1.4 | 0.02em |
| **Button** | Inter | 16px / 1rem | 600 | 1 | 0.01em |
| **Price** | Inter | 24px / 1.5rem | 700 | 1 | 0 |

### Typography Guidelines
- **Headings:** Use Playfair Display for hero only, Inter for all other headings
- **Body:** Always Inter, 16px minimum for readability
- **Hierarchy:** Clear size jumps (1.5x minimum between levels)
- **Contrast:** Minimum 4.5:1 for body text, 3:1 for large text

---

## 4. Component Stylings

### Buttons

#### Primary (Gold CTA)
```
Background: #D4AF37 (Gold)
Text: #000000 (Black)
Font: Inter, 16px, 600 weight
Padding: 16px 32px
Border Radius: 0px (sharp corners)
Transition: all 0.3s ease

Hover:
  Background: #C19B2F (darker gold)
  Transform: translateY(-2px)
  Box Shadow: 0 8px 16px rgba(212, 175, 55, 0.3)

Active:
  Transform: translateY(0)
  Box Shadow: 0 4px 8px rgba(212, 175, 55, 0.2)

Disabled:
  Background: #D1D1D1
  Text: #A0A0A0
  Cursor: not-allowed
```

#### Secondary (Black Outline)
```
Background: transparent
Text: #000000 (Black)
Border: 2px solid #000000
Font: Inter, 16px, 600 weight
Padding: 14px 30px (account for border)
Border Radius: 0px

Hover:
  Background: #000000
  Text: #FFFFFF
  Transform: translateY(-2px)

Active:
  Transform: translateY(0)
```

#### Ghost (Text Only)
```
Background: transparent
Text: #1A1A1A (Charcoal)
Font: Inter, 16px, 600 weight
Padding: 8px 16px
Border: none

Hover:
  Text: #D4AF37 (Gold)
  Text Decoration: underline
```

### Cards (Product Card)

#### Default
```
Background: #FFFFFF (White)
Border: 1px solid #F5F5F5
Border Radius: 0px
Padding: 0 (image full-bleed)
Box Shadow: none
Transition: all 0.3s ease

Structure:
  - Image (aspect ratio 3:4)
  - Content padding: 16px
  - Product name (H4)
  - Price (Price style)
  - Quick View button (hidden by default)
```

#### Hover
```
Box Shadow: 0 12px 24px rgba(0, 0, 0, 0.1)
Transform: translateY(-4px)
Border: 1px solid #D4AF37 (Gold)

Image: Scale 1.05, smooth zoom
Quick View: Fade in from bottom
```

#### Active (Clicked)
```
Transform: translateY(-2px)
Box Shadow: 0 8px 16px rgba(0, 0, 0, 0.08)
```

### Inputs (Form Fields)

#### Default
```
Background: #FFFFFF
Border: 2px solid #D1D1D1
Border Radius: 0px
Padding: 14px 16px
Font: Inter, 16px, 400 weight
Color: #1A1A1A
Transition: all 0.2s ease

Placeholder:
  Color: #A0A0A0
  Font Style: normal
```

#### Focus
```
Border: 2px solid #000000
Box Shadow: 0 0 0 4px rgba(0, 0, 0, 0.05)
Outline: none
```

#### Error
```
Border: 2px solid #EF4444
Box Shadow: 0 0 0 4px rgba(239, 68, 68, 0.1)

Error Message:
  Color: #EF4444
  Font: Inter, 14px, 500 weight
  Margin Top: 8px
```

#### Disabled
```
Background: #F5F5F5
Border: 2px solid #E5E5E5
Color: #A0A0A0
Cursor: not-allowed
```

### Navigation

#### Header (Sticky)
```
Background: #FFFFFF
Border Bottom: 1px solid #F5F5F5
Height: 80px
Padding: 0 48px
Position: sticky, top: 0
Z-index: 100
Backdrop Filter: blur(10px) (when scrolled)

Logo: Left aligned, 32px height
Nav Links: Center, Inter 14px 600 weight, uppercase
Cart Icon: Right aligned, with badge count
```

#### Footer
```
Background: #0A0A0A (Gray-900)
Color: #FFFFFF
Padding: 64px 48px 32px

Sections:
  - About (left)
  - Quick Links (center)
  - Newsletter (right)
  - Social Icons (bottom)
  - Copyright (bottom)

Links:
  Color: #D1D1D1
  Hover: #D4AF37 (Gold)
```

---

## 5. Layout Principles

### Spacing Scale
```
4px   - xs   - Tight spacing (icon padding)
8px   - sm   - Small gaps (button icon spacing)
16px  - md   - Default spacing (card padding)
24px  - lg   - Section spacing (between elements)
32px  - xl   - Large spacing (between sections)
48px  - 2xl  - Extra large (hero padding)
64px  - 3xl  - Section padding (vertical)
96px  - 4xl  - Hero section padding
128px - 5xl  - Major section breaks
```

### Grid System
- **Columns:** 12-column grid
- **Gutter:** 24px (desktop), 16px (mobile)
- **Max Width:** 1440px (container)
- **Breakpoints:** 
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### Product Grid
- **Desktop:** 4 columns (3 if sidebar)
- **Tablet:** 2 columns
- **Mobile:** 1 column
- **Gap:** 24px

### Whitespace Philosophy
> "Luxury needs room to breathe"

- **Hero:** Massive padding (96px+ vertical)
- **Sections:** 64px vertical padding minimum
- **Cards:** 16px internal padding
- **Between elements:** 24px minimum

---

## 6. Depth & Elevation

### Shadow System

| Level | Name | Shadow | Use Case |
|-------|------|--------|----------|
| 0 | None | `none` | Flat elements, backgrounds |
| 1 | Subtle | `0 2px 4px rgba(0,0,0,0.04)` | Cards at rest |
| 2 | Low | `0 4px 8px rgba(0,0,0,0.08)` | Dropdowns, tooltips |
| 3 | Medium | `0 8px 16px rgba(0,0,0,0.12)` | Modals, popovers |
| 4 | High | `0 12px 24px rgba(0,0,0,0.16)` | Sticky elements, overlays |
| 5 | Highest | `0 24px 48px rgba(0,0,0,0.20)` | Dialogs, important modals |

### Surface Hierarchy
1. **Background:** Off-white (#FAFAFA)
2. **Surface:** White cards (#FFFFFF)
3. **Elevated:** Cards with shadow (hover)
4. **Overlay:** Modals, drawers (with backdrop)
5. **Sticky:** Header, cart drawer (highest z-index)

### Z-Index Scale
```
-1   - Behind (decorative elements)
0    - Base (default)
10   - Dropdowns
50   - Sticky header
100  - Modals, drawers
1000 - Toasts, notifications
```

---

## 7. Do's and Don'ts

### ✅ Do's

1. **Use high-quality product images** - Minimum 2000px width, professional photography
2. **Maintain generous white space** - Let products breathe, don't cram
3. **Keep CTAs bold and clear** - Gold buttons stand out, use sparingly
4. **Show trust signals** - Reviews, badges, guarantees everywhere
5. **Optimize for mobile** - 60%+ traffic will be mobile
6. **Use sharp corners** - No border radius (except where noted)
7. **Stick to the color palette** - Black, white, gold only
8. **Test on real devices** - Emulators lie, test on actual phones
9. **Load images progressively** - Blur-up effect, lazy loading
10. **Maintain hierarchy** - Clear visual flow from hero → products → CTA

### ❌ Don'ts

1. **Don't use rounded corners** - Sharp edges = luxury
2. **Don't use cheap stock photos** - Invest in product photography
3. **Don't overcrowd** - One message per section
4. **Don't use too many colors** - Stick to palette
5. **Don't hide the cart** - Always visible in header
6. **Don't make checkout complex** - One page, minimal fields
7. **Don't use small text** - 16px minimum for body
8. **Don't forget loading states** - Skeletons, spinners
9. **Don't skip mobile testing** - Mobile-first approach
10. **Don't ignore performance** - < 3s load time mandatory

---

## 8. Responsive Behavior

### Breakpoints
```css
/* Mobile First */
@media (min-width: 768px)  { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1440px) { /* Large Desktop */ }
```

### Layout Adaptations

#### Mobile (< 768px)
- **Grid:** 1 column
- **Header:** Hamburger menu, logo center, cart right
- **Hero:** Stack text over image, reduce font sizes
- **Product Cards:** Full width, larger touch targets
- **Checkout:** Single column form
- **Footer:** Stack sections vertically

#### Tablet (768px - 1024px)
- **Grid:** 2 columns
- **Header:** Full nav visible
- **Hero:** Side-by-side layout
- **Product Cards:** 2-up grid
- **Checkout:** Two column (shipping | payment)

#### Desktop (> 1024px)
- **Grid:** 4 columns (3 with sidebar)
- **Header:** Full nav with dropdowns
- **Hero:** Large, cinematic
- **Product Cards:** 4-up grid
- **Checkout:** Two column optimized

### Touch Targets
- **Minimum:** 44x44px (Apple HIG)
- **Buttons:** 48px height minimum
- **Links:** 16px padding around text
- **Icons:** 24x24px minimum

### Collapsing Strategy
- **Navigation:** Hamburger menu on mobile
- **Filters:** Drawer on mobile, sidebar on desktop
- **Product Details:** Accordion on mobile, tabs on desktop
- **Footer:** Collapse sections on mobile

---

## 9. Agent Prompt Guide

### Quick Reference for AI Implementation

```markdown
When building UI components, use:

COLORS:
- Primary: #000000 (Black)
- Background: #FAFAFA (Off-white)
- Accent: #D4AF37 (Gold)
- Text: #1A1A1A (Charcoal)

TYPOGRAPHY:
- Display: Playfair Display, 72px, 700 weight
- Headings: Inter, 48px/32px/24px, 600-700 weight
- Body: Inter, 16px, 400 weight
- Buttons: Inter, 16px, 600 weight

SPACING:
- Section padding: 64px vertical
- Card padding: 16px
- Grid gap: 24px
- Between elements: 24px

COMPONENTS:
- Buttons: Sharp corners (0px radius), 16px 32px padding
- Cards: White background, 1px border, hover shadow
- Inputs: 2px border, 14px 16px padding, sharp corners

LAYOUT:
- Max width: 1440px
- Grid: 4 columns desktop, 2 tablet, 1 mobile
- Gutter: 24px

SHADOWS:
- Card hover: 0 12px 24px rgba(0,0,0,0.1)
- Button hover: 0 8px 16px rgba(212,175,55,0.3)

ANIMATIONS:
- Transition: all 0.3s ease
- Hover lift: translateY(-2px to -4px)
- Image zoom: scale(1.05)
```

---

## 🎨 Design Tokens (Tailwind Config)

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        gold: '#D4AF37',
        charcoal: '#1A1A1A',
        'off-white': '#FAFAFA',
        gray: {
          100: '#F5F5F5',
          300: '#D1D1D1',
          700: '#404040',
          900: '#0A0A0A',
        },
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
        accent: ['Futura', 'Inter', 'sans-serif'],
      },
      fontSize: {
        'hero': ['72px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h2': ['48px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'h3': ['32px', { lineHeight: '1.3' }],
        'h4': ['24px', { lineHeight: '1.4' }],
        'price': ['24px', { lineHeight: '1', fontWeight: '700' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        'container': '1440px',
      },
      boxShadow: {
        'card': '0 2px 4px rgba(0,0,0,0.04)',
        'card-hover': '0 12px 24px rgba(0,0,0,0.1)',
        'button-hover': '0 8px 16px rgba(212,175,55,0.3)',
      },
    },
  },
}
```

---

**Design System Complete! Ready for implementation.** 🎨✨

**Next Step:** BƯỚC 5 - Lập kế hoạch implementation (tasks.md) 📋

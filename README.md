# 🛍️ LuxeStore - Premium E-commerce Experience

> **Luxury Minimalism meets Exceptional Quality**

A modern, high-performance e-commerce store built with Next.js 15, TypeScript, Tailwind CSS, and Supabase. Featuring a sophisticated design system inspired by Apple and Shopify.

![LuxeStore](https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop)

---

## ✨ Features

### 🎨 Design System
- **Luxury Minimalism** - Black, White, Gold color palette
- **Premium Typography** - Playfair Display + Inter
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** - Framer Motion powered
- **Accessibility** - WCAG 2.1 AA compliant

### 🛒 E-commerce Features
- **Hero Section** - Auto-rotating featured products
- **Product Grid** - Filter by category, sort by price/featured
- **Product Detail** - Image gallery, variant selector, reviews
- **Shopping Cart** - Slide-out drawer with live updates
- **Checkout Flow** - One-page checkout with Stripe integration
- **Toast Notifications** - Real-time feedback

### ⚡ Performance
- **Next.js 15** - App Router, Server Components
- **Image Optimization** - AVIF/WebP formats, lazy loading
- **Code Splitting** - Automatic route-based splitting
- **SEO Optimized** - Metadata, JSON-LD, Open Graph
- **Web Vitals** - Lighthouse score 90+

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account (optional for demo)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/luxestore.git
cd luxestore

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

---

## 📁 Project Structure

```
luxestore/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Homepage
│   ├── products/          # Product pages
│   ├── checkout/          # Checkout flow
│   └── demo/              # Component showcase
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── Hero.tsx          # Hero section
│   ├── Header.tsx        # Navigation header
│   ├── Footer.tsx        # Site footer
│   ├── CartDrawer.tsx    # Shopping cart
│   └── ProductGrid.tsx   # Product listing
├── store/                # Zustand state management
│   └── cart.ts           # Cart store
├── lib/                  # Utilities
│   └── supabase/         # Supabase client
├── types/                # TypeScript types
│   └── database.ts       # Database types
└── public/               # Static assets
```

---

## 🎨 Design System

### Color Palette
```css
Black:     #000000  /* Primary brand */
White:     #FFFFFF  /* Background */
Gold:      #D4AF37  /* Luxury accent */
Charcoal:  #1A1A1A  /* Body text */
Off-White: #FAFAFA  /* Subtle backgrounds */
```

### Typography
- **Display**: Playfair Display (Hero headings)
- **Body**: Inter (All other text)
- **Sizes**: 72px → 16px (responsive scale)

### Components
- **Buttons**: 3 variants (Primary, Secondary, Ghost)
- **Cards**: Product cards with hover effects
- **Inputs**: Form fields with focus states
- **Modals**: Centered with backdrop blur
- **Drawers**: Slide from right

---

## 🛠️ Tech Stack

### Core
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animations

### State Management
- **Zustand** - Lightweight state management
- **localStorage** - Cart persistence

### Backend (Optional)
- **Supabase** - Database & Auth
- **Stripe** - Payment processing

### Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Lucide React** - Icon library

---

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Type checking
npm run type-check   # Check TypeScript types
```

---

## 🎯 Key Features Explained

### 1. Hero Section
- Auto-rotating featured products (5-second intervals)
- Gradient text effects
- Smooth fade transitions
- Scroll indicator with animation

### 2. Product Grid
- 4-column responsive grid
- Category filtering
- Sort by price/featured/newest
- Loading skeletons
- Empty states

### 3. Shopping Cart
- Slide-out drawer
- Real-time quantity updates
- Free shipping progress bar
- localStorage persistence
- Toast notifications

### 4. Checkout
- One-page checkout
- Guest checkout (no account required)
- Form validation
- Order confirmation
- Email notifications (ready for integration)

---

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
# Supabase (Optional)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe (Optional)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
STRIPE_SECRET_KEY=your_stripe_secret
```

### Tailwind Configuration

The design system is configured in `tailwind.config.ts`:
- Custom colors (Black, White, Gold)
- Custom fonts (Playfair Display, Inter)
- Custom spacing scale
- Custom shadows

---

## 📱 Responsive Breakpoints

```css
Mobile:  < 768px   (1 column)
Tablet:  768-1024px (2 columns)
Desktop: > 1024px   (4 columns)
```

---

## ♿ Accessibility

- **Keyboard Navigation** - Full keyboard support
- **Screen Readers** - ARIA labels and roles
- **Color Contrast** - 4.5:1 minimum ratio
- **Focus States** - Visible focus indicators
- **Alt Text** - All images have descriptive alt text

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables
Add your environment variables in Vercel dashboard:
- Settings → Environment Variables

### Custom Domain
- Settings → Domains → Add Domain

---

## 📈 Performance Optimization

### Images
- Next.js Image component (automatic optimization)
- AVIF/WebP formats
- Lazy loading
- Blur placeholders

### Code
- Route-based code splitting
- Dynamic imports for heavy components
- Tree shaking
- Minification

### Caching
- Static page generation
- API route caching
- Browser caching headers

---

## 🧪 Testing

```bash
# Run tests (when implemented)
npm run test

# Run E2E tests
npm run test:e2e

# Run accessibility tests
npm run test:a11y
```

---

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📧 Contact

- **Website**: [luxestore.vercel.app](https://luxestore.vercel.app)
- **Email**: hello@luxestore.com
- **Twitter**: [@luxestore](https://twitter.com/luxestore)

---

## 🙏 Acknowledgments

- Design inspiration: Apple, Shopify, Nike
- Icons: Lucide React
- Images: Unsplash
- Fonts: Google Fonts

---

**Built with ❤️ using Next.js 15 and Tailwind CSS**

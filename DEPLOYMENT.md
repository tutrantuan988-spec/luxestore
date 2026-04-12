# 🚀 LuxeStore Deployment Guide

Complete guide to deploy LuxeStore to production on Vercel.

---

## 📋 Pre-Deployment Checklist

### 1. Environment Variables
- [ ] Copy `.env.example` to `.env.local`
- [ ] Fill in all required environment variables
- [ ] Test locally with production environment variables

### 2. Code Quality
- [ ] Run `npm run lint` - No errors
- [ ] Run `npm run type-check` - No TypeScript errors
- [ ] Test all pages locally
- [ ] Test cart functionality
- [ ] Test checkout flow

### 3. Performance
- [ ] Images optimized (using Next.js Image)
- [ ] No console errors in production build
- [ ] Lighthouse score 90+ (run `npm run build` then test)

### 4. Content
- [ ] Update site metadata in `app/layout.tsx`
- [ ] Update README.md with your project details
- [ ] Add your own product images (replace Unsplash URLs)
- [ ] Update contact information in Footer

---

## 🌐 Deploy to Vercel (Recommended)

### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

```bash
# From the luxestore directory
cd luxestore

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Step 4: Configure Environment Variables

In Vercel Dashboard:
1. Go to your project
2. Settings → Environment Variables
3. Add all variables from `.env.example`
4. Redeploy to apply changes

---

## 🔧 Environment Variables Setup

### Required Variables

```env
# Site URL (update after first deploy)
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### Optional Variables

#### Supabase (for database features)
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Setup:**
1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings → API
4. Copy URL and anon key

#### Stripe (for payment processing)
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
```

**Setup:**
1. Create account at [stripe.com](https://stripe.com)
2. Get API keys from Dashboard → Developers → API keys
3. Set up webhook endpoint: `https://your-domain.vercel.app/api/webhooks/stripe`
4. Copy webhook secret

#### Analytics (optional)
```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Setup:**
1. Create Google Analytics 4 property
2. Copy Measurement ID
3. Add to environment variables

---

## 📦 Build for Production

### Local Production Build

```bash
# Build the application
npm run build

# Test production build locally
npm run start
```

### Build Output

```
Route (app)                              Size     First Load JS
┌ ○ /                                    5.2 kB         95.3 kB
├ ○ /checkout                            8.1 kB         98.2 kB
├ ○ /demo                                6.4 kB         96.5 kB
├ ○ /products                            4.8 kB         94.9 kB
└ ○ /products/[id]                       7.3 kB         97.4 kB

○  (Static)  prerendered as static content
```

---

## 🔍 Post-Deployment Verification

### 1. Smoke Tests

Visit these URLs and verify:
- [ ] Homepage loads correctly
- [ ] Product grid displays products
- [ ] Product detail page works
- [ ] Add to cart functionality
- [ ] Cart drawer opens and updates
- [ ] Checkout page loads
- [ ] Mobile responsive (test on real device)

### 2. Performance Tests

Run Lighthouse audit:
```bash
# Install Lighthouse CLI
npm i -g lighthouse

# Run audit
lighthouse https://your-domain.vercel.app --view
```

**Target Scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

### 3. Browser Testing

Test on:
- [ ] Chrome (latest)
- [ ] Safari (latest)
- [ ] Firefox (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

---

## 🌍 Custom Domain Setup

### Step 1: Add Domain in Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `luxestore.com`)
3. Follow DNS configuration instructions

### Step 2: Configure DNS

Add these records to your DNS provider:

**For root domain (luxestore.com):**
```
Type: A
Name: @
Value: 76.76.21.21
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### Step 3: Wait for Propagation

DNS changes can take 24-48 hours to propagate globally.

### Step 4: Update Environment Variables

```env
NEXT_PUBLIC_SITE_URL=https://luxestore.com
```

Redeploy after updating.

---

## 📧 Email Configuration (Optional)

### Using Resend

1. Sign up at [resend.com](https://resend.com)
2. Verify your domain
3. Get API key
4. Add to environment variables:

```env
RESEND_API_KEY=re_xxxxx
EMAIL_FROM=orders@luxestore.com
```

### Email Templates

Create email templates for:
- Order confirmation
- Shipping notification
- Order delivered

---

## 🔐 Security Best Practices

### 1. Environment Variables
- Never commit `.env.local` to git
- Use different keys for development and production
- Rotate API keys regularly

### 2. API Routes
- Validate all inputs
- Use rate limiting
- Implement CSRF protection

### 3. Stripe
- Use Stripe test mode in development
- Verify webhook signatures
- Handle errors gracefully

### 4. Content Security Policy

Add to `next.config.ts`:
```typescript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
      ],
    },
  ]
}
```

---

## 📊 Monitoring & Analytics

### Vercel Analytics

Enable in Vercel Dashboard:
1. Go to Analytics tab
2. Enable Web Analytics
3. View real-time metrics

### Error Tracking

Consider adding:
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Hotjar** - User behavior

---

## 🔄 Continuous Deployment

### Automatic Deployments

Vercel automatically deploys when you push to:
- `main` branch → Production
- Other branches → Preview deployments

### GitHub Integration

1. Connect GitHub repository
2. Configure build settings
3. Set up branch protection rules

---

## 🐛 Troubleshooting

### Build Fails

**Error: Module not found**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

**Error: Environment variable not found**
- Check Vercel dashboard environment variables
- Ensure variables are set for production environment
- Redeploy after adding variables

### Runtime Errors

**Images not loading**
- Check `next.config.ts` image domains
- Verify image URLs are accessible
- Check browser console for CORS errors

**Cart not persisting**
- Check localStorage is enabled
- Verify Zustand persist configuration
- Test in incognito mode

### Performance Issues

**Slow page loads**
- Enable Vercel Analytics
- Check bundle size with `npm run build`
- Optimize images (use WebP/AVIF)
- Enable caching headers

---

## 📈 Scaling Considerations

### Database
- Start with Supabase free tier
- Upgrade to Pro when needed ($25/month)
- Consider connection pooling for high traffic

### CDN
- Vercel includes global CDN
- Images automatically optimized
- Static assets cached at edge

### Caching
- Use ISR (Incremental Static Regeneration)
- Cache API responses
- Implement Redis for session storage

---

## 🎯 Launch Checklist

### Pre-Launch
- [ ] All features tested
- [ ] Performance optimized
- [ ] SEO metadata complete
- [ ] Analytics configured
- [ ] Error tracking setup
- [ ] Custom domain configured
- [ ] SSL certificate active

### Launch Day
- [ ] Deploy to production
- [ ] Verify all pages load
- [ ] Test checkout flow
- [ ] Monitor error logs
- [ ] Check analytics tracking

### Post-Launch
- [ ] Monitor performance metrics
- [ ] Collect user feedback
- [ ] Fix any reported issues
- [ ] Plan feature updates

---

## 📞 Support

### Vercel Support
- Documentation: [vercel.com/docs](https://vercel.com/docs)
- Community: [github.com/vercel/next.js/discussions](https://github.com/vercel/next.js/discussions)

### Next.js Support
- Documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Discord: [nextjs.org/discord](https://nextjs.org/discord)

---

**🎉 Congratulations on deploying LuxeStore!**

Your premium e-commerce store is now live and ready to serve customers worldwide.

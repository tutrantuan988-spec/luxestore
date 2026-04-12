# 🚀 DEPLOY LUXESTORE TO VERCEL - STEP BY STEP

## ⚡ QUICK DEPLOY (5 minutes)

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy from luxestore directory
```bash
cd luxestore
vercel
```

Follow prompts:
- Set up and deploy? **Y**
- Which scope? **Your account**
- Link to existing project? **N**
- What's your project's name? **luxestore** (or your choice)
- In which directory is your code located? **./**
- Want to override settings? **N**

### Step 4: Deploy to Production
```bash
vercel --prod
```

**Done!** Your site is live at: `https://luxestore-xxx.vercel.app`

---

## 🔧 ALTERNATIVE: Deploy via Vercel Dashboard

### Step 1: Create GitHub Repository

```bash
cd luxestore
git init
git add .
git commit -m "Initial commit - LuxeStore MVP"
```

Create repo on GitHub, then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/luxestore.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (or leave empty)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
5. Click "Deploy"

**Done!** Auto-deploys on every push to main.

---

## 🌍 CUSTOM DOMAIN (Optional)

### Step 1: Add Domain in Vercel
1. Go to Project Settings → Domains
2. Add your domain (e.g., `luxestore.com`)

### Step 2: Configure DNS
Add these records at your DNS provider:

**For root domain:**
```
Type: A
Name: @
Value: 76.76.21.21
```

**For www:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

Wait 24-48 hours for DNS propagation.

---

## ✅ POST-DEPLOYMENT CHECKLIST

After deployment, verify:
- [ ] Homepage loads correctly
- [ ] Product grid displays
- [ ] Product detail page works
- [ ] Add to cart functionality
- [ ] Cart drawer opens
- [ ] Checkout page loads
- [ ] Mobile responsive
- [ ] No console errors

---

## 🔥 NEXT STEPS AFTER DEPLOYMENT

1. **Get Production URL** → Share with stakeholders
2. **Setup Analytics** → Enable Vercel Analytics
3. **Add Real Data** → Setup Supabase production database
4. **Configure Stripe** → Add live API keys
5. **Monitor Performance** → Check Lighthouse scores

---

## 🐛 TROUBLESHOOTING

### Build Fails
```bash
# Test build locally first
npm run build

# If successful locally but fails on Vercel:
# - Check Node version (Vercel uses Node 18+)
# - Check environment variables
# - Check build logs in Vercel dashboard
```

### Images Not Loading
- Verify `next.config.ts` has correct image domains
- Check image URLs are accessible
- Verify HTTPS (not HTTP)

### 404 on Routes
- Ensure all pages are in `app/` directory
- Check file naming (page.tsx, not Page.tsx)
- Verify dynamic routes use [id] syntax

---

## 📊 MONITORING

### Vercel Analytics (Free)
1. Go to Analytics tab in Vercel dashboard
2. Enable Web Analytics
3. View real-time metrics

### Lighthouse Audit
```bash
npm i -g lighthouse
lighthouse https://your-site.vercel.app --view
```

Target scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

---

**🎉 Your LuxeStore is now LIVE!**

Next: Add real products, Stripe integration, and user authentication.

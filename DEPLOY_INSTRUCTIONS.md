# 🚀 HƯỚNG DẪN DEPLOY LUXESTORE - CHI TIẾT

## 📍 TRẠNG THÁI HIỆN TẠI

✅ **Dự án đã hoàn thành 100%**
- All 5 phases complete
- Production build successful
- Zero TypeScript errors
- Git repository initialized
- Code committed and ready

🔄 **Bước tiếp theo**: Push code lên GitHub và deploy lên Vercel

---

## 🎯 PHƯƠNG ÁN 1: DEPLOY QUA VERCEL CLI (NHANH NHẤT - 5 PHÚT)

### Bước 1: Cài Vercel CLI
```bash
npm i -g vercel
```

### Bước 2: Login vào Vercel
```bash
vercel login
```
- Chọn phương thức login (GitHub, GitLab, Email)
- Xác nhận trong email hoặc browser

### Bước 3: Deploy từ thư mục luxestore
```bash
cd luxestore
vercel
```

Trả lời các câu hỏi:
- **Set up and deploy?** → Nhấn `Y`
- **Which scope?** → Chọn account của bạn
- **Link to existing project?** → Nhấn `N`
- **What's your project's name?** → `luxestore` (hoặc tên bạn muốn)
- **In which directory is your code located?** → `./`
- **Want to override settings?** → Nhấn `N`

### Bước 4: Deploy lên Production
```bash
vercel --prod
```

**✅ XONG!** Website của bạn đã live tại: `https://luxestore-xxx.vercel.app`

---

## 🎯 PHƯƠNG ÁN 2: DEPLOY QUA VERCEL DASHBOARD (KHUYẾN NGHỊ)

### Bước 1: Tạo GitHub Repository

#### 1.1 Tạo repo trên GitHub
1. Vào [github.com](https://github.com)
2. Click nút **"New"** (góc trên bên phải)
3. Điền thông tin:
   - **Repository name**: `luxestore`
   - **Description**: `Premium e-commerce store built with Next.js 15, TypeScript, and Tailwind CSS`
   - **Visibility**: Public (hoặc Private nếu muốn)
   - **KHÔNG** check "Initialize with README" (vì đã có code)
4. Click **"Create repository"**

#### 1.2 Push code lên GitHub
Sau khi tạo repo, GitHub sẽ hiển thị hướng dẫn. Chạy lệnh sau trong thư mục `luxestore`:

```bash
# Đã có git init và commit rồi, chỉ cần:
git remote set-url origin https://github.com/YOUR_USERNAME/luxestore.git
git branch -M main
git push -u origin main
```

**Thay `YOUR_USERNAME` bằng username GitHub của bạn!**

### Bước 2: Deploy lên Vercel

#### 2.1 Đăng nhập Vercel
1. Vào [vercel.com](https://vercel.com)
2. Click **"Sign Up"** hoặc **"Login"**
3. Chọn **"Continue with GitHub"**
4. Authorize Vercel truy cập GitHub

#### 2.2 Import Project
1. Click **"Add New..."** → **"Project"**
2. Tìm repository `luxestore` trong danh sách
3. Click **"Import"**

#### 2.3 Configure Project
Vercel sẽ tự động detect Next.js. Kiểm tra:
- **Framework Preset**: Next.js ✅
- **Root Directory**: `./` (để trống)
- **Build Command**: `npm run build` ✅
- **Output Directory**: `.next` ✅
- **Install Command**: `npm install` ✅

#### 2.4 Environment Variables (Tùy chọn - cho sau)
Bỏ qua bước này lúc đầu. Sau khi deploy thành công, bạn có thể thêm:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_PUBLISHABLE_KEY`

#### 2.5 Deploy
1. Click **"Deploy"**
2. Đợi 2-3 phút (Vercel sẽ build và deploy)
3. Khi thấy 🎉 **"Congratulations!"** → XONG!

#### 2.6 Xem Website Live
- Click vào URL hiển thị (dạng `https://luxestore-xxx.vercel.app`)
- Website của bạn đã LIVE! 🚀

---

## 🌍 PHƯƠNG ÁN 3: THÊM CUSTOM DOMAIN (TÙY CHỌN)

### Bước 1: Mua Domain
- Namecheap, GoDaddy, Google Domains, etc.
- Ví dụ: `luxestore.com`

### Bước 2: Thêm Domain trong Vercel
1. Vào Project Settings → **Domains**
2. Click **"Add"**
3. Nhập domain của bạn (ví dụ: `luxestore.com`)
4. Click **"Add"**

### Bước 3: Cấu hình DNS
Vercel sẽ hiển thị hướng dẫn. Thêm records sau tại DNS provider:

**Cho root domain (luxestore.com):**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

**Cho www (www.luxestore.com):**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

### Bước 4: Đợi DNS Propagation
- Thường mất 5-30 phút
- Có thể lên đến 24-48 giờ
- Kiểm tra tại: [whatsmydns.net](https://www.whatsmydns.net)

---

## ✅ KIỂM TRA SAU KHI DEPLOY

### Checklist Cơ Bản
- [ ] Homepage load được
- [ ] Product grid hiển thị
- [ ] Product detail page hoạt động
- [ ] Add to cart functionality
- [ ] Cart drawer mở được
- [ ] Checkout page load được
- [ ] Mobile responsive
- [ ] Không có console errors

### Kiểm Tra Performance
```bash
# Cài Lighthouse CLI
npm i -g lighthouse

# Chạy audit
lighthouse https://your-site.vercel.app --view
```

**Target scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

---

## 🔥 SAU KHI DEPLOY THÀNH CÔNG

### 1. Enable Vercel Analytics (Miễn phí)
1. Vào Project → **Analytics** tab
2. Click **"Enable Web Analytics"**
3. Xem real-time metrics

### 2. Setup Monitoring
- **Vercel Logs**: Xem deployment logs
- **Vercel Speed Insights**: Monitor performance
- **Sentry** (optional): Error tracking

### 3. Chia sẻ với Stakeholders
- Copy production URL
- Share với team/clients
- Collect feedback

### 4. Next Steps (Phase 6 - Tùy chọn)
- [ ] Setup Supabase production database
- [ ] Add real products (thay mock data)
- [ ] Integrate Stripe live keys
- [ ] Add user authentication
- [ ] Build admin dashboard
- [ ] Setup email notifications
- [ ] Add analytics tracking

---

## 🐛 TROUBLESHOOTING

### Lỗi: "Build Failed"
**Nguyên nhân:** TypeScript errors hoặc missing dependencies

**Giải pháp:**
```bash
# Test build locally trước
cd luxestore
npm run build

# Nếu có lỗi, fix rồi commit lại
git add .
git commit -m "fix: Build errors"
git push
```

### Lỗi: "Images Not Loading"
**Nguyên nhân:** Image domains chưa được config

**Giải pháp:**
- Kiểm tra `next.config.ts` có `images.unsplash.com` trong `remotePatterns`
- Nếu dùng images từ domain khác, thêm vào config

### Lỗi: "404 on Routes"
**Nguyên nhân:** File naming hoặc routing issues

**Giải pháp:**
- Kiểm tra tất cả pages có file `page.tsx` (không phải `Page.tsx`)
- Dynamic routes dùng `[id]` syntax
- Verify trong `app/` directory

### Lỗi: "Environment Variables Not Working"
**Nguyên nhân:** Chưa set trong Vercel

**Giải pháp:**
1. Vào Project Settings → **Environment Variables**
2. Add từng variable (copy từ `.env.local`)
3. Click **"Save"**
4. **Redeploy** project (Deployments → ... → Redeploy)

---

## 📊 MONITORING & ANALYTICS

### Vercel Analytics (Built-in)
- **Web Analytics**: Pageviews, visitors, top pages
- **Speed Insights**: Core Web Vitals, performance metrics
- **Real-time**: Live visitor tracking

### Google Analytics (Optional)
1. Tạo GA4 property
2. Copy Measurement ID
3. Add vào `app/layout.tsx`:
```tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
```

### Sentry Error Tracking (Optional)
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

---

## 🎯 DEPLOYMENT CHECKLIST

### Pre-Deployment
- [x] Production build successful
- [x] Zero TypeScript errors
- [x] Zero console errors
- [x] All features tested locally
- [x] Git repository initialized
- [x] Code committed

### Deployment
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel project created
- [ ] Deployment successful
- [ ] Live site accessible

### Post-Deployment
- [ ] All pages load correctly
- [ ] Mobile responsive verified
- [ ] Performance audit passed
- [ ] Analytics enabled
- [ ] Monitoring setup
- [ ] Stakeholders notified

---

## 🚀 QUICK COMMANDS REFERENCE

```bash
# Test build locally
npm run build

# Start production server locally
npm start

# Deploy with Vercel CLI
vercel --prod

# Check git status
git status

# Push to GitHub
git push origin main

# View deployment logs
vercel logs

# Open project in Vercel dashboard
vercel open
```

---

## 📞 HỖ TRỢ

### Vercel Documentation
- [Next.js on Vercel](https://vercel.com/docs/frameworks/nextjs)
- [Deployment Guide](https://vercel.com/docs/deployments/overview)
- [Custom Domains](https://vercel.com/docs/custom-domains)

### Community
- [Vercel Discord](https://vercel.com/discord)
- [Next.js Discord](https://nextjs.org/discord)
- [GitHub Discussions](https://github.com/vercel/next.js/discussions)

---

## 🎉 CONGRATULATIONS!

Sau khi hoàn thành các bước trên, **LuxeStore** của bạn sẽ:
- ✅ Live trên internet
- ✅ Accessible từ bất kỳ đâu
- ✅ Auto-deploy khi push code mới
- ✅ SSL certificate tự động
- ✅ CDN global (fast worldwide)
- ✅ Monitoring & analytics

**Next:** Add real products, Stripe integration, và user authentication! 🚀

---

**Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS**

**Áp dụng Omega Intelligence + Omega Debug + 66 Design Systems**

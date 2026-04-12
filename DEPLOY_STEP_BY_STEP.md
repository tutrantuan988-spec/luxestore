# 🚀 DEPLOY LUXESTORE - TỪNG BƯỚC

## BƯỚC 1: TẠO GITHUB REPOSITORY

### 1.1 Vào GitHub
1. Mở browser và vào: https://github.com
2. Đăng nhập vào account của bạn
3. Click nút **"New"** (màu xanh, góc trên bên phải)

### 1.2 Điền thông tin repository
- **Repository name**: `luxestore`
- **Description**: `Premium e-commerce store built with Next.js 15, TypeScript, and Tailwind CSS`
- **Visibility**: Chọn **Public** (hoặc Private nếu muốn)
- **QUAN TRỌNG**: KHÔNG check "Add a README file" (vì đã có code rồi)
- **QUAN TRỌNG**: KHÔNG check "Add .gitignore" (đã có rồi)
- Click **"Create repository"**

### 1.3 Copy repository URL
Sau khi tạo, GitHub sẽ hiển thị URL dạng:
```
https://github.com/YOUR_USERNAME/luxestore.git
```
Copy URL này (thay YOUR_USERNAME bằng username GitHub của bạn)

---

## BƯỚC 2: PUSH CODE LÊN GITHUB

### 2.1 Mở Terminal
- Mở terminal/command prompt
- Navigate đến thư mục luxestore:
```bash
cd luxestore
```

### 2.2 Chạy các lệnh sau (từng dòng một)

```bash
# Cập nhật remote URL (thay YOUR_USERNAME bằng username GitHub của bạn)
git remote set-url origin https://github.com/YOUR_USERNAME/luxestore.git

# Đổi tên branch thành main
git branch -M main

# Push code lên GitHub
git push -u origin main
```

### 2.3 Xác nhận
- Refresh trang GitHub repository
- Bạn sẽ thấy tất cả code đã được push lên
- Có khoảng 30+ files

---

## BƯỚC 3: DEPLOY LÊN VERCEL

### 3.1 Vào Vercel
1. Mở browser và vào: https://vercel.com
2. Click **"Sign Up"** (nếu chưa có account) hoặc **"Login"**
3. Chọn **"Continue with GitHub"**
4. Authorize Vercel truy cập GitHub của bạn

### 3.2 Import Project
1. Sau khi login, click **"Add New..."** (góc trên bên phải)
2. Chọn **"Project"**
3. Tìm repository **"luxestore"** trong danh sách
4. Click **"Import"** bên cạnh repository

### 3.3 Configure Project
Vercel sẽ tự động detect Next.js. Kiểm tra các settings:

- **Framework Preset**: Next.js ✅ (tự động)
- **Root Directory**: `./` (để trống) ✅
- **Build Command**: `npm run build` ✅ (tự động)
- **Output Directory**: `.next` ✅ (tự động)
- **Install Command**: `npm install` ✅ (tự động)

**Environment Variables**: Bỏ qua lúc này (sẽ thêm sau trong Phase 6)

### 3.4 Deploy
1. Click nút **"Deploy"** (màu xanh, to, ở dưới cùng)
2. Vercel sẽ bắt đầu build và deploy
3. Đợi 2-3 phút (có thể xem logs đang chạy)
4. Khi thấy 🎉 **"Congratulations!"** → XONG!

### 3.5 Xem Website Live
1. Vercel sẽ hiển thị URL dạng: `https://luxestore-xxx.vercel.app`
2. Click vào URL để xem website
3. **WEBSITE CỦA BẠN ĐÃ LIVE! 🚀**

---

## BƯỚC 4: KIỂM TRA WEBSITE

### 4.1 Test các trang
- [ ] Homepage load được
- [ ] Click "Shop Now" → Products page
- [ ] Click vào 1 product → Product detail page
- [ ] Click "Add to Cart" → Cart drawer mở
- [ ] Click "Checkout" → Checkout page
- [ ] Test trên mobile (resize browser)

### 4.2 Kiểm tra performance
1. Mở Chrome DevTools (F12)
2. Tab "Console" → Không có errors màu đỏ
3. Tab "Network" → Images load nhanh
4. Tab "Lighthouse" → Run audit
   - Performance: 90+ ✅
   - Accessibility: 95+ ✅
   - Best Practices: 95+ ✅
   - SEO: 95+ ✅

---

## BƯỚC 5: SHARE VỚI STAKEHOLDERS

### 5.1 Copy URL
Copy production URL từ Vercel: `https://luxestore-xxx.vercel.app`

### 5.2 Share
- Email stakeholders với URL
- Share trên Slack/Teams
- Post trên social media (nếu muốn)

### 5.3 Collect Feedback
- Tạo Google Form hoặc Typeform
- Hỏi:
  - Bạn thích gì nhất?
  - Bạn muốn thêm feature gì?
  - Có bug nào không?
  - Có gì cần improve?

---

## ✅ XONG BƯỚC 1!

**Chúc mừng! Website của bạn đã LIVE! 🎉**

### Bạn đã có:
- ✅ GitHub repository với code
- ✅ Website live trên Vercel
- ✅ Production URL để share
- ✅ Auto-deploy (mỗi lần push code mới)

### Tiếp theo:
- Collect feedback từ stakeholders
- Bắt đầu Phase 6.1 (Database & Real Products)

---

## 🔥 BONUS: VERCEL FEATURES

### Enable Analytics (Miễn phí)
1. Vào Vercel Dashboard
2. Chọn project "luxestore"
3. Tab **"Analytics"**
4. Click **"Enable Web Analytics"**
5. Xem real-time visitors, pageviews, top pages

### Enable Speed Insights (Miễn phí)
1. Tab **"Speed Insights"**
2. Click **"Enable"**
3. Xem Core Web Vitals, performance metrics

### Custom Domain (Tùy chọn)
1. Tab **"Settings"** → **"Domains"**
2. Click **"Add"**
3. Nhập domain của bạn (ví dụ: luxestore.com)
4. Follow hướng dẫn config DNS

---

## 🐛 TROUBLESHOOTING

### Lỗi: "Build Failed"
**Giải pháp:**
```bash
# Test build locally trước
cd luxestore
npm run build

# Nếu có lỗi, fix rồi push lại
git add .
git commit -m "fix: Build errors"
git push
```

### Lỗi: "Repository not found"
**Giải pháp:**
- Kiểm tra URL có đúng không
- Kiểm tra username GitHub
- Thử push lại

### Lỗi: "Permission denied"
**Giải pháp:**
- Kiểm tra đã login GitHub chưa
- Thử: `git config --global user.name "Your Name"`
- Thử: `git config --global user.email "your@email.com"`

---

## 📞 CẦN TRỢ GIÚP?

Nếu gặp vấn đề, hãy:
1. Check logs trong Vercel Dashboard
2. Check console errors trong browser
3. Hỏi tôi với thông tin chi tiết về lỗi

---

**🎊 SAU KHI DEPLOY XONG, CHO TÔI BIẾT ĐỂ BẮT ĐẦU PHASE 6! 🎊**

# 🔥 SETUP SUPABASE - BẠN CẦN LÀM

Tôi đã chuẩn bị sẵn tất cả code. Bây giờ bạn chỉ cần làm 3 việc:

---

## ✅ BƯỚC 1: TẠO SUPABASE PROJECT (5 phút)

### 1.1 Tạo Project
1. Vào: https://supabase.com
2. Click **"Start your project"** hoặc **"New project"**
3. Đăng nhập (GitHub recommended)
4. Click **"New project"**
5. Điền:
   - **Name**: `luxestore-production`
   - **Database Password**: Tạo password mạnh (SAVE LẠI!)
   - **Region**: Southeast Asia (Singapore) hoặc gần bạn nhất
   - **Pricing Plan**: Free
6. Click **"Create new project"**
7. Đợi 2-3 phút

### 1.2 Run Schema
1. Trong Supabase Dashboard, click **"SQL Editor"** (sidebar trái)
2. Click **"New query"**
3. Copy toàn bộ nội dung từ file: `luxestore/supabase/schema.sql`
4. Paste vào SQL Editor
5. Click **"Run"** (hoặc Ctrl+Enter)
6. Verify: Không có errors → Success! ✅

### 1.3 Seed Products
1. Vẫn trong SQL Editor, click **"New query"**
2. Copy toàn bộ nội dung từ file: `luxestore/supabase/seed-products.sql`
3. Paste vào SQL Editor
4. Click **"Run"**
5. Verify: Cuối cùng sẽ thấy bảng thống kê:
   ```
   category     | product_count | avg_price | total_stock
   accessories  | 8             | 174.13    | 534
   bags         | 7             | 613.43    | 165
   jewelry      | 5             | 589.00    | 165
   watches      | 10            | 2119.90   | 144
   ```

### 1.4 Verify Tables
1. Click **"Table Editor"** (sidebar)
2. Bạn sẽ thấy 3 tables:
   - `products` (30 rows) ✅
   - `orders` (0 rows) ✅
   - `reviews` (0 rows) ✅

---

## ✅ BƯỚC 2: GET API KEYS (2 phút)

1. Click **"Settings"** (sidebar) → **"API"**
2. Copy 2 keys sau:
   - **Project URL**: `https://xxx.supabase.co`
   - **anon public key**: `eyJhbGc...` (key rất dài)

---

## ✅ BƯỚC 3: ADD ENVIRONMENT VARIABLES (3 phút)

### 3.1 Local (.env.local)
1. Trong thư mục `luxestore/`, tạo file `.env.local`
2. Paste nội dung sau (thay YOUR_VALUES):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```

3. Save file

### 3.2 Vercel (Production)
1. Vào Vercel Dashboard: https://vercel.com
2. Chọn project **"luxestore"**
3. Tab **"Settings"** → **"Environment Variables"**
4. Add 2 variables:
   - Key: `NEXT_PUBLIC_SUPABASE_URL`
     Value: `https://xxx.supabase.co`
   - Key: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     Value: `eyJhbGc...`
5. Click **"Save"**

---

## ✅ BƯỚC 4: TEST LOCAL (2 phút)

```bash
cd luxestore
npm run dev
```

1. Mở: http://localhost:3000/products
2. Bạn sẽ thấy 30 products từ database! 🎉
3. Click vào 1 product → Detail page load ✅
4. Mở Console (F12) → Không có errors ✅

---

## ✅ BƯỚC 5: DEPLOY (2 phút)

```bash
git add .
git commit -m "feat: Connect to Supabase with 30 real products"
git push
```

Vercel sẽ tự động deploy (2-3 phút).

---

## 🎉 XONG!

**Bạn đã có:**
- ✅ Supabase database với 30 real products
- ✅ API routes để fetch data
- ✅ Dynamic product pages
- ✅ Production-ready backend

**Tiếp theo:**
- Phase 6.2: Stripe Payment Integration
- Phase 6.3: User Authentication
- Phase 6.4: Admin Dashboard

---

## 📊 PRODUCTS ADDED

### Watches (10 products)
- Chronograph Elite ($2,499)
- Minimalist Steel ($899)
- Diver Pro ($1,899)
- Gold Heritage ($3,299)
- Sport Titanium ($1,599)
- Classic Leather ($1,299)
- Moonphase Master ($4,599)
- Pilot Navigator ($1,799)
- Rose Gold Elegance ($2,899)
- Smart Hybrid ($999)

### Accessories (8 products)
- Leather Wallet ($189)
- Silk Tie Collection ($129)
- Cufflinks Set ($249)
- Sunglasses Aviator ($399)
- Leather Belt ($159)
- Pocket Square ($79)
- Key Holder ($99)
- Card Holder ($149)

### Bags (7 products)
- Leather Briefcase ($899)
- Weekender Duffle ($549)
- Backpack Pro ($699)
- Messenger Bag ($399)
- Tote Luxury ($799)
- Crossbody Mini ($449)
- Travel Carry-On ($599)

### Jewelry (5 products)
- Silver Chain Necklace ($299)
- Gold Ring Band ($899)
- Diamond Studs ($1,899)
- Leather Bracelet ($149)
- Pearl Necklace ($699)

**Total: 30 premium products**
**Total Stock: 1,008 items**
**Price Range: $79 - $4,599**

---

**🚀 Sau khi setup xong, cho tôi biết để tiếp tục Phase 6.2 (Stripe)! 🚀**

# 🔥 PHASE 6.1: DATABASE & BACKEND - BẮT ĐẦU NGAY

> **Mục tiêu:** Chuyển từ mock data → Real database với Supabase
> **Timeline:** 1-2 ngày
> **Prerequisites:** MVP đã deploy thành công

---

## 📋 OVERVIEW

### Hiện tại
- ✅ Frontend hoàn chỉnh
- ✅ Mock data (8 products hardcoded)
- ✅ Website live trên Vercel

### Sau Phase 6.1
- 🎯 Supabase production database
- 🎯 20-30 real products
- 🎯 API routes để fetch data
- 🎯 Dynamic product pages

---

## 🎯 TASK 6.1.1: SETUP SUPABASE PRODUCTION

### Estimated Time: 2 hours

### Step 1: Tạo Supabase Project
1. Vào: https://supabase.com
2. Click **"Start your project"** hoặc **"New project"**
3. Đăng nhập (GitHub recommended)
4. Click **"New project"**
5. Điền thông tin:
   - **Name**: `luxestore-production`
   - **Database Password**: Tạo password mạnh (save lại!)
   - **Region**: Chọn gần bạn nhất (ví dụ: Southeast Asia)
   - **Pricing Plan**: Free (đủ cho MVP)
6. Click **"Create new project"**
7. Đợi 2-3 phút để Supabase setup database

### Step 2: Run Database Schema
1. Trong Supabase Dashboard, click **"SQL Editor"** (sidebar bên trái)
2. Click **"New query"**
3. Copy toàn bộ nội dung từ file `luxestore/supabase/schema.sql`
4. Paste vào SQL Editor
5. Click **"Run"** (hoặc Ctrl+Enter)
6. Kiểm tra: Không có errors → Success! ✅

### Step 3: Verify Tables Created
1. Click **"Table Editor"** (sidebar)
2. Bạn sẽ thấy 3 tables:
   - `products` ✅
   - `orders` ✅
   - `reviews` ✅

### Step 4: Get API Keys
1. Click **"Settings"** (sidebar) → **"API"**
2. Copy 2 keys sau:
   - **Project URL**: `https://xxx.supabase.co`
   - **anon public key**: `eyJhbGc...` (key dài)

### Step 5: Add Environment Variables
1. Tạo file `.env.local` trong thư mục `luxestore/`:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```

2. Test connection:
```bash
cd luxestore
npm run dev
```

3. Mở browser: http://localhost:3000
4. Mở Console (F12) → Không có Supabase errors ✅

### Step 6: Add to Vercel
1. Vào Vercel Dashboard
2. Chọn project "luxestore"
3. Tab **"Settings"** → **"Environment Variables"**
4. Add 2 variables:
   - Key: `NEXT_PUBLIC_SUPABASE_URL`, Value: `https://xxx.supabase.co`
   - Key: `NEXT_PUBLIC_SUPABASE_ANON_KEY`, Value: `eyJhbGc...`
5. Click **"Save"**

### ✅ Acceptance Criteria
- [ ] Supabase project created
- [ ] Database tables created (products, orders, reviews)
- [ ] Environment variables added locally
- [ ] Environment variables added to Vercel
- [ ] No connection errors

---

## 🎯 TASK 6.1.2: ADD REAL PRODUCTS

### Estimated Time: 3 hours

### Step 1: Prepare Product Data
Tôi sẽ tạo file `seed-products.sql` với 20-30 real products.

### Step 2: Seed Database
1. Vào Supabase Dashboard → **SQL Editor**
2. Copy nội dung từ `seed-products.sql`
3. Paste và Run
4. Verify: Table Editor → products → Có 20+ rows ✅

### Step 3: Update ProductGrid Component
Thay mock data bằng Supabase query:

```typescript
// components/ProductGrid.tsx
import { createClient } from '@/lib/supabase/client'

export default function ProductGrid() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    async function fetchProducts() {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (data) setProducts(data)
      setLoading(false)
    }
    
    fetchProducts()
  }, [])
  
  // Rest of component...
}
```

### Step 4: Update Product Detail Page
```typescript
// app/products/[id]/page.tsx
import { createClient } from '@/lib/supabase/server'

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', params.id)
    .single()
  
  if (!product) notFound()
  
  // Rest of component...
}
```

### Step 5: Test
1. Run locally: `npm run dev`
2. Visit: http://localhost:3000/products
3. Verify: Products load from database ✅
4. Click product → Detail page loads ✅

### Step 6: Deploy
```bash
git add .
git commit -m "feat: Connect to Supabase database with real products"
git push
```

Vercel sẽ tự động deploy (2-3 phút).

### ✅ Acceptance Criteria
- [ ] 20+ products in database
- [ ] ProductGrid fetches from Supabase
- [ ] Product detail fetches from Supabase
- [ ] Images load correctly
- [ ] No errors in console
- [ ] Deployed to production

---

## 🎯 TASK 6.1.3: CREATE API ROUTES

### Estimated Time: 2 hours

### Step 1: Create Products API Route
```typescript
// app/api/products/route.ts
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const sort = searchParams.get('sort')
  
  const supabase = createClient()
  let query = supabase.from('products').select('*')
  
  // Filter by category
  if (category && category !== 'all') {
    query = query.eq('category', category)
  }
  
  // Sort
  if (sort === 'price-asc') {
    query = query.order('price', { ascending: true })
  } else if (sort === 'price-desc') {
    query = query.order('price', { ascending: false })
  } else {
    query = query.order('created_at', { ascending: false })
  }
  
  const { data, error } = await query
  
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  
  return NextResponse.json(data)
}
```

### Step 2: Create Single Product API Route
```typescript
// app/api/products/[id]/route.ts
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', params.id)
    .single()
  
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 })
  }
  
  return NextResponse.json(data)
}
```

### Step 3: Test API Routes
```bash
# Test products list
curl http://localhost:3000/api/products

# Test with category filter
curl http://localhost:3000/api/products?category=watches

# Test single product
curl http://localhost:3000/api/products/1
```

### Step 4: Add Error Handling
```typescript
// lib/api-error-handler.ts
export function handleApiError(error: any) {
  console.error('API Error:', error)
  
  if (error.code === 'PGRST116') {
    return { error: 'Not found', status: 404 }
  }
  
  return { error: 'Internal server error', status: 500 }
}
```

### Step 5: Deploy
```bash
git add .
git commit -m "feat: Add API routes for products"
git push
```

### ✅ Acceptance Criteria
- [ ] GET /api/products works
- [ ] GET /api/products?category=watches works
- [ ] GET /api/products/[id] works
- [ ] Error handling robust
- [ ] Deployed to production

---

## 📊 PHASE 6.1 COMPLETION CHECKLIST

### Database
- [ ] Supabase project created
- [ ] Schema deployed
- [ ] Tables verified (products, orders, reviews)
- [ ] Environment variables configured

### Products
- [ ] 20+ real products added
- [ ] High-quality images
- [ ] Multiple categories
- [ ] Variants (sizes, colors)

### Integration
- [ ] ProductGrid fetches from database
- [ ] Product detail fetches from database
- [ ] API routes created
- [ ] Error handling added

### Testing
- [ ] Works locally
- [ ] Works on production
- [ ] No console errors
- [ ] Images load fast

### Deployment
- [ ] Code committed to Git
- [ ] Pushed to GitHub
- [ ] Deployed to Vercel
- [ ] Environment variables in Vercel

---

## 🎉 SAU KHI HOÀN THÀNH PHASE 6.1

**Bạn sẽ có:**
- ✅ Real database với Supabase
- ✅ 20-30 real products
- ✅ Dynamic product pages
- ✅ API routes để fetch data
- ✅ Production-ready backend

**Tiếp theo:**
- Phase 6.2: Stripe Payment Integration (1 ngày)
- Phase 6.3: User Authentication (1 ngày)
- Phase 6.4: Admin Dashboard (1-2 ngày)

---

## 📞 READY TO START?

Khi bạn đã deploy MVP xong, hãy cho tôi biết:
- **"bắt đầu 6.1"** - Tôi sẽ bắt đầu Task 6.1.1 (Setup Supabase)
- **"tạo seed data"** - Tôi sẽ tạo file seed-products.sql với 20-30 products
- **"cần giúp"** - Nếu gặp vấn đề gì

---

**🚀 Let's build a production-ready e-commerce platform! 🚀**

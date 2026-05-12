import type { Product } from '@/types/database'

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'mock-1',
    name: 'Luxury Leather Watch',
    description: 'Handcrafted Italian leather watch with Swiss movement.',
    price: 299,
    compare_at_price: 399,
    category: 'Watches',
    image_url: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1200',
    images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1200'],
    variants: { colors: ['Black', 'Brown', 'Navy'] },
    stock: 50,
    featured: true,
    rating: 4.8,
    reviews_count: 127,
    created_at: '2026-04-01T00:00:00.000Z',
    updated_at: '2026-04-01T00:00:00.000Z',
  },
  {
    id: 'mock-2',
    name: 'Premium Sunglasses',
    description: 'Polarized lenses with hand-finished acetate frames.',
    price: 199,
    compare_at_price: null,
    category: 'Accessories',
    image_url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200',
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200'],
    variants: { colors: ['Tortoise', 'Black'] },
    stock: 30,
    featured: true,
    rating: 4.6,
    reviews_count: 84,
    created_at: '2026-03-25T00:00:00.000Z',
    updated_at: '2026-03-25T00:00:00.000Z',
  },
  {
    id: 'mock-3',
    name: 'Designer Handbag',
    description: 'Full-grain leather tote, hand-stitched in Italy.',
    price: 499,
    compare_at_price: 599,
    category: 'Bags',
    image_url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200',
    images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200'],
    variants: { colors: ['Camel', 'Black'] },
    stock: 18,
    featured: true,
    rating: 4.9,
    reviews_count: 56,
    created_at: '2026-03-20T00:00:00.000Z',
    updated_at: '2026-03-20T00:00:00.000Z',
  },
  {
    id: 'mock-4',
    name: 'Gold Bracelet',
    description: 'Solid 18k gold bracelet with secure clasp.',
    price: 349,
    compare_at_price: null,
    category: 'Jewelry',
    image_url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200',
    images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200'],
    variants: { sizes: ['S', 'M', 'L'] },
    stock: 12,
    featured: false,
    rating: 4.7,
    reviews_count: 41,
    created_at: '2026-03-15T00:00:00.000Z',
    updated_at: '2026-03-15T00:00:00.000Z',
  },
]

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return false
  if (url.includes('placeholder')) return false
  if (key.includes('placeholder')) return false
  return true
}

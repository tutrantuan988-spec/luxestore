import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { MOCK_PRODUCTS, isSupabaseConfigured } from '@/lib/mock-products'
import type { Product } from '@/types/database'

function applyFilters(
  products: Product[],
  category: string | null,
  sort: string | null,
  featured: string | null,
): Product[] {
  let result = [...products]
  if (category && category !== 'all') {
    result = result.filter((p) => p.category.toLowerCase() === category.toLowerCase())
  }
  if (featured === 'true') {
    result = result.filter((p) => p.featured)
  }
  if (sort === 'price-asc') {
    result.sort((a, b) => a.price - b.price)
  } else if (sort === 'price-desc') {
    result.sort((a, b) => b.price - a.price)
  } else if (sort === 'newest') {
    result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  } else {
    result.sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })
  }
  return result
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const sort = searchParams.get('sort')
  const featured = searchParams.get('featured')

  if (!isSupabaseConfigured()) {
    return NextResponse.json(applyFilters(MOCK_PRODUCTS, category, sort, featured))
  }

  try {
    const supabase = await createClient()
    let query = supabase.from('products').select('*')

    if (category && category !== 'all') {
      query = query.eq('category', category)
    }
    if (featured === 'true') {
      query = query.eq('featured', true)
    }
    if (sort === 'price-asc') {
      query = query.order('price', { ascending: true })
    } else if (sort === 'price-desc') {
      query = query.order('price', { ascending: false })
    } else if (sort === 'newest') {
      query = query.order('created_at', { ascending: false })
    } else {
      query = query.order('featured', { ascending: false }).order('created_at', { ascending: false })
    }

    const { data, error } = await query

    if (error) {
      console.error('Supabase error, falling back to mock data:', error)
      return NextResponse.json(applyFilters(MOCK_PRODUCTS, category, sort, featured))
    }

    return NextResponse.json(data ?? [])
  } catch (error) {
    console.error('API error, falling back to mock data:', error)
    return NextResponse.json(applyFilters(MOCK_PRODUCTS, category, sort, featured))
  }
}

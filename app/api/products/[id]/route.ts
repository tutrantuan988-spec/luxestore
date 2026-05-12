import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { MOCK_PRODUCTS, isSupabaseConfigured } from '@/lib/mock-products'

type RouteContext = {
  params: Promise<{ id: string }>
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params

  if (!isSupabaseConfigured()) {
    const product = MOCK_PRODUCTS.find((p) => p.id === id)
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    return NextResponse.json(product)
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 })
      }
      console.error('Supabase error, falling back to mock data:', error)
      const product = MOCK_PRODUCTS.find((p) => p.id === id)
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 })
      }
      return NextResponse.json(product)
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('API error, falling back to mock data:', error)
    const product = MOCK_PRODUCTS.find((p) => p.id === id)
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    return NextResponse.json(product)
  }
}

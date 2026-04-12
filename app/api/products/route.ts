import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const sort = searchParams.get('sort')
    const featured = searchParams.get('featured')
    
    const supabase = await createClient()
    let query = supabase.from('products').select('*')
    
    // Filter by category
    if (category && category !== 'all') {
      query = query.eq('category', category)
    }
    
    // Filter by featured
    if (featured === 'true') {
      query = query.eq('featured', true)
    }
    
    // Sort
    if (sort === 'price-asc') {
      query = query.order('price', { ascending: true })
    } else if (sort === 'price-desc') {
      query = query.order('price', { ascending: false })
    } else if (sort === 'newest') {
      query = query.order('created_at', { ascending: false })
    } else {
      // Default: featured first, then by created_at
      query = query.order('featured', { ascending: false }).order('created_at', { ascending: false })
    }
    
    const { data, error } = await query
    
    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json(data || [])
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

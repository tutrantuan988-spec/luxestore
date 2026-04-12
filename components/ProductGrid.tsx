'use client'

import { useState, useEffect } from 'react'
import ProductCard from './ui/ProductCard'
import Select from './ui/Select'
import type { Product } from '@/types/database'

interface ProductGridProps {
  initialProducts?: Product[]
}

// Mock products for demo (will be replaced with Supabase data)
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Luxury Leather Watch',
    description: 'Handcrafted Italian leather with Swiss movement',
    price: 299.00,
    compare_at_price: 399.00,
    category: 'Watches',
    images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800'],
    variants: { colors: ['Black', 'Brown'], sizes: ['One Size'] },
    stock: 50,
    featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Premium Sunglasses',
    description: 'UV400 protection with polarized lenses',
    price: 199.00,
    compare_at_price: null,
    category: 'Accessories',
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800'],
    variants: { colors: ['Black', 'Tortoise'], sizes: ['One Size'] },
    stock: 30,
    featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Designer Handbag',
    description: 'Genuine leather with gold hardware',
    price: 499.00,
    compare_at_price: 599.00,
    category: 'Bags',
    images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800'],
    variants: { colors: ['Black', 'Tan', 'Navy'], sizes: ['One Size'] },
    stock: 15,
    featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Silk Scarf',
    description: '100% pure silk with hand-rolled edges',
    price: 89.00,
    compare_at_price: null,
    category: 'Accessories',
    images: ['https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800'],
    variants: { colors: ['Red', 'Blue', 'Gold'], sizes: ['One Size'] },
    stock: 40,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '5',
    name: 'Leather Wallet',
    description: 'Full-grain leather with RFID protection',
    price: 79.00,
    compare_at_price: 99.00,
    category: 'Accessories',
    images: ['https://images.unsplash.com/photo-1627123424574-724758594e93?w=800'],
    variants: { colors: ['Black', 'Brown'], sizes: ['One Size'] },
    stock: 60,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '6',
    name: 'Cashmere Sweater',
    description: '100% pure cashmere, ultra-soft',
    price: 299.00,
    compare_at_price: null,
    category: 'Clothing',
    images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800'],
    variants: { colors: ['Beige', 'Navy', 'Gray'], sizes: ['S', 'M', 'L', 'XL'] },
    stock: 25,
    featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '7',
    name: 'Leather Belt',
    description: 'Italian leather with brass buckle',
    price: 69.00,
    compare_at_price: null,
    category: 'Accessories',
    images: ['https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=800'],
    variants: { colors: ['Black', 'Brown'], sizes: ['S', 'M', 'L'] },
    stock: 45,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '8',
    name: 'Gold Bracelet',
    description: '18K gold plated, adjustable',
    price: 149.00,
    compare_at_price: 199.00,
    category: 'Jewelry',
    images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800'],
    variants: { colors: ['Gold'], sizes: ['One Size'] },
    stock: 20,
    featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

export default function ProductGrid({ initialProducts }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts || MOCK_PRODUCTS)
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('featured')
  const [loading, setLoading] = useState(false)

  // Get unique categories
  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))]

  // Filter and sort products
  useEffect(() => {
    setLoading(true)
    
    let filtered = [...products]

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    // Sort
    switch (sortBy) {
      case 'featured':
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
        break
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        break
    }

    setTimeout(() => {
      setFilteredProducts(filtered)
      setLoading(false)
    }, 300)
  }, [selectedCategory, sortBy, products])

  return (
    <div>
      {/* Filters & Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 items-start md:items-center justify-between">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === category
                  ? 'bg-black text-white'
                  : 'bg-white text-black border-2 border-black hover:bg-black hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="w-full md:w-64">
          <Select
            label=""
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { value: 'featured', label: 'Featured' },
              { value: 'newest', label: 'Newest' },
              { value: 'price-low', label: 'Price: Low to High' },
              { value: 'price-high', label: 'Price: High to Low' }
            ]}
          />
        </div>
      </div>

      {/* Results Count */}
      <p className="text-gray-600 mb-6">
        Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
      </p>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-100 animate-pulse">
              <div className="aspect-[3/4] bg-gray-200" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-6 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-2xl text-gray-400 mb-4">No products found</p>
          <button
            onClick={() => setSelectedCategory('all')}
            className="text-gold hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}

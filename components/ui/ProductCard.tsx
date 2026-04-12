'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import type { Product } from '@/types/database'
import { useCartStore } from '@/store/cart'
import { useToast } from '@/components/ToastProvider'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const addItem = useCartStore((state) => state.addItem)
  const { showToast } = useToast()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image_url || product.images?.[0] || '/placeholder.jpg',
      variant: product.variants?.colors?.[0] || ''
    })
    showToast(`${product.name} added to cart!`, 'success', 2000)
  }

  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block bg-white border border-gray-100 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 hover:border-gold"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <Image
          src={product.image_url || product.images?.[0] || '/placeholder.jpg'}
          alt={product.name}
          fill
          className={`object-cover transition-transform duration-500 ${
            isHovered ? 'scale-105' : 'scale-100'
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        
        {/* Quick View Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <button
            onClick={handleAddToCart}
            className="bg-gold text-black px-6 py-3 font-semibold flex items-center gap-2 hover:bg-opacity-90 transition-all transform translate-y-2 group-hover:translate-y-0"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
        </div>

        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-4 right-4 bg-error text-white px-3 py-1 text-sm font-semibold">
            SALE
          </div>
        )}

        {/* Stock Badge */}
        {product.stock === 0 && (
          <div className="absolute top-4 left-4 bg-gray-900 text-white px-3 py-1 text-sm font-semibold">
            OUT OF STOCK
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-lg text-charcoal mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-black">
            ${product.price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-500 line-through">
              ${product.compare_at_price?.toFixed(2)}
            </span>
          )}
        </div>

        {product.category && (
          <p className="text-sm text-gray-600 mt-2 uppercase tracking-wide">
            {product.category}
          </p>
        )}
      </div>
    </Link>
  )
}

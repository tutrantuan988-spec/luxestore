'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Minus, Plus, Star, Truck, RefreshCw, Shield } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useCartStore } from '@/store/cart'
import type { Product } from '@/types/database'

// Mock product data (will be replaced with Supabase fetch)
const MOCK_PRODUCT: Product = {
  id: '1',
  name: 'Luxury Leather Watch',
  description: 'Handcrafted Italian leather watch with Swiss movement. Each piece is meticulously crafted by master artisans, combining traditional watchmaking techniques with modern design aesthetics. The genuine Italian leather strap ages beautifully over time, developing a unique patina that tells your story.',
  price: 299.00,
  compare_at_price: 399.00,
  category: 'Watches',
  image_url: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1200',
  images: [
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1200',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=1200',
    'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=1200',
    'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=1200'
  ],
  variants: {
    colors: ['Black', 'Brown', 'Navy'],
    sizes: ['One Size']
  },
  stock: 50,
  featured: true,
  rating: 4.8,
  reviews_count: 127,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
}

const MOCK_REVIEWS = [
  {
    id: '1',
    author: 'Sarah M.',
    rating: 5,
    date: '2026-03-15',
    comment: 'Absolutely stunning watch! The leather quality is exceptional and the craftsmanship is evident in every detail.',
    verified: true
  },
  {
    id: '2',
    author: 'James K.',
    rating: 5,
    date: '2026-03-10',
    comment: 'Worth every penny. The watch looks even better in person. Highly recommend!',
    verified: true
  },
  {
    id: '3',
    author: 'Emily R.',
    rating: 4,
    date: '2026-03-05',
    comment: 'Beautiful watch, though it took a few days to break in the leather strap. Overall very satisfied.',
    verified: true
  }
]

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  use(params)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState('Black')
  const [quantity, setQuantity] = useState(1)
  const [activeAccordion, setActiveAccordion] = useState<string | null>('details')

  const addItem = useCartStore((state) => state.addItem)
  const [addedToCart, setAddedToCart] = useState(false)

  // In real app, fetch product by params id
  const product = MOCK_PRODUCT

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? (product.images?.length || 1) - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === (product.images?.length || 1) - 1 ? 0 : prev + 1))
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || product.image_url || '',
      quantity: quantity,
      variant: selectedColor
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const toggleAccordion = (section: string) => {
    setActiveAccordion(activeAccordion === section ? null : section)
  }

  const averageRating = MOCK_REVIEWS.reduce((acc, r) => acc + r.rating, 0) / MOCK_REVIEWS.length

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="container mx-auto px-6 py-6">
        <nav className="text-sm text-gray-600">
          <Link href="/" className="hover:text-gold">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-gold">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-black">{product.name}</span>
        </nav>
      </div>

      {/* Product Section */}
      <div className="container mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <div className="relative aspect-square bg-off-white mb-4 overflow-hidden group">
              <Image
                src={product.images?.[currentImageIndex] || product.image_url || ''}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              
              {/* Navigation Arrows */}
              {(product.images?.length || 0) > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Sale Badge */}
              {product.compare_at_price && (
                <div className="absolute top-4 right-4 bg-gold text-black px-4 py-2 font-semibold">
                  SALE
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {product.images?.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative aspect-square bg-off-white overflow-hidden border-2 transition-all ${
                    index === currentImageIndex ? 'border-black' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(averageRating) ? 'fill-gold text-gold' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600">
                {averageRating.toFixed(1)} ({MOCK_REVIEWS.length} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold">${product.price.toFixed(2)}</span>
              {product.compare_at_price && (
                <span className="text-2xl text-gray-400 line-through">
                  ${product.compare_at_price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Color Selector */}
            {product.variants?.colors && product.variants.colors.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-semibold uppercase tracking-wider mb-3">
                  Color: {selectedColor}
                </label>
                <div className="flex gap-3">
                  {product.variants.colors.map((color: string) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-3 border-2 font-semibold transition-all ${
                        selectedColor === color
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 hover:border-black'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-semibold uppercase tracking-wider mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-black">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="px-6 py-3 font-semibold min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-3 hover:bg-gray-100 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-gray-600">
                  {product.stock} in stock
                </span>
              </div>
            </div>

            {/* Add to Cart */}
            <Button
              variant="primary"
              onClick={handleAddToCart}
              className="w-full mb-4 text-lg py-4"
            >
              {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
            </Button>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-gray-200 mb-8">
              <div className="text-center">
                <Truck className="w-8 h-8 mx-auto mb-2 text-gold" />
                <p className="text-xs font-semibold">Free Shipping</p>
                <p className="text-xs text-gray-600">Over $100</p>
              </div>
              <div className="text-center">
                <RefreshCw className="w-8 h-8 mx-auto mb-2 text-gold" />
                <p className="text-xs font-semibold">Easy Returns</p>
                <p className="text-xs text-gray-600">30 Days</p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 mx-auto mb-2 text-gold" />
                <p className="text-xs font-semibold">Secure Payment</p>
                <p className="text-xs text-gray-600">SSL Encrypted</p>
              </div>
            </div>

            {/* Accordions */}
            <div className="space-y-4">
              {/* Details */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleAccordion('details')}
                  className="w-full flex justify-between items-center py-4 text-left font-semibold"
                >
                  <span>Product Details</span>
                  <Plus className={`w-5 h-5 transition-transform ${activeAccordion === 'details' ? 'rotate-45' : ''}`} />
                </button>
                {activeAccordion === 'details' && (
                  <div className="pb-4 text-gray-700 space-y-2">
                    <p>• Genuine Italian leather strap</p>
                    <p>• Swiss quartz movement</p>
                    <p>• Water resistant up to 50m</p>
                    <p>• Scratch-resistant sapphire crystal</p>
                    <p>• 2-year warranty included</p>
                  </div>
                )}
              </div>

              {/* Shipping */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full flex justify-between items-center py-4 text-left font-semibold"
                >
                  <span>Shipping & Returns</span>
                  <Plus className={`w-5 h-5 transition-transform ${activeAccordion === 'shipping' ? 'rotate-45' : ''}`} />
                </button>
                {activeAccordion === 'shipping' && (
                  <div className="pb-4 text-gray-700 space-y-2">
                    <p>• Free standard shipping on orders over $100</p>
                    <p>• Express shipping available (2-3 business days)</p>
                    <p>• 30-day return policy</p>
                    <p>• Items must be unworn and in original packaging</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold mb-8">Customer Reviews</h2>
          <div className="space-y-6">
            {MOCK_REVIEWS.map((review) => (
              <div key={review.id} className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? 'fill-gold text-gold' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold">{review.author}</span>
                  {review.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      Verified Purchase
                    </span>
                  )}
                  <span className="text-sm text-gray-500">{review.date}</span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

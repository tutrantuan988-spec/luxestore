'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import Button from './ui/Button'

interface HeroProduct {
  id: string
  name: string
  tagline: string
  image: string
  price: number
}

const FEATURED_PRODUCTS: HeroProduct[] = [
  {
    id: '1',
    name: 'Luxury Leather Watch',
    tagline: 'Timeless Elegance',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1920&q=80',
    price: 299
  },
  {
    id: '2',
    name: 'Premium Sunglasses',
    tagline: 'Sophisticated Style',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1920&q=80',
    price: 199
  },
  {
    id: '3',
    name: 'Designer Handbag',
    tagline: 'Crafted Perfection',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1920&q=80',
    price: 499
  }
]

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % FEATURED_PRODUCTS.length)
        setIsTransitioning(false)
      }, 300)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const currentProduct = FEATURED_PRODUCTS[currentIndex]

  const scrollToProducts = () => {
    const productsSection = document.getElementById('products')
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative h-screen w-full bg-black overflow-hidden">
      {/* Background Image */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <Image
          src={currentProduct.image}
          alt={currentProduct.name}
          fill
          className="object-cover"
          priority={currentIndex === 0}
          quality={85}
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAA8A/9k="
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <div
          className={`transition-all duration-500 ${
            isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          {/* Tagline */}
          <p className="text-gold text-sm md:text-base font-semibold uppercase tracking-wider mb-4">
            {currentProduct.tagline}
          </p>

          {/* Headline with Gradient */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-white via-gray-100 to-gold bg-clip-text text-transparent">
              {currentProduct.name}
            </span>
          </h1>

          {/* Description */}
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Discover luxury that transcends time. Handcrafted with precision, designed for those who appreciate the finer things.
          </p>

          {/* Price */}
          <p className="text-white text-3xl md:text-4xl font-bold mb-8">
            ${currentProduct.price}
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" onClick={() => window.location.href = '/products'}>
              Shop Now
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.location.href = `/products/${currentProduct.id}`}
            >
              View Details
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToProducts}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors group"
          aria-label="Scroll to products"
        >
          <span className="text-sm uppercase tracking-wider">Explore</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-2">
          {FEATURED_PRODUCTS.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsTransitioning(true)
                setTimeout(() => {
                  setCurrentIndex(index)
                  setIsTransitioning(false)
                }, 300)
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-gold w-8'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Mobile Responsive Adjustments */}
      <style jsx>{`
        @media (max-width: 768px) {
          h1 {
            font-size: 2.5rem;
            line-height: 1.1;
          }
        }
      `}</style>
    </section>
  )
}

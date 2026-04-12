'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import Modal from '@/components/ui/Modal'
import Drawer from '@/components/ui/Drawer'
import ProductCard from '@/components/ui/ProductCard'
import type { Product } from '@/types/database'

export default function DemoPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const demoProduct: Product = {
    id: '1',
    name: 'Luxury Leather Watch',
    description: 'Handcrafted Italian leather watch with Swiss movement',
    price: 299.00,
    compare_at_price: 399.00,
    category: 'Watches',
    images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800'],
    image_url: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
    variants: {},
    stock: 50,
    featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }

  const handleLoadingDemo = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-display font-bold mb-4">
          Component <span className="text-gold">Showcase</span>
        </h1>
        <p className="text-xl text-gray-600 mb-12">
          Phase 2 Complete - All core components built with DESIGN.md specs
        </p>

        {/* Buttons */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="primary" loading={loading} onClick={handleLoadingDemo}>
              {loading ? 'Loading...' : 'Click to Load'}
            </Button>
            <Button variant="primary" disabled>Disabled Button</Button>
          </div>
        </section>

        {/* Inputs */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Form Inputs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            <Input label="Email" type="email" placeholder="your@email.com" required />
            <Input label="Password" type="password" placeholder="••••••••" />
            <Input label="With Error" error="This field is required" />
            <Select
              label="Country"
              options={[
                { value: '', label: 'Select a country' },
                { value: 'us', label: 'United States' },
                { value: 'uk', label: 'United Kingdom' },
                { value: 'vn', label: 'Vietnam' }
              ]}
            />
            <div className="md:col-span-2">
              <Textarea label="Message" placeholder="Your message here..." />
            </div>
          </div>
        </section>

        {/* Modal & Drawer */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Modal & Drawer</h2>
          <div className="flex gap-4">
            <Button variant="primary" onClick={() => setIsModalOpen(true)}>
              Open Modal
            </Button>
            <Button variant="secondary" onClick={() => setIsDrawerOpen(true)}>
              Open Drawer
            </Button>
          </div>

          <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Modal Title">
            <p className="text-gray-600 mb-4">
              This is a modal with smooth animations and backdrop blur. Press ESC or click outside to close.
            </p>
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>
              Close Modal
            </Button>
          </Modal>

          <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Shopping Cart">
            <p className="text-gray-600 mb-4">
              This is a drawer that slides from the right. Perfect for shopping carts!
            </p>
            <Button variant="primary" onClick={() => setIsDrawerOpen(false)}>
              Close Drawer
            </Button>
          </Drawer>
        </section>

        {/* Product Card */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Product Card</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProductCard product={demoProduct} />
            <ProductCard product={{ ...demoProduct, compare_at_price: null }} />
            <ProductCard product={{ ...demoProduct, stock: 0 }} />
            <ProductCard product={demoProduct} />
          </div>
        </section>

        {/* Status */}
        <section className="bg-white p-8 border-2 border-gold">
          <h2 className="text-2xl font-bold mb-4">✅ Phase 2 Complete!</h2>
          <ul className="space-y-2 text-gray-700">
            <li>✅ Button component (3 variants + loading + disabled)</li>
            <li>✅ Input component (with label + error states)</li>
            <li>✅ Select component (with chevron icon)</li>
            <li>✅ Textarea component</li>
            <li>✅ Modal component (with animations + ESC key)</li>
            <li>✅ Drawer component (slide from right)</li>
            <li>✅ ProductCard component (hover effects + quick add)</li>
          </ul>
          <div className="mt-6">
            <Button variant="primary" onClick={() => window.location.href = '/'}>
              Back to Home
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}

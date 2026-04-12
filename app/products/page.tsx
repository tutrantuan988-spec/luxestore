import ProductGrid from '@/components/ProductGrid'

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-off-white">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold mb-4 text-center">
          Our <span className="text-gold">Collection</span>
        </h1>
        <p className="text-center text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
          Browse our curated selection of premium products
        </p>
        
        <ProductGrid />
      </div>
    </div>
  )
}

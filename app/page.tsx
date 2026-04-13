import Hero from '@/components/Hero'
import ProductGrid from '@/components/ProductGrid'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Products Section */}
      <section id="products" className="py-24 bg-off-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Featured <span className="text-gold">Collection</span>
          </h2>
          <p className="text-center text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
            Discover our curated selection of premium products
          </p>
          
          <ProductGrid />
        </div>
      </section>
    </div>
  )
}

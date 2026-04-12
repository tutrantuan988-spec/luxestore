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

      {/* Progress Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Build Progress</h2>
            
            <div className="space-y-6">
              {/* Phase 1 */}
              <div className="bg-off-white p-6 border-l-4 border-gold">
                <h3 className="text-2xl font-semibold mb-2">✅ Phase 1: Foundation Setup</h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• Next.js 15 + TypeScript + Tailwind CSS</li>
                  <li>• Design System (Luxury Minimalism)</li>
                  <li>• Supabase Configuration</li>
                  <li>• Header + Footer + Cart Store</li>
                </ul>
              </div>

              {/* Phase 2 */}
              <div className="bg-off-white p-6 border-l-4 border-gold">
                <h3 className="text-2xl font-semibold mb-2">✅ Phase 2: Core Components</h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• Button (3 variants + loading)</li>
                  <li>• Input, Select, Textarea</li>
                  <li>• Modal & Drawer (with animations)</li>
                  <li>• ProductCard (hover effects)</li>
                </ul>
              </div>

              {/* Phase 3 */}
              <div className="bg-off-white p-6 border-l-4 border-gold">
                <h3 className="text-2xl font-semibold mb-2">✅ Phase 3: Features Complete!</h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• ✅ Hero Section with auto-rotate</li>
                  <li>• ✅ Product Grid with filters & sorting</li>
                  <li>• ✅ Product Detail Page</li>
                  <li>• ✅ Shopping Cart Drawer</li>
                  <li>• ✅ Checkout Flow</li>
                </ul>
              </div>

              {/* Phase 4 */}
              <div className="bg-off-white p-6 border-l-4 border-gold">
                <h3 className="text-2xl font-semibold mb-2">🔄 Phase 4: Testing & Polish (In Progress)</h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• ✅ Performance optimization (AVIF/WebP, lazy loading)</li>
                  <li>• ✅ TypeScript (zero errors)</li>
                  <li>• ⏳ Cross-browser testing</li>
                  <li>• ⏳ Accessibility audit</li>
                </ul>
              </div>

              {/* Phase 5 */}
              <div className="bg-gray-100 p-6 border-l-4 border-gray-300">
                <h3 className="text-2xl font-semibold mb-2 text-gray-500">⏳ Phase 5: Deployment (Next)</h3>
                <ul className="text-gray-500 space-y-1">
                  <li>• Deploy to Vercel</li>
                  <li>• Configure environment variables</li>
                  <li>• Test live site</li>
                  <li>• Monitor performance</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 text-center">
              <a href="/demo" className="bg-gold text-black px-8 py-4 font-semibold text-lg hover:bg-opacity-90 transition-all hover:-translate-y-1 shadow-button-hover inline-block">
                View Component Demo →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-off-white">
      {/* Hero */}
      <section className="bg-black text-white py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            About <span className="text-gold">LuxeStore</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Curating the finest luxury products since 2024
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                LuxeStore was founded with a simple mission: to bring the world&apos;s finest luxury products
                to discerning customers who appreciate quality, design, and craftsmanship. We believe that
                luxury is not just about price—it&apos;s about the experience, the attention to detail, and the
                story behind each piece.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">Our Philosophy</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Every product in our collection is carefully selected by our team of experts. We partner 
                with renowned brands and emerging designers who share our commitment to excellence. From 
                timeless watches to elegant accessories, each item tells a story of passion and precision.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">Our Promise</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                We are committed to providing an exceptional shopping experience. From the moment you 
                browse our collection to the day your purchase arrives, we ensure every detail is perfect. 
                Our customer service team is always ready to assist you in finding the perfect piece.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">100%</div>
                <div className="text-gray-600">Authentic Products</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">24/7</div>
                <div className="text-gray-600">Customer Support</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">30 Days</div>
                <div className="text-gray-600">Return Policy</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

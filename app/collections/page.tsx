import Link from 'next/link'
import Image from 'next/image'

const collections = [
  {
    name: 'Watches',
    slug: 'watches',
    description: 'Timeless elegance on your wrist',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    count: 10
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    description: 'Complete your look with premium details',
    image: 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=800&q=80',
    count: 8
  },
  {
    name: 'Bags',
    slug: 'bags',
    description: 'Carry your essentials in style',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
    count: 7
  },
  {
    name: 'Jewelry',
    slug: 'jewelry',
    description: 'Shine with sophistication',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    count: 5
  }
]

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-off-white">
      {/* Hero */}
      <section className="bg-black text-white py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Our <span className="text-gold">Collections</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore our carefully curated collections of premium products
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {collections.map((collection) => (
              <Link
                key={collection.slug}
                href={`/products?category=${collection.slug}`}
                className="group relative overflow-hidden bg-white hover:shadow-card-hover transition-all duration-300"
              >
                <div className="relative h-96">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h2 className="text-3xl font-bold mb-2">{collection.name}</h2>
                    <p className="text-gray-200 mb-4">{collection.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-gold font-semibold">{collection.count} Products</span>
                      <span className="text-white group-hover:translate-x-2 transition-transform">
                        Explore →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

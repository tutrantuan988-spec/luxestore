// Database Types for LuxeStore

export interface ProductVariants {
  colors?: string[]
  sizes?: string[]
}

export interface Product {
  id: string
  name: string
  description: string | null
  price: number
  compare_at_price?: number | null
  category: string
  image_url: string
  images?: string[]
  variants?: ProductVariants
  stock: number
  featured: boolean
  rating?: number
  reviews_count?: number
  created_at: string
  updated_at?: string
}

export interface Order {
  id: string
  customer_email: string
  customer_name: string
  shipping_address: ShippingAddress
  items: OrderItem[]
  subtotal: number
  shipping: number
  total: number
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'
  stripe_payment_id: string | null
  created_at: string
  updated_at: string
}

export interface OrderItem {
  product_id: string
  name: string
  price: number
  quantity: number
  image: string
}

export interface ShippingAddress {
  name: string
  line1: string
  line2?: string
  city: string
  state: string
  postal_code: string
  country: string
}

export interface Review {
  id: string
  product_id: string
  customer_name: string
  rating: number
  comment: string | null
  images: string[]
  verified: boolean
  created_at: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  original_price: number | null
  discount_percentage: number | null
  image_url: string
  category: string
  platform: string
  product_type: string
  condition: 'new' | 'like_new' | 'used'
  stock: number
  rating: number
  sku: string
  created_at: string
  updated_at: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  user_id: string
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled'
  total: number
  shipping_cost: number
  discount_amount: number
  subtotal: number
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  product?: Product
}

export interface Category {
  id: string
  name: string
  slug: string
  image_url?: string
}

export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  is_admin: boolean
}

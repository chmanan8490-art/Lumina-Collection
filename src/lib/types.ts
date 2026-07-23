export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  category: string
  image: string
  images?: string[]
  stock: number
  rating: number
  review_count: number
  featured?: boolean
  created_at?: string
}

export interface Review {
  id: string
  product_id: string
  user_id: string
  user_email: string
  rating: number
  comment: string
  created_at: string
}

export interface Order {
  id: string
  user_id: string
  total: number
  status: string
  shipping_name: string
  shipping_address: string
  shipping_city: string
  shipping_zip: string
  items: OrderItem[]
  created_at: string
}

export interface OrderItem {
  product_id: string
  product_name: string
  price: number
  quantity: number
}

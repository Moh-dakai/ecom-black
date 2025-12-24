export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category: string
  stock_quantity: number
  created_at: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  customers_id: string
  total_amount: number
  status: string
  created_at: string
  order_items?: OrderItem[]
}

export interface Customer {
  id: string
  full_name: string
  email: string
  phone: string
  is_admin: boolean
  created_at: string
}

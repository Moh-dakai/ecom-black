export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category: string
  stock_quantity: number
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
  items: CartItem[]
  total_amount: number
  status: 'pending' | 'paid' | 'shipped' | 'delivered'
  created_at: string
  updated_at: string
}

export interface Customer {
  id: string
  email: string
  name: string
  address: string
  phone: string
  is_admin: boolean
  created_at: string
  updated_at: string
}

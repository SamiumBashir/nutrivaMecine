export interface ProductImage {
  url: string
  alt: string
}


export interface Product {
  id: string
  slug: string
  name: string
  shortDescription: string
  description: string
  price: number
  compareAtPrice?: number
  category: string
  images: string[]
  ingredients: string[]
  benefits: string[]
  stockQuantity: number
  sku: string
  featured: boolean
  status: 'active' | 'draft' | 'archived'
  seoTitle?: string
  seoDescription?: string
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
}

export interface ProductFilters {
  category?: string
  search?: string
  sort?: 'price-asc' | 'price-desc' | 'newest' | 'best-selling' | 'rating'
  page?: number
  limit?: number
}

export interface ProductsResponse {
  products: Product[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface CartItem {
  productId: string
  variantId?: string
  quantity: number
  product: Product
}

export interface Order {
  id: string
  orderNumber: string
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  subtotal: number
  discount: number
  shipping: number
  tax: number
  total: number
  items: CartItem[]
  shippingAddress: Address
  billingAddress: Address
  paymentMethod: string
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
  createdAt: string
  updatedAt: string
}

export interface Address {
  firstName: string
  lastName: string
  email: string
  phone: string
  address1: string
  address2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  role: 'customer' | 'admin'
  emailVerified: boolean
  createdAt: string
  updatedAt: string
}

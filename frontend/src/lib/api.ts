const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1'

async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${endpoint}`
  const token = typeof window !== 'undefined' ? localStorage.getItem('nutriva_token') : null
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }))
    throw new Error(error.message || 'Request failed')
  }

  return response.json()
}

// Product API
export const productApi = {
  getAll: (params?: Record<string, string>) => {
    const searchParams = new URLSearchParams(params).toString()
    return fetchApi<{ products: Product[]; total: number; page: number; limit: number; totalPages: number }>(
      `/products${searchParams ? `?${searchParams}` : ''}`
    )
  },

  getBySlug: (slug: string) =>
    fetchApi<Product>(`/products/${slug}`),

  getFeatured: () =>
    fetchApi<Product[]>(`/products/featured`),

  getCategories: () =>
    fetchApi<Category[]>(`/products/categories`),
}

// Cart API
export const cartApi = {
  get: () =>
    fetchApi<CartItem[]>(`/cart`),

  add: (productId: string, quantity: number) =>
    fetchApi<CartItem>(`/cart/items`, {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    }),

  update: (productId: string, quantity: number) =>
    fetchApi<CartItem>(`/cart/items/${productId}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    }),

  remove: (productId: string) =>
    fetchApi<void>(`/cart/items/${productId}`, {
      method: 'DELETE',
    }),
}

// Order API
export const orderApi = {
  create: (data: CreateOrderData) =>
    fetchApi<Order>(`/orders`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getMyOrders: () =>
    fetchApi<Order[]>(`/orders`),

  getById: (id: string) =>
    fetchApi<Order>(`/orders/${id}`),
}

// Auth API - Enhanced with OAuth support
export const authApi = {
  register: (data: RegisterData) =>
    fetchApi<{ user: User; token: string }>(`/auth/register`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (email: string, password: string) =>
    fetchApi<{ user: User; token: string }>(`/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    fetchApi<void>(`/auth/logout`, {
      method: 'POST',
    }),

  forgotPassword: (email: string) =>
    fetchApi<void>(`/auth/forgot-password`, {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  resetPassword: (token: string, password: string) =>
    fetchApi<void>(`/auth/reset-password`, {
      method: 'POST',
      body: JSON.stringify({ token, password }),
    }),

  verifyEmail: (token: string) =>
    fetchApi<void>(`/auth/verify-email`, {
      method: 'GET',
    }),

  sendVerificationEmail: (email: string) =>
    fetchApi<void>(`/auth/send-verification-email`, {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  getMe: () =>
    fetchApi<User>(`/auth/me`),

  // OAuth URLs
  getGoogleAuthUrl: () => `${API_BASE}/auth/google`,
  getFacebookAuthUrl: () => `${API_BASE}/auth/facebook`,
  getAppleAuthUrl: () => `${API_BASE}/auth/apple`,
}

// Newsletter API
export const newsletterApi = {
  subscribe: (email: string) =>
    fetchApi<void>(`/newsletter/subscribe`, {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
}

// Admin API
export interface AdminDashboardStats {
  success: boolean
  stats: {
    totalOrders: number
    totalRevenue: number
    totalUsers: number
    totalProducts: number
  }
  recentOrders: Order[]
}

export const adminApi = {
  getDashboardStats: () => fetchApi<AdminDashboardStats>('/admin/dashboard'),
  getAllOrders: () => fetchApi<{ success: boolean; orders: Order[] }>('/admin/orders'),
  getAllUsers: () => fetchApi<{ success: boolean; users: User[] }>('/admin/users'),
}

// Type re-exports for convenience
import type { Product, Category, CartItem, Order, User } from '@/types/product'

export type { Product, Category, CartItem, Order, User }

interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
}

interface CreateOrderData {
  email: string
  phone: string
  shippingAddress: Address
  billingAddress?: Address
  paymentMethod: string
}

interface Address {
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
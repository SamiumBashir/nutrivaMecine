'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/shared/Container'
import { Button } from '@/components/shared/Button'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ChevronRight, Package, Truck, CheckCircle, XCircle, Clock, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { orderApi } from '@/lib/api'
import type { Order } from '@/types/product'

const statusConfig = {
  pending: { label: 'Pending', color: 'text-amber-600 bg-amber-50', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'text-blue-600 bg-blue-50', icon: Package },
  processing: { label: 'Processing', color: 'text-purple-600 bg-purple-50', icon: RotateCcw },
  shipped: { label: 'Shipped', color: 'text-indigo-600 bg-indigo-50', icon: Truck },
  delivered: { label: 'Delivered', color: 'text-green-600 bg-green-50', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'text-red-600 bg-red-50', icon: XCircle },
}

export default function OrdersPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderApi.getMyOrders()
        setOrders(data)
      } catch (error) {
        console.error('Failed to fetch orders:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <main className="pt-16 min-h-screen bg-nutriva-warm-white">
      <Navbar />
      <Container size="xl" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="font-heading text-3xl font-light tracking-tight text-nutriva-charcoal">
            My Orders
          </h1>
          <p className="text-nutriva-muted-gray mt-2">View and track your order history</p>
        </motion.div>

        {loading ? (
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl border border-nutriva-mint-soft p-6 animate-pulse"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="h-6 bg-nutriva-mint-soft rounded w-32" />
                  <div className="h-6 bg-nutriva-mint-soft rounded w-24" />
                </div>
                <div className="h-4 bg-nutriva-mint-soft rounded w-1/2" />
              </motion.div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Package size={64} className="mx-auto text-nutriva-mint-soft mb-6" />
            <h2 className="font-heading text-2xl font-light text-nutriva-charcoal mb-2">
              No orders yet
            </h2>
            <p className="text-nutriva-muted-gray mb-8">
              When you place an order, it will appear here.
            </p>
            <Link href="/products">
              <Button size="lg">Start Shopping</Button>
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-nutriva-mint-soft overflow-hidden"
              >
                <div className="p-6 border-b border-nutriva-mint-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-nutriva-botanical-light flex items-center justify-center">
                      <Package size={20} className="text-nutriva-emerald" />
                    </div>
                    <div>
                      <p className="font-heading text-lg font-light text-nutriva-charcoal">
                        Order {order.orderNumber}
                      </p>
                      <p className="text-nutriva-muted-gray text-sm">
                        Placed on {formatDate(order.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig[order.status].color}`}>
                      {statusConfig[order.status].label}
                    </span>
                    <Link href={`/account/orders/${order.id}`}>
                      <Button variant="ghost" size="sm">
                        View Details
                        <ChevronRight size={14} className="ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div>
                      <p className="text-nutriva-muted-gray text-sm mb-1">Items</p>
                      <p className="font-medium">{order.items.length}</p>
                    </div>
                    <div>
                      <p className="text-nutriva-muted-gray text-sm mb-1">Total</p>
                      <p className="font-medium text-nutriva-forest-deep">${order.total.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-nutriva-muted-gray text-sm mb-1">Payment</p>
                      <p className="font-medium capitalize">{order.paymentStatus}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {order.items.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex items-center gap-2 px-3 py-1 bg-nutriva-warm-white rounded-lg">
                        <img
                          src={item.product.images[0] || '/placeholder\.svg'}
                          alt={item.product.name}
                          className="w-8 h-8 rounded object-cover"
                        />
                        <span className="text-sm text-nutriva-charcoal">{item.product.name}</span>
                        <span className="text-nutriva-muted-gray text-sm">×{item.quantity}</span>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <span className="px-3 py-1 bg-nutriva-mint-soft text-nutriva-sage text-sm rounded-lg">
                        +{order.items.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </Container>
      <Footer />
    </main>
  )
}


'use client'

import { motion } from 'framer-motion'
import { X, Plus, Minus, Trash2, ArrowLeft } from 'lucide-react'
import { Container } from '@/components/shared/Container'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/shared/Button'
import { useCartStore } from '@/store/cartStore'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore()
  const subtotal = getSubtotal()
  const shipping = subtotal > 100 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <main className="pt-16 min-h-screen bg-nutriva-warm-white">
        <Navbar />
        <Container size="xl" className="py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto"
          >
            <div className="w-20 h-20 rounded-full bg-nutriva-mint-soft flex items-center justify-center mx-auto mb-6">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-nutriva-sage">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </div>
            <h1 className="font-heading text-3xl font-light text-nutriva-charcoal mb-4">
              Your cart is empty
            </h1>
            <p className="text-nutriva-muted-gray mb-8">
              Looks like you haven't added any products yet.
            </p>
            <Link href="/products">
              <Button size="lg">
                <ArrowLeft size={18} className="mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </motion.div>
        </Container>
        <Footer />
      </main>
    )
  }

  return (
    <main className="pt-16 min-h-screen bg-nutriva-warm-white">
      <Navbar />

      <Container size="xl" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-3 gap-12"
        >
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow="Shopping Cart"
              title="Your Items"
              subtitle={`${items.length} item${items.length !== 1 ? 's' : ''} in your cart`}
            />

            <div className="mt-8 space-y-6">
              {items.map((item, index) => (
                <motion.div
                  key={item.productId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 p-6 bg-white rounded-2xl border border-nutriva-mint-soft shadow-sm"
                >
                  <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-nutriva-mint-soft">
                    <img
                      src={item.product.images[0] || '/placeholder\.svg'}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal">
                          {item.product.name}
                        </h3>
                        <p className="text-nutriva-forest-deep font-medium mt-1">
                          ${item.product.price.toFixed(2)}
                        </p>
                        <p className="text-nutriva-muted-gray text-sm mt-2">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="p-2 text-nutriva-muted-gray hover:text-nutriva-forest-deep hover:bg-nutriva-mint-soft rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-4">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-10 h-10 rounded-full border border-nutriva-mint-soft flex items-center justify-center hover:bg-nutriva-mint-soft transition-colors"
                      >
                        <Minus size={16} className="text-nutriva-charcoal" />
                      </button>
                      <span className="w-12 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-10 h-10 rounded-full border border-nutriva-mint-soft flex items-center justify-center hover:bg-nutriva-mint-soft transition-colors"
                      >
                        <Plus size={16} className="text-nutriva-charcoal" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-heading text-xl font-light text-nutriva-charcoal">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-nutriva-mint-soft p-8 sticky top-24 h-fit shadow-sm"
            >
              <h3 className="font-heading text-xl font-light tracking-tight text-nutriva-charcoal mb-6">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-nutriva-muted-gray">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-nutriva-muted-gray">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-nutriva-emerald">Free</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                {shipping === 0 && (
                  <p className="text-nutriva-emerald text-xs">Free shipping on orders over $100</p>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-nutriva-muted-gray">Estimated Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-nutriva-mint-soft pt-4 text-base font-medium">
                  <span>Total</span>
                  <span className="text-nutriva-forest-deep">${total.toFixed(2)}</span>
                </div>
              </div>

              <Button className="w-full" size="lg" onClick={() => window.location.href = '/checkout'}>
                Proceed to Checkout
              </Button>
              <Button variant="ghost" className="w-full mt-3" onClick={() => window.location.href = '/products'}>
                <ArrowLeft size={18} className="mr-2" />
                Continue Shopping
              </Button>

              <div className="mt-6 pt-6 border-t border-nutriva-mint-soft space-y-3 text-sm text-nutriva-muted-gray">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-nutriva-botanical-light flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-nutriva-emerald">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </div>
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-nutriva-botanical-light flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-nutriva-emerald">
                      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                    </svg>
                  </div>
                  <span>Encrypted payment</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>

      <Footer />
    </main>
  )
}


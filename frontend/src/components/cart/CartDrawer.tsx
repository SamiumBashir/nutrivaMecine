'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2 } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { Button } from '@/components/shared/Button'
import { cn } from '@/lib/utils'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getTotalItems } = useCartStore()
  const subtotal = getSubtotal()
  const totalItems = getTotalItems()
  const shipping = subtotal > 100 ? 0 : 9.99
  const total = subtotal + shipping

  if (!isOpen) return null

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/50"
          onClick={closeCart}
        />
      </AnimatePresence>

      <AnimatePresence>
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed right-0 top-0 h-full w-full max-w-md z-50 bg-white shadow-2xl flex flex-col"
          role="dialog"
          aria-label="Shopping cart"
        >
        <div className="flex items-center justify-between p-6 border-b border-nutriva-mint-soft">
          <h2 className="font-heading text-xl font-light tracking-tight text-nutriva-charcoal">
            Cart ({totalItems})
          </h2>
          <button
            onClick={closeCart}
            className="p-1 rounded-full hover:bg-nutriva-mint-soft text-nutriva-muted-gray transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-nutriva-muted-gray mb-4">Your cart is empty</p>
              <Button onClick={closeCart}>Continue Shopping</Button>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-4">
                  <div className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-nutriva-mint-soft">
                    <img
                      src={item.product.images[0] || '/placeholder\.svg'}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading text-sm font-light tracking-tight text-nutriva-charcoal truncate">
                      {item.product.name}
                    </h3>
                    <p className="text-nutriva-forest-deep font-medium mt-1">
                      ${item.product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 rounded-full border border-nutriva-mint-soft flex items-center justify-center hover:bg-nutriva-mint-soft transition-colors"
                      >
                        <Minus size={14} className="text-nutriva-charcoal" />
                      </button>
                      <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 rounded-full border border-nutriva-mint-soft flex items-center justify-center hover:bg-nutriva-mint-soft transition-colors"
                      >
                        <Plus size={14} className="text-nutriva-charcoal" />
                      </button>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="ml-auto p-1 text-nutriva-muted-gray hover:text-nutriva-forest-deep transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-nutriva-mint-soft p-6 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-nutriva-muted-gray">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-nutriva-muted-gray">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping === 0 && (
                <p className="text-nutriva-emerald text-xs">Free shipping on orders over $100</p>
              )}
              <div className="flex justify-between border-t border-nutriva-mint-soft pt-2 text-base font-medium">
                <span>Total</span>
                <span className="text-nutriva-forest-deep">${total.toFixed(2)}</span>
              </div>
            </div>

            <Button className="w-full" size="lg" onClick={() => window.location.href = '/checkout'}>
              Proceed to Checkout
            </Button>
            <Button variant="ghost" className="w-full" onClick={closeCart}>
              Continue Shopping
            </Button>
          </div>
        )}
      </motion.aside>
    </AnimatePresence>
    </>
  )
}


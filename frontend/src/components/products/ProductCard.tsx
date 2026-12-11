'use client'

import { motion } from 'framer-motion'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore()
  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl overflow-hidden border border-nutriva-mint-soft shadow-sm hover:shadow-lg transition-all duration-300"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.images[0] || '/placeholder\.svg'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {discountPercent > 0 && (
          <span className="absolute top-4 left-4 bg-nutriva-forest-deep text-white px-2 py-1 rounded-full text-xs font-medium">
            -{discountPercent}%
          </span>
        )}
        {product.featured && (
          <span className="absolute top-4 right-4 bg-nutriva-emerald text-white px-2 py-1 rounded-full text-xs font-medium">
            Featured
          </span>
        )}
        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Heart size={16} className="text-nutriva-charcoal" />
        </div>
      </div>

      <div className="p-6">
        <span className="text-[10px] text-nutriva-sage font-medium uppercase tracking-wider mb-2 block">
          {product.category}
        </span>
        <h3 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal mb-2">
          {product.name}
        </h3>
        <p className="text-nutriva-muted-gray text-sm leading-relaxed mb-4 line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-nutriva-forest-deep font-medium text-lg">
              ${product.price.toFixed(2)}
            </span>
            {product.compareAtPrice && (
              <span className="text-nutriva-muted-gray line-through text-sm">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-nutriva-sage text-xs">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill={i < Math.floor(4.5) ? 'currentColor' : 'none'} />
            ))}
          </div>
        </div>

        <button
          onClick={() => addItem(product, 1)}
          className="mt-4 w-full py-3 rounded-xl bg-nutriva-forest-deep text-white font-medium hover:bg-nutriva-emerald transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  )
}


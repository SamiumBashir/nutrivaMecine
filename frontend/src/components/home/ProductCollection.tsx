'use client'

import { SectionHeading } from '@/components/shared/SectionHeading'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { Button } from '@/components/shared/Button'

interface Product {
  id: string
  name: string
  category: string
  price: number
  rating: number
  reviews: number
  image: string
  alt: string
  href: string
}

const products: Product[] = [
  {
    id: '1',
    name: 'Daily Greens',
    category: 'Wellness',
    price: 42,
    rating: 4.8,
    reviews: 124,
    image: '/assets/products/greens\.svg',
    alt: 'Daily Greens bottle',
    href: '/products/daily-greens',
  },
  {
    id: '2',
    name: 'Omega Balance',
    category: 'Heart Health',
    price: 38,
    rating: 4.9,
    reviews: 89,
    image: '/assets/products/omega\.svg',
    alt: 'Omega Balance bottle',
    href: '/products/omega-balance',
  },
  {
    id: '3',
    name: 'Adaptogen Complex',
    category: 'Stress Support',
    price: 45,
    rating: 4.7,
    reviews: 156,
    image: '/assets/products/adaptogens\.svg',
    alt: 'Adaptogen Complex bottle',
    href: '/products/adaptogen-complex',
  },
  {
    id: '4',
    name: 'Immunity Shield',
    category: 'Immune',
    price: 35,
    rating: 4.8,
    reviews: 203,
    image: '/assets/products/immunity\.svg',
    alt: 'Immunity Shield bottle',
    href: '/products/immunity-shield',
  },
  {
    id: '5',
    name: 'Sleep Restore',
    category: 'Sleep',
    price: 40,
    rating: 4.9,
    reviews: 178,
    image: '/assets/products/sleep\.svg',
    alt: 'Sleep Restore bottle',
    href: '/products/sleep-restore',
  },
  {
    id: '6',
    name: 'Digestive Aid',
    category: 'Digestion',
    price: 32,
    rating: 4.6,
    reviews: 92,
    image: '/assets/products/digestion\.svg',
    alt: 'Digestive Aid bottle',
    href: '/products/digestive-aid',
  },
]

export function ProductCollection() {
  return (
    <section className="relative bg-nutriva-warm-white py-24 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Product Collection"
          title="Daily Essentials"
          subtitle="Curated formulations for everyday wellness."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden border border-nutriva-mint-soft shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <Star size={16} className="text-nutriva-charcoal" />
                </button>
                <div className="absolute bottom-4 left-4 bg-nutriva-forest-deep text-white px-3 py-1 rounded-full text-xs font-medium">
                  {product.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal">
                    {product.name}
                  </h3>
                  <span className="text-nutriva-forest-deep font-medium">
                    ${product.price}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-nutriva-sage text-xs mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
                  ))}
                  <span className="ml-1">{product.rating} ({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2 border-t border-nutriva-mint-soft pt-4">
                  <Button variant="ghost" size="sm" className="flex-1" onClick={() => console.log('Add to cart:', product.id)}>
                    Add to Cart
                  </Button>
                  <a href={product.href} className="text-nutriva-sage text-xs hover:text-nutriva-emerald transition-colors">
                    Details →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}



'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface HighlightCard {
  id: string
  title: string
  description: string
  benefit: string
  image: string
  alt: string
  href: string
}

const highlights: HighlightCard[] = [
  {
    id: '1',
    title: 'Daily Greens',
    description: 'A foundational blend of nutrient-dense superfoods for everyday vitality.',
    benefit: 'Supports immune function',
    image: '/assets/products/greens\.svg',
    alt: 'Daily Greens supplement bottle',
    href: '/products/daily-greens',
  },
  {
    id: '2',
    title: 'Omega Balance',
    description: 'Plant-based omega-3 sourced from algae for brain and heart health.',
    benefit: 'Supports cognitive function',
    image: '/assets/products/omega\.svg',
    alt: 'Omega Balance supplement bottle',
    href: '/products/omega-balance',
  },
  {
    id: '3',
    title: 'Adaptogen Complex',
    description: 'Stress-supporting botanicals to help your body adapt to daily demands.',
    benefit: 'Supports stress resilience',
    image: '/assets/products/adaptogens\.svg',
    alt: 'Adaptogen Complex supplement bottle',
    href: '/products/adaptogen-complex',
  },
]

export function ProductHighlights() {
  return (
    <section className="relative bg-nutriva-warm-white py-24 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-nutriva-emerald/10 blur-[80px]" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-nutriva-botanical-light/20 blur-[80px]" />

        <div className="relative z-10 grid md:grid-cols-3 gap-8">
          {highlights.map((card, index) => (
            <motion.div
              key={card.id}
              whileHover={{ y: -8 }}
              className={`
                relative rounded-2xl overflow-hidden border border-nutriva-mint-soft bg-white
                ${index === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
                ${index === 2 ? 'md:col-start-2' : ''}
                transition-all duration-300
              `}
            >
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nutriva-forest-deep/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <ArrowRight className="absolute bottom-6 right-6 w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6 md:p-8">
                <span className="text-xs font-medium text-nutriva-sage tracking-widest uppercase mb-2 block">
                  Featured Product
                </span>
                <h3 className="font-heading text-xl md:text-2xl font-light tracking-tight text-nutriva-charcoal mb-3">
                  {card.title}
                </h3>
                <p className="text-nutriva-muted-gray text-sm leading-relaxed mb-4">
                  {card.description}
                </p>
                <div className="flex items-center gap-2 text-nutriva-emerald text-xs font-medium">
                  <span className="flex items-center gap-1">↑ {card.benefit}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


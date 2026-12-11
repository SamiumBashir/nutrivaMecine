'use client'

import { SectionHeading } from '@/components/shared/SectionHeading'
import { motion } from 'framer-motion'
import { Leaf, Info } from 'lucide-react'

interface Ingredient {
  id: string
  name: string
  source: string
  description: string
  benefit: string
  image: string
  alt: string
}

const ingredients: Ingredient[] = [
  {
    id: '1',
    name: 'Ashwagandha',
    source: 'India',
    description: 'An adaptogenic herb used for centuries to support stress resilience and balance.',
    benefit: 'Stress support',
    image: '/assets/ingredients/ashwagandha\.svg',
    alt: 'Ashwagandha root',
  },
  {
    id: '2',
    name: 'Turmeric',
    source: 'India',
    description: 'Golden root containing curcumin, known for its antioxidant properties.',
    benefit: 'Antioxidant support',
    image: '/assets/ingredients/turmeric\.svg',
    alt: 'Turmeric root',
  },
  {
    id: '3',
    name: 'Spirulina',
    source: 'Hawaii',
    description: 'Blue-green algae rich in protein, vitamins, and minerals.',
    benefit: 'Nutrient density',
    image: '/assets/ingredients/spirulina\.svg',
    alt: 'Spirulina powder',
  },
  {
    id: '4',
    name: 'Ginger',
    source: 'Indonesia',
    description: 'Warming root traditionally used to support digestion and comfort.',
    benefit: 'Digestive support',
    image: '/assets/ingredients/ginger\.svg',
    alt: 'Ginger root',
  },
]

export function IngredientsSection() {
  return (
    <section className="relative bg-nutriva-warm-white py-24 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Ingredients"
          title="Nature's Finest"
          subtitle="We source each ingredient with care, prioritizing purity, potency, and transparency."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ingredients.map((ingredient) => (
            <motion.div
              key={ingredient.id}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-6 border border-nutriva-mint-soft shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                <img
                  src={ingredient.image}
                  alt={ingredient.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nutriva-forest-deep/70 to-transparent" />
              </div>

              <h4 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal mb-2">
                {ingredient.name}
              </h4>
              <p className="text-xs text-nutriva-sage font-medium uppercase tracking-wider mb-3">
                {ingredient.source}
              </p>
              <p className="text-nutriva-muted-gray text-sm leading-relaxed mb-4">
                {ingredient.description}
              </p>
              <button className="flex items-center gap-1 text-nutriva-emerald text-xs font-medium hover:underline">
                Learn More <Info size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


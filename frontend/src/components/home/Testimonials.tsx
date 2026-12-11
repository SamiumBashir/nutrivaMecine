'use client'

import { SectionHeading } from '@/components/shared/SectionHeading'
import { motion } from 'framer-motion'
import { Star, User } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  location: string
  product: string
  rating: number
  text: string
  image: string
  verified: boolean
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah M.',
    location: 'Portland, OR',
    product: 'Daily Greens',
    rating: 5,
    text: "I've been taking Daily Greens for three months and feel more energized throughout the day. The quality is exceptional.",
    image: '/assets/testimonials/sarah\.svg',
    verified: true,
  },
  {
    id: '2',
    name: 'Marcus T.',
    location: 'Seattle, WA',
    product: 'Omega Balance',
    rating: 5,
    text: 'Clean, effective, and no fishy aftertaste. This has become part of my morning routine.',
    image: '/assets/testimonials/marcus\.svg',
    verified: true,
  },
  {
    id: '3',
    name: 'Elena R.',
    location: 'Austin, TX',
    product: 'Adaptogen Complex',
    rating: 4,
    text: 'Helps me stay calm during stressful workdays. Love the minimal packaging too.',
    image: '/assets/testimonials/elena\.svg',
    verified: true,
  },
]

export function Testimonials() {
  return (
    <section className="relative bg-white py-24 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="relative max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="What Our Community Says"
          subtitle="Real experiences from people who make NUTRIVA part of their daily ritual."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              whileHover={{ y: -6 }}
              className="bg-nutriva-warm-white rounded-2xl p-8 border border-nutriva-mint-soft shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-heading text-sm font-medium tracking-tight text-nutriva-charcoal">
                    {testimonial.name}
                  </p>
                  <p className="text-[10px] text-nutriva-sage uppercase tracking-wider">
                    {testimonial.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-nutriva-sage mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < testimonial.rating ? 'currentColor' : 'none'} />
                ))}
              </div>

              <p className="text-nutriva-muted-gray text-sm leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-2 border-t border-nutriva-mint-soft pt-4">
                <span className="text-[10px] text-nutriva-sage uppercase tracking-wider">
                  {testimonial.product}
                </span>
                {testimonial.verified && (
                  <div className="flex items-center gap-1 text-nutriva-emerald">
                    <User size={12} />
                    <span className="text-[10px] font-medium uppercase">Verified Purchase</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


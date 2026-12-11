'use client'

import { SectionHeading } from '@/components/shared/SectionHeading'
import { motion } from 'framer-motion'
import { Leaf, ShieldCheck, FlaskConical, Microscope } from 'lucide-react'

interface Pillar {
  id: string
  title: string
  description: string
  icon: React.ElementType
}

const pillars: Pillar[] = [
  {
    id: '1',
    title: 'Research-Backed',
    description: 'Formulations developed with scientific rigor and evidence-based ingredients.',
    icon: FlaskConical,
  },
  {
    id: '2',
    title: 'Manufacturing Standards',
    description: 'Produced in facilities following Good Manufacturing Practices (GMP).',
    icon: ShieldCheck,
  },
  {
    id: '3',
    title: 'Transparent Sourcing',
    description: 'Full visibility into where every ingredient comes from and how it is processed.',
    icon: Microscope,
  },
]

export function ScienceSection() {
  return (
    <section className="relative bg-white py-24 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Science & Quality"
          title="Standards You Can Trust"
          subtitle="We believe in transparency. Every product is crafted to meet rigorous quality standards."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.id}
              whileHover={{ y: -6 }}
              className="bg-nutriva-warm-white rounded-2xl p-8 border border-nutriva-mint-soft shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6 group-hover:bg-nutriva-emerald transition-colors">
                <pillar.icon size={20} className="text-nutriva-forest-deep group-hover:text-white" />
              </div>
              <h4 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal mb-3">
                {pillar.title}
              </h4>
              <p className="text-nutriva-muted-gray text-sm leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

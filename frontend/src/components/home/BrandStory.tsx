'use client'

import { SectionHeading } from '@/components/shared/SectionHeading'
import { motion } from 'framer-motion'
import { Leaf } from 'lucide-react'

export function BrandStory() {
  return (
    <section className="relative bg-white py-24 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-nutriva-emerald/10 blur-[100px]" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 rounded-full bg-nutriva-botanical-light/20 blur-[100px]" />

        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-nutriva-sage rounded-2xl shadow-2xl border border-white" />
              <img
                src="/assets/brand/brand-story\.svg"
                alt="NUTRIVA product photography"
                className="relative rounded-2xl w-full h-auto shadow-2xl"
                style={{ aspectRatio: '4/5' }}
              />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/90 backdrop-blur border border-nutriva-mint-soft flex items-center justify-center">
                <Leaf size={20} className="text-nutriva-forest-deep animate-pulse" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <SectionHeading
              eyebrow="Our Philosophy"
              title="Rooted in Nature, Backed by Science"
              subtitle="NUTRIVA was founded on a simple belief: wellness should be effortless, transparent, and true to nature."
              align="left"
            />

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-nutriva-mint-soft flex items-center justify-center shrink-0">
                  <Leaf size={16} className="text-nutriva-emerald" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal mb-1">
                    Natural Ingredients
                  </h4>
                  <p className="text-nutriva-muted-gray text-sm leading-relaxed">
                    Every formulation uses botanicals sourced from trusted growers who share our commitment to purity.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-nutriva-mint-soft flex items-center justify-center shrink-0">
                  <Leaf size={16} className="text-nutriva-emerald" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal mb-1">
                    Science-Backed
                  </h4>
                  <p className="text-nutriva-muted-gray text-sm leading-relaxed">
                    Our products are developed with research-driven formulations to support your everyday health.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-nutriva-mint-soft flex items-center justify-center shrink-0">
                  <Leaf size={16} className="text-nutriva-emerald" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal mb-1">
                    Minimalist Approach
                  </h4>
                  <p className="text-nutriva-muted-gray text-sm leading-relaxed">
                    No fillers, no artificial additives — just what your body needs for daily wellness.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


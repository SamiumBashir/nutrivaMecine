'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { IngredientsSection } from '@/components/home/IngredientsSection'
import { Navbar } from '@/components/layout/Navbar'
import { Container } from '@/components/shared/Container'
import { Footer } from '@/components/layout/Footer'

export default function IngredientsPage() {
  return (
    <section className="pt-16 min-h-screen bg-nutriva-warm-white">
      <Navbar />

      <Container size="xl" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            eyebrow="Ingredients"
            title="Nature's Finest"
            subtitle="We source each ingredient with care, prioritizing purity, potency, and transparency."
            align="center"
          />
        </motion.div>

        <IngredientsSection />
      </Container>

      <Footer />
    </section>
  )
}
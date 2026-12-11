'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Testimonials } from '@/components/home/Testimonials'
import { Navbar } from '@/components/layout/Navbar'
import { Container } from '@/components/shared/Container'
import { Footer } from '@/components/layout/Footer'

export default function ReviewsPage() {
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
            eyebrow="Customer Reviews"
            title="What Our Community Says"
            subtitle="Real experiences from people who make NUTRIVA part of their daily ritual."
            align="center"
          />
        </motion.div>

        <Testimonials />
      </Container>

      <Footer />
    </section>
  )
}
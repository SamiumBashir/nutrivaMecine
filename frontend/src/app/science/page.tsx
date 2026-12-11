'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ScienceSection } from '@/components/home/ScienceSection'
import { Navbar } from '@/components/layout/Navbar'
import { Container } from '@/components/shared/Container'
import { Footer } from '@/components/layout/Footer'

export default function SciencePage() {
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
            eyebrow="Science & Quality"
            title="Standards You Can Trust"
            subtitle="We believe in transparency. Every product is crafted to meet rigorous quality standards."
            align="center"
          />
        </motion.div>

        <ScienceSection />
      </Container>

      <Footer />
    </section>
  )
}
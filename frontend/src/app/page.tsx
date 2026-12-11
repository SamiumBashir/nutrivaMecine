import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/home/HeroSection'
import { ProductHighlights } from '@/components/home/ProductHighlights'
import { BrandStory } from '@/components/home/BrandStory'
import { IngredientsSection } from '@/components/home/IngredientsSection'
import { ScienceSection } from '@/components/home/ScienceSection'
import { ProductCollection } from '@/components/home/ProductCollection'
import { Testimonials } from '@/components/home/Testimonials'
import { Newsletter } from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <HeroSection
          heroImage={{
            url: '/assets/hero/bottle\.svg',
            alt: 'NUTRIVA Daily Greens supplement bottle',
          }}
        />
        <ProductHighlights />
        <BrandStory />
        <IngredientsSection />
        <ScienceSection />
        <ProductCollection />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}


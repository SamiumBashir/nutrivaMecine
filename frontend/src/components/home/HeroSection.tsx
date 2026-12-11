'use client';

import { ProductImage } from '@/types/product';
import { motion } from 'framer-motion';
import { Sparkles, Leaf } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/shared/Button';

interface HeroProps {
  heroImage?: ProductImage;
}

export function HeroSection({ heroImage }: HeroProps) {
  const capsuleStyles = [
    { top: '20%', left: '10%', width: '120px', height: '120px', delay: 0 },
    { top: '60%', left: '5%', width: '100px', height: '100px', delay: 1 },
    { top: '40%', left: '85%', width: '140px', height: '140px', delay: 1.5 },
    { top: '75%', left: '70%', width: '110px', height: '110px', delay: 0.5 },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-nutriva-sage">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-1/3 -left-1/3 w-full h-full rounded-full bg-nutriva-emerald/20 blur-[120px]"
          style={{ animation: 'float 20s infinite alternate' }}
        />
        <div
          className="absolute -bottom-1/3 -right-1/3 w-full h-full rounded-full bg-nutriva-botanical-light/20 blur-[120px]"
          style={{ animation: 'float 25s infinite alternate' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl px-6 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-nutriva-mint-soft text-nutriva-forest-deep text-sm font-medium mb-8">
              <Sparkles size={14} className="text-nutriva-emerald" />
              Daily Wellness
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="editorial-heading text-5xl md:text-7xl lg:text-8xl font-light leading-none tracking-tighter text-nutriva-charcoal mb-6"
            >
              DAILY HEALTH
              <br className="hidden md:block" />
              Simple
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-nutriva-muted-gray text-lg md:text-xl max-w-md leading-relaxed mb-8"
            >
              Science-backed formulations. Natural ingredients. Minimalist luxury for everyday wellness.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/products">
                <Button size="lg">Shop Essentials</Button>
              </Link>
              <Link href="/ingredients">
                <Button variant="outline" size="lg">Explore Ingredients</Button>
              </Link>
            </motion.div>
          </div>

          <div className="lg:w-1/2 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-xs"
            >
              {heroImage ? (
                <img
                  src={heroImage.url}
                  alt={heroImage.alt}
                  className="rounded-2xl shadow-2xl border border-white/30 object-cover w-full h-auto"
                  style={{ aspectRatio: '4/5' }}
                />
              ) : (
                <div className="aspect-[4/5] w-full rounded-2xl bg-nutriva-mint-soft flex items-center justify-center border-2 border-dashed border-nutriva-sage text-nutriva-sage">
                  Product Visual
                </div>
              )}
              {/* Floating capsules around the bottle */}
              {capsuleStyles.map((capsule, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -10, 0],
                    x: [-5, 5, -5],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: capsule.delay,
                  }}
                  className="absolute rounded-full bg-white shadow-inner border-2 border-nutriva-emerald/30 flex items-center justify-center"
                  style={{
                    top: capsule.top,
                    left: capsule.left,
                    width: capsule.width,
                    height: capsule.height,
                    boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  <Leaf size={10} className="text-nutriva-forest-deep/50" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
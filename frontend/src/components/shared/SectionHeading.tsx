'use client'

import { forwardRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  children?: ReactNode
  className?: string
}

export const SectionHeading = forwardRef<HTMLDivElement, SectionHeadingProps>(
  ({ className, eyebrow, title, subtitle, align = 'left', children }, ref) => {
    const alignments = {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    }

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={cn('space-y-4', alignments[align], className)}
      >
        {eyebrow && (
          <span className="text-sm font-medium text-nutriva-sage tracking-widest uppercase">
            {eyebrow}
          </span>
        )}
        <h2 className={cn(
          'editorial-heading font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-tight',
          'text-nutriva-forest-deep'
        )}>
          {title}
        </h2>
        {subtitle && (
          <p className="text-nutriva-muted-gray text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        {children}
      </motion.div>
    )
  }
)

SectionHeading.displayName = 'SectionHeading'
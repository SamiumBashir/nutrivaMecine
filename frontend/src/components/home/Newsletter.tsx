'use client'

import { useState } from 'react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { motion } from 'framer-motion'
import { Mail, ArrowRight } from 'lucide-react'

export function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      const form = e.target as HTMLFormElement
      const email = form.elements.namedItem('email') as HTMLInputElement
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/newsletter/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.value }),
      })
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="relative bg-nutriva-forest-deep py-24 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="relative max-w-3xl mx-auto text-center">
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-nutriva-emerald/20 blur-[80px]" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-[80px]" />

        <div className="relative z-10 space-y-8">
          <SectionHeading
            eyebrow="Newsletter"
            title="Join the NUTRIVA Community"
            subtitle="Sign up for wellness insights, new product launches, and exclusive offers."
            align="center"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-md mx-auto"
          >
            {status === 'success' ? (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <Mail size={24} className="text-white" />
                </div>
                <h4 className="font-heading text-lg font-light tracking-tight text-white mb-2">
                  Thank you!
                </h4>
                <p className="text-green-200 text-sm">
                  You've been subscribed successfully.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    required
                    disabled={status === 'submitting'}
                  />
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="px-8 py-4 rounded-full bg-white text-nutriva-forest-deep font-medium hover:bg-nutriva-mint-soft transition-colors flex items-center gap-2"
                  >
                    Subscribe
                    <ArrowRight size={18} />
                  </button>
                </div>
                {status === 'error' && (
                  <p className="mt-3 text-red-300 text-sm">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

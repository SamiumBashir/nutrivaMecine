'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/shared/Container'
import { Button } from '@/components/shared/Button'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

export default function RegisterPage() {
  const router = useRouter()
  const { register, isLoading: authLoading } = useAuth()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setLoading(true)
    try {
      await register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      })
      router.push('/account/orders')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="pt-16 min-h-screen bg-nutriva-warm-white">
      <Navbar />
      <Container size="sm" className="py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <div className="text-center mb-10">
            <Link href="/" className="flex items-center gap-2 font-heading text-xl font-light tracking-tightest uppercase text-nutriva-forest-deep no-underline justify-center">
              <div className="w-8 h-8 rounded-full bg-nutriva-emerald flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1" />
                  <path d="M21.73 18a.94.94 0 0 0-1.54-.16 11.56 11.56 0 0 1-6.9 0 .94.94 0 0 0-1.54.16A1 1 0 0 0 12 18.8V21" />
                  <path d="M3.27 18a.94.94 0 0 1 1.54-.16 11.56 11.56 0 0 0 6.9 0 .94.94 0 0 1 1.54.16A1 1 0 0 1 12 18.8V21" />
                </svg>
              </div>
              <span>NUTRIVA</span>
            </Link>
            <h1 className="font-heading text-3xl font-light tracking-tight text-nutriva-charcoal mt-8 mb-2">Create an account</h1>
            <p className="text-nutriva-muted-gray">Start your wellness journey today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm"
              >
                {error}
              </motion.div>
            )}

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                  First Name *
                </label>
                <input
                  id="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-nutriva-sage-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nutriva-forest-500 bg-white"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                  Last Name *
                </label>
                <input
                  id="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-nutriva-sage-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nutriva-forest-500 bg-white"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                Email *
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
                className="w-full px-4 py-3 border border-nutriva-sage-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nutriva-forest-500 bg-white"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                Phone (optional)
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full px-4 py-3 border border-nutriva-sage-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nutriva-forest-500 bg-white"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                Password *
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  required
                  minLength={8}
                  className="w-full px-4 py-3 border border-nutriva-sage-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nutriva-forest-500 bg-white pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-nutriva-muted-gray hover:text-nutriva-charcoal"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                Confirm Password *
              </label>
              <input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                required
                className="w-full px-4 py-3 border border-nutriva-sage-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nutriva-forest-500 bg-white"
              />
            </div>

            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms" required className="mt-1 w-4 h-4 rounded border-nutriva-sage-200 text-nutriva-forest-600 focus:ring-nutriva-forest-500" />
              <label htmlFor="terms" className="text-sm text-nutriva-muted-gray">
                I agree to the <Link href="/terms" className="text-nutriva-forest-600 hover:underline">Terms &amp; Conditions</Link> and <Link href="/privacy" className="text-nutriva-forest-600 hover:underline">Privacy Policy</Link>
              </label>
            </div>

            <Button type="submit" className="w-full" size="lg" isLoading={loading || authLoading}>
              Create Account
            </Button>
          </form>

          <div className="mt-8 space-y-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-nutriva-sage-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-nutriva-warm-white text-nutriva-muted-gray">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="w-full"
                size="md"
                onClick={() => window.location.href = '/api/auth/google'}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </Button>
              <Button variant="outline" className="w-full" size="md">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.052V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </Button>
            </div>
          </div>

          <p className="mt-8 text-center text-nutriva-muted-gray text-sm">
            Already have an account?{' '}
            <Link href="/account/login" className="text-nutriva-forest-600 hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </motion.div>
      </Container>
      <Footer />
    </main>
  )
}
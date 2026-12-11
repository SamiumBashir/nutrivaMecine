'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/shared/Container'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/shared/Button'
import { useCartStore } from '@/store/cartStore'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Check, ChevronRight } from 'lucide-react'
import Link from 'next/link'

type Step = 'information' | 'shipping' | 'payment' | 'review'

const steps: { id: Step; title: string }[] = [
  { id: 'information', title: 'Information' },
  { id: 'shipping', title: 'Shipping' },
  { id: 'payment', title: 'Payment' },
  { id: 'review', title: 'Review' },
]

interface FormData {
  email: string
  phone: string
  firstName: string
  lastName: string
  address1: string
  address2: string
  city: string
  state: string
  postalCode: string
  country: string
  shippingMethod: string
  paymentMethod: string
}

const initialFormData: FormData = {
  email: '',
  phone: '',
  firstName: '',
  lastName: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'US',
  shippingMethod: 'standard',
  paymentMethod: 'card',
}

export default function CheckoutPage() {
  const { items, getSubtotal } = useCartStore()
  const [currentStep, setCurrentStep] = useState<Step>('information')
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const subtotal = getSubtotal()
  const shipping = subtotal > 100 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)

  const validateStep = (step: Step): boolean => {
    const newErrors: Partial<FormData> = {}

    if (step === 'information') {
      if (!formData.email) newErrors.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email'
      if (!formData.phone) newErrors.phone = 'Phone is required'
      if (!formData.firstName) newErrors.firstName = 'First name is required'
      if (!formData.lastName) newErrors.lastName = 'Last name is required'
    }

    if (step === 'shipping') {
      if (!formData.address1) newErrors.address1 = 'Address is required'
      if (!formData.city) newErrors.city = 'City is required'
      if (!formData.state) newErrors.state = 'State is required'
      if (!formData.postalCode) newErrors.postalCode = 'Postal code is required'
    }

    if (step === 'payment') {
      if (!formData.paymentMethod) newErrors.paymentMethod = 'Select a payment method'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateStep(currentStep)) {
      if (currentStepIndex < steps.length - 1) {
        setCurrentStep(steps[currentStepIndex + 1].id)
      }
    }
  }

  const goToStep = (step: Step) => {
    const stepIndex = steps.findIndex((s) => s.id === step)
    if (stepIndex <= currentStepIndex || validateStep(currentStep)) {
      setCurrentStep(step)
    }
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  if (items.length === 0) {
    return (
      <main className="pt-16 min-h-screen bg-nutriva-warm-white">
        <Navbar />
        <Container size="xl" className="py-20 text-center">
          <p className="text-nutriva-muted-gray mb-4">Your cart is empty</p>
          <Link href="/products"><Button>Continue Shopping</Button></Link>
        </Container>
        <Footer />
      </main>
    )
  }

  return (
    <main className="pt-16 min-h-screen bg-nutriva-warm-white">
      <Navbar />

      <Container size="xl" className="py-12">
        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      index < currentStepIndex
                        ? 'bg-nutriva-forest-deep text-white'
                        : index === currentStepIndex
                        ? 'bg-nutriva-emerald text-white'
                        : 'bg-nutriva-mint-soft text-nutriva-sage'
                    }`}
                  >
                    {index < currentStepIndex ? <Check size={16} /> : index + 1}
                  </div>
                  <span
                    className={`hidden sm:block font-medium text-sm ${
                      index <= currentStepIndex ? 'text-nutriva-charcoal' : 'text-nutriva-muted-gray'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`hidden lg:block w-24 h-1 mx-4 rounded transition-colors ${
                      index < currentStepIndex ? 'bg-nutriva-forest-deep' : 'bg-nutriva-mint-soft'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Contact Information */}
              {currentStep === 'information' && (
                <motion.div
                  key="information"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <SectionHeading title="Contact Information" subtitle="We'll send order updates to this email" />
                  <div className="mt-8 space-y-6">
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
                          className={`w-full px-4 py-3 border rounded-xl ${
                            errors.firstName ? 'border-red-300' : 'border-nutriva-mint-soft'
                          } focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white`}
                        />
                        {errors.firstName && <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>}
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
                          className={`w-full px-4 py-3 border rounded-xl ${
                            errors.lastName ? 'border-red-300' : 'border-nutriva-mint-soft'
                          } focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white`}
                        />
                        {errors.lastName && <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>}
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
                        className={`w-full px-4 py-3 border rounded-xl ${
                          errors.email ? 'border-red-300' : 'border-nutriva-mint-soft'
                        } focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white`}
                      />
                      {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                        Phone *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-xl ${
                          errors.phone ? 'border-red-300' : 'border-nutriva-mint-soft'
                        } focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white`}
                      />
                      {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                    </div>
                  </div>
                  <div className="mt-8 flex justify-end">
                    <Button type="submit" size="lg">
                      Continue to Shipping
                      <ChevronRight size={18} className="ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Shipping Address */}
              {currentStep === 'shipping' && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <SectionHeading title="Shipping Address" subtitle="Where should we send your order?" />
                  <div className="mt-8 space-y-6">
                    <div>
                      <label htmlFor="address1" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                        Address *
                      </label>
                      <input
                        id="address1"
                        type="text"
                        value={formData.address1}
                        onChange={(e) => handleChange('address1', e.target.value)}
                        placeholder="Street address"
                        className={`w-full px-4 py-3 border rounded-xl ${
                          errors.address1 ? 'border-red-300' : 'border-nutriva-mint-soft'
                        } focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white`}
                      />
                      {errors.address1 && <p className="mt-1 text-sm text-red-500">{errors.address1}</p>}
                    </div>
                    <div>
                      <label htmlFor="address2" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                        Apartment, suite, etc. (optional)
                      </label>
                      <input
                        id="address2"
                        type="text"
                        value={formData.address2}
                        onChange={(e) => handleChange('address2', e.target.value)}
                        className="w-full px-4 py-3 border border-nutriva-mint-soft rounded-xl focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white"
                      />
                    </div>
                    <div className="grid sm:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="city" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                          City *
                        </label>
                        <input
                          id="city"
                          type="text"
                          value={formData.city}
                          onChange={(e) => handleChange('city', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-xl ${
                            errors.city ? 'border-red-300' : 'border-nutriva-mint-soft'
                          } focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white`}
                        />
                        {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city}</p>}
                      </div>
                      <div>
                        <label htmlFor="state" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                          State *
                        </label>
                        <input
                          id="state"
                          type="text"
                          value={formData.state}
                          onChange={(e) => handleChange('state', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-xl ${
                            errors.state ? 'border-red-300' : 'border-nutriva-mint-soft'
                          } focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white`}
                        />
                        {errors.state && <p className="mt-1 text-sm text-red-500">{errors.state}</p>}
                      </div>
                      <div>
                        <label htmlFor="postalCode" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                          ZIP Code *
                        </label>
                        <input
                          id="postalCode"
                          type="text"
                          value={formData.postalCode}
                          onChange={(e) => handleChange('postalCode', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-xl ${
                            errors.postalCode ? 'border-red-300' : 'border-nutriva-mint-soft'
                          } focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white`}
                        />
                        {errors.postalCode && <p className="mt-1 text-sm text-red-500">{errors.postalCode}</p>}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-sm font-medium text-nutriva-charcoal mb-2">
                        Country *
                      </label>
                      <select
                        id="country"
                        value={formData.country}
                        onChange={(e) => handleChange('country', e.target.value)}
                        className="w-full px-4 py-3 border border-nutriva-mint-soft rounded-xl focus:outline-none focus:ring-2 focus:ring-nutriva-sage bg-white"
                      >
                        <option value="US">United States</option>
                        <option value="CA">Canada</option>
                        <option value="UK">United Kingdom</option>
                        <option value="AU">Australia</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-8 flex justify-between">
                    <Button variant="ghost" size="lg" onClick={() => setCurrentStep('information')}>
                      <ChevronRight size={18} className="mr-2 rotate-180" />
                      Back
                    </Button>
                    <Button type="submit" size="lg">
                      Continue to Payment
                      <ChevronRight size={18} className="ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment */}
              {currentStep === 'payment' && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <SectionHeading title="Payment Method" subtitle="Choose how you'd like to pay" />
                  <div className="mt-8 space-y-4">
                    {[
                      { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, Amex' },
                      { id: 'paypal', label: 'PayPal', desc: 'Pay with your PayPal account' },
                      { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive your order' },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className={`relative flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${
                          formData.paymentMethod === method.id
                            ? 'border-nutriva-forest-deep bg-nutriva-botanical-light'
                            : 'border-nutriva-mint-soft hover:border-nutriva-sage'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={formData.paymentMethod === method.id}
                          onChange={(e) => handleChange('paymentMethod', e.target.value)}
                          className="sr-only"
                        />
                        <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0 transition-colors">
                          <div
                            className={`w-2.5 h-2.5 rounded-full transition-all ${
                              formData.paymentMethod === method.id
                                ? 'bg-nutriva-forest-deep'
                                : 'bg-transparent'
                            }`}
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-nutriva-charcoal">{method.label}</p>
                          <p className="text-sm text-nutriva-muted-gray">{method.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.paymentMethod && <p className="text-sm text-red-500">{errors.paymentMethod}</p>}
                  <div className="mt-8 flex justify-between">
                    <Button variant="ghost" size="lg" onClick={() => setCurrentStep('shipping')}>
                      <ChevronRight size={18} className="mr-2 rotate-180" />
                      Back
                    </Button>
                    <Button type="submit" size="lg">
                      Continue to Review
                      <ChevronRight size={18} className="ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Review Order */}
              {currentStep === 'review' && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <SectionHeading title="Review Your Order" subtitle="Please verify all details before placing your order" />
                  <div className="mt-8 space-y-8">
                    <div className="bg-white border border-nutriva-mint-soft rounded-2xl p-6">
                      <h4 className="font-heading text-lg font-light text-nutriva-charcoal mb-4">Contact Information</h4>
                      <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <p><span className="text-nutriva-muted-gray">Email:</span> <span className="ml-2">{formData.email}</span></p>
                        <p><span className="text-nutriva-muted-gray">Phone:</span> <span className="ml-2">{formData.phone}</span></p>
                        <p className="sm:col-span-2"><span className="text-nutriva-muted-gray">Name:</span> <span className="ml-2">{formData.firstName} {formData.lastName}</span></p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep('information')} className="mt-4">
                        Edit
                      </Button>
                    </div>

                    <div className="bg-white border border-nutriva-mint-soft rounded-2xl p-6">
                      <h4 className="font-heading text-lg font-light text-nutriva-charcoal mb-4">Shipping Address</h4>
                      <p className="text-sm text-nutriva-muted-gray mb-1">{formData.firstName} {formData.lastName}</p>
                      <p className="text-sm text-nutriva-muted-gray mb-1">{formData.address1}</p>
                      {formData.address2 && <p className="text-sm text-nutriva-muted-gray mb-1">{formData.address2}</p>}
                      <p className="text-sm text-nutriva-muted-gray mb-1">{formData.city}, {formData.state} {formData.postalCode}</p>
                      <p className="text-sm text-nutriva-muted-gray">{formData.country}</p>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep('shipping')} className="mt-4">
                        Edit
                      </Button>
                    </div>

                    <div className="bg-white border border-nutriva-mint-soft rounded-2xl p-6">
                      <h4 className="font-heading text-lg font-light text-nutriva-charcoal mb-4">Payment Method</h4>
                      <p className="text-nutriva-charcoal">
                        {{
                          card: 'Credit / Debit Card',
                          paypal: 'PayPal',
                          cod: 'Cash on Delivery',
                        }[formData.paymentMethod]}
                      </p>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep('payment')} className="mt-4">
                        Edit
                      </Button>
                    </div>

                    <div className="bg-white border border-nutriva-mint-soft rounded-2xl p-6">
                      <h4 className="font-heading text-lg font-light text-nutriva-charcoal mb-4">Order Items</h4>
                      <div className="space-y-3 mb-4">
                        {items.map((item) => (
                          <div key={item.productId} className="flex justify-between text-sm">
                            <span className="text-nutriva-muted-gray">{item.product.name} × {item.quantity}</span>
                            <span className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-nutriva-mint-soft pt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-nutriva-muted-gray">Subtotal</span>
                          <span className="font-medium">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-nutriva-muted-gray">Shipping</span>
                          <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-nutriva-muted-gray">Tax</span>
                          <span className="font-medium">${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-base font-medium border-t border-nutriva-mint-soft pt-2">
                          <span>Total</span>
                          <span className="text-nutriva-forest-deep">${total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between">
                    <Button variant="ghost" size="lg" onClick={() => setCurrentStep('payment')}>
                      <ChevronRight size={18} className="mr-2 rotate-180" />
                      Back
                    </Button>
                    <Button type="submit" size="lg" className="min-w-[200px]">
                      Place Order
                    </Button>
                  </div>
                </motion.div>
              )}
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-nutriva-mint-soft p-8 sticky top-24 h-fit shadow-sm"
            >
              <h3 className="font-heading text-xl font-light tracking-tight text-nutriva-charcoal mb-6">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-3">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-nutriva-mint-soft flex-shrink-0">
                      <img
                        src={item.product.images[0] || '/placeholder\.svg'}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading text-sm font-light text-nutriva-charcoal truncate">
                        {item.product.name}
                      </p>
                      <p className="text-nutriva-muted-gray text-sm">Qty: {item.quantity}</p>
                      <p className="text-nutriva-forest-deep font-medium text-sm">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-nutriva-mint-soft pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-nutriva-muted-gray">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-nutriva-muted-gray">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-nutriva-muted-gray">Estimated Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-medium border-t border-nutriva-mint-soft pt-2">
                  <span>Total</span>
                  <span className="text-nutriva-forest-deep">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-nutriva-mint-soft space-y-3 text-sm text-nutriva-muted-gray">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-nutriva-botanical-light flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-nutriva-emerald">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </div>
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-nutriva-botanical-light flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-nutriva-emerald">
                      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                    </svg>
                  </div>
                  <span>Encrypted payment</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>

      <Footer />
    </main>
  )
}


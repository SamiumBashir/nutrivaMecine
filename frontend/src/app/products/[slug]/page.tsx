'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, ShoppingCart, Check, Truck, RotateCcw, Leaf } from 'lucide-react'
import { Container } from '@/components/shared/Container'
import { Button } from '@/components/shared/Button'
import { productApi } from '@/lib/api'
import { useCartStore } from '@/store/cartStore'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import type { Product } from '@/types/product'

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCartStore()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productApi.getBySlug(params.slug)
        setProduct(data)
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [params.slug])

  if (loading) {
    return (
      <main className="pt-16 min-h-screen bg-nutriva-warm-white">
        <Navbar />
        <Container size="xl" className="py-12">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="aspect-[4/5] bg-nutriva-mint-soft rounded-2xl animate-pulse" />
            <div className="space-y-6">
              <div className="h-4 bg-nutriva-mint-soft rounded w-1/4 animate-pulse" />
              <div className="h-8 bg-nutriva-mint-soft rounded w-3/4 animate-pulse" />
              <div className="h-20 bg-nutriva-mint-soft rounded w-full animate-pulse" />
              <div className="h-12 bg-nutriva-mint-soft rounded w-full animate-pulse" />
              <div className="h-12 bg-nutriva-mint-soft rounded w-1/2 animate-pulse" />
            </div>
          </div>
        </Container>
        <Footer />
      </main>
    )
  }

  if (!product) {
    return (
      <main className="pt-16 min-h-screen bg-nutriva-warm-white">
        <Navbar />
        <Container size="xl" className="py-12 text-center">
          <h1 className="font-heading text-3xl font-light text-nutriva-charcoal mb-4">Product not found</h1>
          <Button onClick={() => window.location.href = '/products'}>Browse Products</Button>
        </Container>
        <Footer />
      </main>
    )
  }

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0

  const handleAddToCart = () => {
    addItem(product, quantity)
  }

  return (
    <main className="pt-16 min-h-screen bg-nutriva-warm-white">
      <Navbar />

      <Container size="xl" className="py-12">
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center gap-2 text-sm text-nutriva-muted-gray">
            <li><a href="/" className="hover:text-nutriva-emerald">Home</a></li>
            <li>/</li>
            <li><a href="/products" className="hover:text-nutriva-emerald">Products</a></li>
            <li>/</li>
            <li className="text-nutriva-charcoal font-medium">{product.name}</li>
          </ol>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12"
        >
          {/* Product Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-nutriva-mint-soft">
              <img
                src={product.images[selectedImage] || '/placeholder\.svg'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discountPercent > 0 && (
                <span className="absolute top-4 left-4 bg-nutriva-forest-deep text-white px-3 py-1 rounded-full text-sm font-medium">
                  -{discountPercent}%
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImage === index
                        ? 'border-nutriva-forest-deep'
                        : 'border-transparent hover:border-nutriva-sage'
                    }`}
                  >
                    <img src={image} alt={`${product.name} view ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <span className="text-[10px] text-nutriva-sage font-medium uppercase tracking-wider block">
              {product.category}
            </span>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading text-3xl md:text-4xl font-light tracking-tight text-nutriva-charcoal"
            >
              {product.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="flex items-center gap-1 text-nutriva-sage">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
                <span className="text-nutriva-muted-gray ml-2">4.8 (124 reviews)</span>
              </div>
              {product.featured && (
                <span className="px-2 py-1 bg-nutriva-emerald/10 text-nutriva-emerald text-xs font-medium rounded-full">
                  Featured
                </span>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-baseline gap-4"
            >
              <span className="text-3xl font-medium text-nutriva-forest-deep">
                ${product.price.toFixed(2)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xl text-nutriva-muted-gray line-through">
                  ${product.compareAtPrice.toFixed(2)}
                </span>
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-nutriva-muted-gray text-base leading-relaxed"
            >
              {product.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <Button size="lg" onClick={handleAddToCart} className="flex-1 min-w-[200px]">
                <ShoppingCart size={18} />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg" className="flex-1 min-w-[200px]">
                <Leaf size={18} />
                View Ingredients
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="pt-6 border-t border-nutriva-mint-soft space-y-3"
            >
              <div className="flex items-center gap-3 text-sm text-nutriva-muted-gray">
                <div className="w-8 h-8 rounded-full bg-nutriva-botanical-light flex items-center justify-center">
                  <Truck size={16} className="text-nutriva-emerald" />
                </div>
                <span>Free shipping on orders over $100</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-nutriva-muted-gray">
                <div className="w-8 h-8 rounded-full bg-nutriva-botanical-light flex items-center justify-center">
                  <RotateCcw size={16} className="text-nutriva-emerald" />
                </div>
                <span>30-day easy returns</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-nutriva-muted-gray">
                <div className="w-8 h-8 rounded-full bg-nutriva-botanical-light flex items-center justify-center">
                  <Check size={16} className="text-nutriva-emerald" />
                </div>
                <span>Secure checkout guaranteed</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Product Details Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <div className="border border-nutriva-mint-soft rounded-2xl overflow-hidden">
            <div className="flex border-b border-nutriva-mint-soft">
              {['Ingredients', 'Benefits', 'Usage', 'Reviews'].map((tab) => (
                <button
                  key={tab}
                  className="px-6 py-4 font-medium text-sm text-nutriva-muted-gray hover:text-nutriva-charcoal hover:bg-nutriva-botanical-light transition-colors border-b-2 border-transparent"
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="p-8 space-y-8">
              <div>
                <h3 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal mb-4">
                  Key Ingredients
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.ingredients.map((ingredient, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-nutriva-warm-white rounded-xl">
                      <div className="w-10 h-10 rounded-full bg-nutriva-botanical-light flex items-center justify-center">
                        <Leaf size={16} className="text-nutriva-emerald" />
                      </div>
                      <span className="font-medium text-nutriva-charcoal">{ingredient}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal mb-4">
                  Benefits
                </h3>
                <ul className="space-y-3">
                  {product.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3 text-nutriva-muted-gray">
                      <Check size={18} className="text-nutriva-emerald shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-heading text-lg font-light tracking-tight text-nutriva-charcoal mb-4">
                  Suggested Use
                </h3>
                <p className="text-nutriva-muted-gray leading-relaxed">
                  Take 2 capsules daily with water, preferably with a meal. For best results, use consistently as part of your daily wellness routine.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>

      <Footer />
    </main>
  )
}


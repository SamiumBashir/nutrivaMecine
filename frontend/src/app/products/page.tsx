'use client'

import { useState, useEffect, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/shared/Container'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ProductCard } from '@/components/products/ProductCard'
import { ProductFilters } from '@/components/products/ProductFilters'
import { productApi } from '@/lib/api'
import type { Product, Category, ProductFilters as ProductFiltersType } from '@/types/product'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [totalPages, setTotalPages] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState<ProductFiltersType>({
    category: '',
    sort: 'newest',
    page: 1,
    limit: 12,
  })

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = {
        page: filters.page.toString(),
        limit: filters.limit.toString(),
      }
      if (filters.category) params.category = filters.category
      if (filters.sort) params.sort = filters.sort

      const response = await productApi.getAll(params)
      setProducts(response.products)
      setTotalPages(response.totalPages)
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await productApi.getCategories()
      setCategories(response)
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [filters])

  const handleCategoryChange = (category: string) => {
    setFilters((prev) => ({ ...prev, category, page: 1 }))
  }

  const handleSortChange = (sort: ProductFiltersType['sort']) => {
    setFilters((prev) => ({ ...prev, sort, page: 1 }))
  }

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }))
  }

  const handleClearFilters = () => {
    setFilters({ category: '', sort: 'newest', page: 1, limit: 12 })
  }

  return (
    <main className="pt-16 min-h-screen bg-nutriva-warm-white">
      <Navbar />

      <div className="bg-white border-b border-nutriva-mint-soft">
        <Container size="xl" className="py-12">
          <SectionHeading
            eyebrow="Product Collection"
            title="All Products"
            subtitle="Discover our complete range of science-backed wellness supplements."
            align="center"
          />
        </Container>
      </div>

      <Container size="xl" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Suspense fallback={<div className="h-14 animate-pulse bg-nutriva-mint-soft/40 rounded-xl" />}>
            <ProductFilters
              categories={categories}
              selectedCategory={filters.category}
              selectedSort={filters.sort}
              onClear={handleClearFilters}
            />
          </Suspense>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl overflow-hidden border border-nutriva-mint-soft animate-pulse"
              >
                <div className="aspect-[4/5] bg-nutriva-mint-soft" />
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-nutriva-mint-soft rounded w-1/4" />
                  <div className="h-6 bg-nutriva-mint-soft rounded w-3/4" />
                  <div className="h-4 bg-nutriva-mint-soft rounded w-1/2" />
                  <div className="h-10 bg-nutriva-mint-soft rounded w-full" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-nutriva-muted-gray text-lg">No products found</p>
            <button
              onClick={handleClearFilters}
              className="mt-4 text-nutriva-emerald hover:underline text-sm"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
              }}
            >
              {products.map((product) => (
                <motion.div key={product.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>

            {totalPages > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-12 flex items-center justify-center gap-2"
              >
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-nutriva-mint-soft rounded-xl text-sm text-nutriva-charcoal hover:bg-nutriva-mint-soft disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handlePageChange(i + 1)}
                    className={`w-10 h-10 rounded-xl text-sm font-medium transition-colors ${
                      currentPage === i + 1
                        ? 'bg-nutriva-forest-deep text-white'
                        : 'text-nutriva-charcoal hover:bg-nutriva-mint-soft'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-nutriva-mint-soft rounded-xl text-sm text-nutriva-charcoal hover:bg-nutriva-mint-soft disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </motion.div>
            )}
          </>
        )}
      </Container>

      <Footer />
    </main>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Filter, X } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Category } from '@/types/product'

interface ProductFiltersProps {
  categories: Category[]
  selectedCategory?: string
  selectedSort?: string
  onClear: () => void
}

export function ProductFilters({ categories, selectedCategory, selectedSort, onClear }: ProductFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateParams = (params: Record<string, string>) => {
    const newParams = new URLSearchParams(searchParams.toString())
    Object.entries(params).forEach(([key, value]) => {
      if (value) newParams.set(key, value)
      else newParams.delete(key)
    })
    router.push(`/products?${newParams.toString()}`)
  }

  const handleCategoryChange = (category: string) => {
    updateParams({ category, page: '1' })
  }

  const handleSortChange = (sort: string) => {
    updateParams({ sort, page: '1' })
  }

  const hasActiveFilters = selectedCategory || selectedSort

  return (
    <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleCategoryChange('')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory ? 'bg-nutriva-forest-deep text-white' : 'bg-white border border-nutriva-mint-soft text-nutriva-charcoal hover:bg-nutriva-mint-soft'}`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryChange(cat.slug)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === cat.slug ? 'bg-nutriva-forest-deep text-white' : 'bg-white border border-nutriva-mint-soft text-nutriva-charcoal hover:bg-nutriva-mint-soft'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-nutriva-muted-gray" />
          <select
            value={selectedSort || 'newest'}
            onChange={(e) => handleSortChange(e.target.value)}
            className="pl-10 pr-8 py-2 border border-nutriva-mint-soft rounded-xl bg-white text-sm text-nutriva-charcoal focus:outline-none focus:ring-2 focus:ring-nutriva-sage appearance-none"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="best-selling">Best Selling</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {hasActiveFilters && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClear}
            className="flex items-center gap-1 px-4 py-2 bg-white border border-nutriva-mint-soft rounded-xl text-sm text-nutriva-muted-gray hover:bg-nutriva-mint-soft hover:text-nutriva-forest-deep transition-colors"
          >
            <X size={14} />
            Clear
          </motion.button>
        )}
      </div>
    </div>
  )
}

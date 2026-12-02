'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { useProducts } from '@/hooks/useProducts'
import { ProductCard } from '@/components/products/ProductCard'

function ProductsContent() {
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState({
    platform: 'all',
    category: 'all',
    priceRange: [0, 1000],
  })

  useEffect(() => {
    const platform = searchParams.get('platform')
    const category = searchParams.get('category')
    const discount = searchParams.get('discount')

    setFilters({
      platform: platform || 'all',
      category: category || 'all',
      priceRange: discount === 'true' ? [0, 1000] : [0, 1000],
    })
  }, [searchParams])

  const { products, loading } = useProducts({
    platform: filters.platform === 'all' ? undefined : filters.platform,
    category: filters.category === 'all' ? undefined : filters.category,
    minPrice: filters.priceRange[0],
    maxPrice: filters.priceRange[1],
  })

  return (
    <div className="pt-20 pb-20 bg-background-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-gradient">Products</span>
          </h1>
          <p className="text-text-secondary text-lg">
            Browse our complete collection of gaming products
          </p>
        </motion.div>

        {/* Filters and Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-effect p-6 rounded-2xl h-fit"
          >
            <h2 className="text-xl font-bold mb-6">Filters</h2>

            {/* Platform Filter */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Platform</h3>
              <div className="space-y-2">
                {['All', 'PlayStation', 'Xbox', 'Nintendo'].map((platform) => (
                  <label key={platform} className="flex items-center space-x-2 cursor-pointer hover:text-accent-primary transition-colors">
                    <input
                      type="radio"
                      name="platform"
                      value={platform}
                      checked={filters.platform === platform.toLowerCase()}
                      onChange={(e) => setFilters({ ...filters, platform: e.target.value })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{platform}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Category</h3>
              <div className="space-y-2">
                {['All', 'Games', 'Consoles', 'Accessories', 'Collectibles'].map((category) => (
                  <label key={category} className="flex items-center space-x-2 cursor-pointer hover:text-accent-primary transition-colors">
                    <input
                      type="checkbox"
                      name="category"
                      value={category}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-semibold mb-3">Price Range</h3>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={filters.priceRange[1]}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      priceRange: [filters.priceRange[0], parseInt(e.target.value)],
                    })
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-text-secondary">
                  <span>${filters.priceRange[0]}</span>
                  <span>${filters.priceRange[1]}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 glass-effect rounded-2xl"
              >
                <p className="text-text-secondary text-lg">Loading products...</p>
              </motion.div>
            ) : products.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 glass-effect rounded-2xl"
              >
                <p className="text-text-secondary text-lg">No products found</p>
                <p className="text-text-secondary text-sm mt-2">Try adjusting your filters</p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            )}

            {!loading && products.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 text-center text-text-secondary"
              >
                <p>Showing {products.length} products</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="pt-20 pb-20 bg-background-primary min-h-screen flex items-center justify-center"><p>Loading...</p></div>}>
      <ProductsContent />
    </Suspense>
  )
}

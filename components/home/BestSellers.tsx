'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Star, ShoppingCart } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useCartStore } from '@/store/cartStore'

interface Product {
  id: string
  name: string
  price: number
  rating: number
  image_url: string
  description?: string
  original_price?: number
  discount_percentage?: number
  category?: string
  platform?: string
  product_type?: string
  condition?: string
  stock?: number
  sku?: string
}

export function BestSellers() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [addedId, setAddedId] = useState<string | null>(null)
  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products?maxPrice=500')
        const data = await res.json()
        const products = Array.isArray(data) ? data : data.products || []
        setProducts(products.slice(0, 4))
      } catch (error) {
        console.error('Failed to fetch products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <section className="py-20 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Best Sellers</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Discover what gamers are loving right now
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            <div className="col-span-full text-center text-text-secondary">Loading...</div>
          ) : (
            products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card-hover group overflow-hidden"
              >
                {/* Product Image */}
                <div className="relative h-48 bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Product Info */}
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-accent-primary transition-colors">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-accent-primary text-accent-primary'
                            : 'text-text-secondary'
                        }`}
                      />
                    ))}
                    <span className="text-xs text-text-secondary ml-1">({product.rating})</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-accent-primary">
                      ${product.price}
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => {
                        addItem({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image_url: product.image_url,
                          description: product.description || '',
                          original_price: product.original_price || product.price,
                          discount_percentage: product.discount_percentage || 0,
                          category: product.category || 'Games',
                          platform: product.platform || 'Multi',
                          product_type: product.product_type || 'Game',
                          condition: product.condition || 'new',
                          stock: product.stock || 999,
                          rating: product.rating || 4.5,
                          sku: product.sku || '',
                        })
                        setAddedId(product.id)
                        setTimeout(() => setAddedId(null), 2000)
                      }}
                      className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>{addedId === product.id ? '✓ Added!' : 'Add'}</span>
                    </button>
                    <Link
                      href={`/products/${product.id}`}
                      className="flex-1 btn-outline text-sm"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center pt-12"
        >
          <Link href="/products" className="btn-primary inline-flex items-center space-x-2">
            <span>View All Products</span>
            <span>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

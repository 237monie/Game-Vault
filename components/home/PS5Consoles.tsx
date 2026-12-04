'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import type { Product as CartProduct } from '@/types'

interface Product {
  id: string
  name: string
  price: number
  image_url: string
  description?: string
  original_price?: number
  discount_percentage?: number
  category?: string
  platform?: string
  product_type?: string
  condition?: string
  stock?: number
  rating?: number
  sku?: string
}

// Wolverine LE, Spider-Man 2 LE, PS5 Slim Disc, PS5 Slim Digital, PS5 Pro, Xbox Series X
const FEATURED_IDS = ['54', '55', '33', '34', '41', '35']

export function PS5Consoles() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [addedId, setAddedId] = useState<string | null>(null)
  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products?category=Consoles')
        const data = await res.json()
        const all: Product[] = Array.isArray(data) ? data : data.products || []
        setProducts(
          FEATURED_IDS.map((id) => all.find((p) => p.id === id)).filter((p): p is Product => Boolean(p))
        )
      } catch (error) {
        console.error('Failed to fetch PS5 consoles:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (loading || products.length === 0) return null

  return (
    <section className="py-20 bg-gradient-to-b from-background-primary via-purple-950/20 to-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Featured Consoles</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Experience next-gen gaming with the latest PlayStation and Xbox consoles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card-hover group overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative h-56 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="p-4 space-y-3">
                <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-accent-primary transition-colors">
                  {product.name}
                </h3>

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
                      addItem(product as unknown as CartProduct, 1)
                      setAddedId(product.id)
                      setTimeout(() => setAddedId(null), 2000)
                    }}
                    className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-2 hover:bg-accent-primary/30 transition-colors"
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
          ))}
        </div>
      </div>
    </section>
  )
}

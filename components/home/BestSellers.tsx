'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Star, ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useState } from 'react'

// Placeholder component - will be replaced with actual product data
interface Product {
  id: string
  name: string
  price: number
  rating: number
  image: string
}

const placeholderProducts: Product[] = [
  { id: '1', name: 'PlayStation 5 Slim', price: 499.99, rating: 4.8, image: '🎮' },
  { id: '2', name: 'Xbox Series X', price: 499.99, rating: 4.7, image: '🎮' },
  { id: '3', name: 'Nintendo Switch OLED', price: 349.99, rating: 4.6, image: '🎮' },
  { id: '4', name: 'Gaming Headset Pro', price: 199.99, rating: 4.5, image: '🎧' },
]

export function BestSellers() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)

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
          {placeholderProducts.map((product, index) => (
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
                <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {product.image}
                </div>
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
                    className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-2"
                    onMouseEnter={() => setSelectedProduct(product.id)}
                    onMouseLeave={() => setSelectedProduct(null)}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add</span>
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

'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { Star, ShoppingCart, Heart, Share2 } from 'lucide-react'

interface ProductDetailsPageProps {
  params: {
    id: string
  }
}

export default function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const productId = params.id

  return (
    <div className="pt-20 pb-20 bg-background-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/products" className="text-accent-primary hover:text-accent-secondary transition-colors">
            ← Back to Products
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-effect rounded-2xl p-8 flex items-center justify-center min-h-96"
          >
            <div className="text-9xl">📦</div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <span className="inline-block text-xs font-semibold text-accent-primary bg-accent-primary/10 px-3 py-1 rounded-full mb-4">
                PlayStation 5
              </span>
              <h1 className="text-5xl font-bold mb-4">
                Product Details {productId && `(ID: ${productId})`}
              </h1>
              <p className="text-text-secondary text-lg">
                Product details will load from the database in Phase 4
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < 4
                        ? 'fill-accent-primary text-accent-primary'
                        : 'text-text-secondary'
                    }`}
                  />
                ))}
              </div>
              <span className="text-text-secondary">(256 reviews)</span>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <span className="text-5xl font-bold text-accent-primary">
                  $59.99
                </span>
                <span className="text-2xl text-text-secondary line-through">
                  $69.99
                </span>
                <span className="inline-block bg-red-500 text-white px-3 py-1 rounded-lg font-bold">
                  -14%
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Description</h3>
              <p className="text-text-secondary leading-relaxed">
                Full product description will load from the database in Phase 4. This will include detailed information about the product, its features, and specifications.
              </p>
            </div>

            {/* Specifications */}
            <div className="glass-effect rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-semibold mb-4">Specifications</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-text-secondary">Platform</p>
                  <p className="font-semibold">PlayStation 5</p>
                </div>
                <div>
                  <p className="text-text-secondary">Type</p>
                  <p className="font-semibold">Digital Game</p>
                </div>
                <div>
                  <p className="text-text-secondary">Stock</p>
                  <p className="font-semibold text-green-400">In Stock (12 available)</p>
                </div>
                <div>
                  <p className="text-text-secondary">SKU</p>
                  <p className="font-semibold">PS5-SAMPLE-001</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4 pt-6 border-t border-white/10">
              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="font-semibold">Quantity:</span>
                <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="font-bold"
                  >
                    −
                  </button>
                  <span className="w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Buy Buttons */}
              <div className="flex gap-4">
                <button className="btn-primary flex-1 flex items-center justify-center space-x-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
                <button className="btn-secondary px-6 flex items-center justify-center space-x-2">
                  <Heart
                    className={`w-5 h-5 ${
                      isWishlisted ? 'fill-current' : ''
                    }`}
                    onClick={() => setIsWishlisted(!isWishlisted)}
                  />
                </button>
                <button className="btn-secondary px-6 flex items-center justify-center space-x-2">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              <button className="w-full btn-outline">
                Buy Now
              </button>
            </div>

            {/* Shipping Info */}
            <div className="glass-effect rounded-xl p-6 space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🚚</span>
                <div>
                  <p className="font-semibold">Free Shipping on Orders Over $50</p>
                  <p className="text-text-secondary text-xs">Applies to this product</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">↩️</span>
                <div>
                  <p className="font-semibold">30-Day Returns</p>
                  <p className="text-text-secondary text-xs">Easy returns and exchanges</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold mb-8">Related Products</h2>
          <div className="glass-effect rounded-2xl p-8 text-center">
            <p className="text-text-secondary">
              Related products will load from the database in Phase 4
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

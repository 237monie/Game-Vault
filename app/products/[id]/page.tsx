'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Star, ShoppingCart, Heart, Share2 } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import type { Product as CartProduct } from '@/types'

interface Product {
  id: string
  name: string
  description: string
  price: number
  original_price: number
  discount_percentage: number
  image_url: string
  category: string
  platform: string
  product_type: string
  condition: string
  stock: number
  rating: number
  sku: string
}

interface ProductDetailsPageProps {
  params: {
    id: string
  }
}

export default function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [added, setAdded] = useState(false)
  const { addItem } = useCartStore()
  const productId = params.id

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch('/api/products')
        const data = await res.json()
        const products = Array.isArray(data) ? data : data.products || []
        const found = products.find((p: Product) => p.id === productId)
        setProduct(found || null)
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [productId])

  const handleAddToCart = () => {
    if (product) {
      addItem(product as unknown as CartProduct, quantity)
      setAdded(true)
      setTimeout(() => setAdded(false), 2000)
    }
  }

  if (loading) {
    return (
      <div className="pt-20 pb-20 bg-background-primary min-h-screen flex items-center justify-center">
        <div className="text-text-secondary">Loading product...</div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="pt-20 pb-20 bg-background-primary min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Link href="/products" className="btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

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
            className="glass-effect rounded-2xl p-8 flex items-center justify-center min-h-96 overflow-hidden"
          >
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full max-h-[32rem] object-contain rounded-lg"
            />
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
                {product.category}
              </span>
              <h1 className="text-5xl font-bold mb-4">{product.name}</h1>
              <p className="text-text-secondary text-lg">{product.product_type}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-accent-primary text-accent-primary'
                        : 'text-text-secondary'
                    }`}
                  />
                ))}
              </div>
              <span className="text-text-secondary">({product.rating} rating)</span>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <span className="text-5xl font-bold text-accent-primary">
                  ${product.price.toFixed(2)}
                </span>
                {product.original_price > product.price && (
                  <>
                    <span className="text-2xl text-text-secondary line-through">
                      ${product.original_price.toFixed(2)}
                    </span>
                    <span className="inline-block bg-red-500 text-white px-3 py-1 rounded-lg font-bold">
                      -{product.discount_percentage}%
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Description</h3>
              <p className="text-text-secondary leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Specifications */}
            <div className="glass-effect rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-semibold mb-4">Specifications</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-text-secondary">Platform</p>
                  <p className="font-semibold">{product.platform}</p>
                </div>
                <div>
                  <p className="text-text-secondary">Type</p>
                  <p className="font-semibold">{product.product_type}</p>
                </div>
                <div>
                  <p className="text-text-secondary">Stock</p>
                  <p className={`font-semibold ${product.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                  </p>
                </div>
                <div>
                  <p className="text-text-secondary">SKU</p>
                  <p className="font-semibold">{product.sku}</p>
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
                    className="font-bold hover:text-accent-primary"
                  >
                    −
                  </button>
                  <span className="w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="font-bold hover:text-accent-primary"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Buy Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="btn-primary flex-1 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>{added ? '✓ Added to Cart!' : 'Add to Cart'}</span>
                </button>
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="btn-secondary px-6 flex items-center justify-center space-x-2"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isWishlisted ? 'fill-current text-red-500' : ''
                    }`}
                  />
                </button>
              </div>

              <Link href="/checkout" className="w-full block text-center btn-outline py-3">
                Buy Now
              </Link>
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
      </div>
    </div>
  )
}

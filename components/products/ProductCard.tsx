'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, ShoppingCart } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/utils/formatting'
import { useCartStore } from '@/store/cartStore'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'featured'
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    setIsAdding(true)

    try {
      addItem(product, 1)
      // Could add a toast notification here
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <Link href={`/products/${product.id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className={variant === 'featured' ? 'glass-card-hover group overflow-hidden' : 'glass-card group overflow-hidden'}
      >
        {/* Product Image */}
        <div className="relative h-48 bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center overflow-hidden">
          <img
            src={product.image_url}
            alt={product.name}
            className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              const img = e.target as HTMLImageElement
              img.style.display = 'none'
              const fallback = document.createElement('div')
              fallback.className = 'text-6xl'
              fallback.textContent = '📦'
              img.parentElement?.appendChild(fallback)
            }}
          />

          {product.discount_percentage && product.discount_percentage > 0 && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-lg font-bold text-sm">
              -{product.discount_percentage}%
            </div>
          )}

          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-3">
          {/* Platform Badge */}
          {product.platform && (
            <span className="inline-block text-xs font-semibold text-accent-primary bg-accent-primary/10 px-2 py-1 rounded-full">
              {product.platform}
            </span>
          )}

          {/* Product Name */}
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
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-accent-primary">
              {formatPrice(product.price)}
            </span>
            {product.original_price && product.original_price > product.price && (
              <span className="text-sm text-text-secondary line-through">
                {formatPrice(product.original_price)}
              </span>
            )}
          </div>

          {/* Category and Stock */}
          <div className="flex items-center justify-between text-sm text-text-secondary">
            <span>{product.category}</span>
            <span className={product.stock > 5 ? 'text-green-400' : 'text-orange-400'}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || isAdding}
              className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{isAdding ? 'Adding...' : 'Add'}</span>
            </button>
            <button className="flex-1 btn-outline text-sm">
              View
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

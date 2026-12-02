'use client'

import { useEffect, useState } from 'react'
import { Product } from '@/types'

interface UseProductsOptions {
  platform?: string
  category?: string
  minPrice?: number
  maxPrice?: number
}

export function useProducts(options?: UseProductsOptions) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const params = new URLSearchParams()

        if (options?.platform) params.append('platform', options.platform)
        if (options?.category) params.append('category', options.category)
        if (options?.minPrice !== undefined) params.append('minPrice', options.minPrice.toString())
        if (options?.maxPrice !== undefined) params.append('maxPrice', options.maxPrice.toString())

        const response = await fetch(`/api/products?${params.toString()}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch products')
        }

        setProducts(data.products)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [options?.platform, options?.category, options?.minPrice, options?.maxPrice])

  return { products, loading, error }
}

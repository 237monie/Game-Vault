import { NextResponse, NextRequest } from 'next/server'
import { readFile } from 'fs/promises'
import { join } from 'path'

const PRODUCTS_FILE = join(process.cwd(), 'data', 'products.json')

export async function GET(request: NextRequest) {
  try {
    // Read products from file each time to ensure fresh data
    const data = await readFile(PRODUCTS_FILE, 'utf-8')
    const products = JSON.parse(data)

    const { searchParams } = new URL(request.url)
    const platform = searchParams.get('platform')
    const category = searchParams.get('category')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')

    let filtered = [...products]

    if (platform && platform !== 'all') {
      const wanted = platform.toLowerCase()
      filtered = filtered.filter((p) => {
        const pl = p.platform.toLowerCase()
        return wanted === 'playstation' ? pl.startsWith('ps') : pl === wanted
      })
    }

    if (category && category !== 'all') {
      const wanted = category.toLowerCase().split(',').map((c) => c.trim())
      filtered = filtered.filter((p) => wanted.includes(p.category.toLowerCase()))
    }

    if (minPrice) {
      filtered = filtered.filter(p => p.price >= parseFloat(minPrice))
    }

    if (maxPrice) {
      filtered = filtered.filter(p => p.price <= parseFloat(maxPrice))
    }

    return NextResponse.json({
      products: filtered,
      total: filtered.length
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

import { readFile, writeFile } from 'fs/promises'
import { join } from 'path'
import { NextRequest, NextResponse } from 'next/server'

const PRODUCTS_FILE = join(process.cwd(), 'data', 'products.json')
const ADMIN_PASSWORD = 'admin123'

async function getProducts() {
  const data = await readFile(PRODUCTS_FILE, 'utf-8')
  return JSON.parse(data)
}

async function saveProducts(products: any) {
  await writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2))
}

export async function POST(request: NextRequest) {
  try {
    const { action, password, product } = await request.json()

    if (password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
    }

    const products = await getProducts()

    if (action === 'add') {
      const newProduct = {
        ...product,
        id: (Math.max(...products.map((p: any) => parseInt(p.id))) + 1).toString(),
      }
      products.push(newProduct)
      await saveProducts(products)
      return NextResponse.json(newProduct, { status: 201 })
    }

    if (action === 'edit') {
      const index = products.findIndex((p: any) => p.id === product.id)
      if (index !== -1) {
        products[index] = product
        await saveProducts(products)
        return NextResponse.json(product)
      }
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    if (action === 'delete') {
      const filtered = products.filter((p: any) => p.id !== product.id)
      await saveProducts(filtered)
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 })
  }
}

'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, LogOut } from 'lucide-react'

interface Product {
  id: string
  name: string
  price: number
  original_price: number
  image_url: string
  category: string
  platform: string
  stock: number
  rating?: number
}

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [message, setMessage] = useState('')
  const [imagePreview, setImagePreview] = useState<string>('')
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    original_price: '',
    image_url: '',
    category: 'Games',
    platform: 'PS5',
    stock: '',
  })

  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts()
    }
  }, [isAuthenticated])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/products')
      const data = await res.json()
      const productsList = Array.isArray(data) ? data : (data?.products || [])
      setProducts(productsList)
    } catch (error) {
      console.error('Failed to fetch products:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'admin123') {
      setIsAuthenticated(true)
      setLoginError('')
      setPassword('')
    } else {
      setLoginError('Incorrect password')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setPassword('')
    setShowAddForm(false)
    setEditingId(null)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        const res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'delete',
            password: 'admin123',
            product: { id },
          }),
        })
        if (res.ok) {
          setProducts(products.filter(p => p.id !== id))
          setMessage('Product deleted successfully!')
          setTimeout(() => setMessage(''), 2000)
        }
      } catch (error) {
        console.error('Failed to delete product:', error)
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        original_price: parseFloat(formData.original_price),
        stock: parseInt(formData.stock),
        rating: 4.5,
      }

      if (editingId) {
        const res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'edit',
            password: 'admin123',
            product: { ...productData, id: editingId },
          }),
        })
        if (res.ok) {
          setProducts(products.map(p =>
            p.id === editingId ? { ...p, ...productData } : p
          ))
          setMessage('Product updated successfully!')
        }
      } else {
        const res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'add',
            password: 'admin123',
            product: productData,
          }),
        })
        if (res.ok) {
          const newProduct = await res.json()
          setProducts([newProduct, ...products])
          setMessage('Product added successfully!')
        }
      }
      setTimeout(() => setMessage(''), 2000)
      resetForm()
    } catch (error) {
      console.error('Failed to submit product:', error)
      setMessage('Error saving product')
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const formDataToSend = new FormData()
      formDataToSend.append('file', file)

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formDataToSend,
      })

      if (res.ok) {
        const data = await res.json()
        setFormData({ ...formData, image_url: data.url })
        setImagePreview(data.url)
        setMessage('Image uploaded successfully!')
        setTimeout(() => setMessage(''), 2000)
      }
    } catch (error) {
      console.error('Upload failed:', error)
      setMessage('Image upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      original_price: product.original_price.toString(),
      image_url: product.image_url,
      category: product.category,
      platform: product.platform,
      stock: product.stock.toString(),
    })
    setImagePreview(product.image_url)
    setEditingId(product.id)
    setShowAddForm(true)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      original_price: '',
      image_url: '',
      category: 'Games',
      platform: 'PS5',
      stock: '',
    })
    setImagePreview('')
    setShowAddForm(false)
    setEditingId(null)
  }

  if (!isAuthenticated) {
    return (
      <div className="pt-20 pb-20 bg-background-primary min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-effect rounded-2xl p-8 max-w-md w-full mx-4"
        >
          <h1 className="text-3xl font-bold mb-2">
            <span className="text-gradient">Admin Access</span>
          </h1>
          <p className="text-text-secondary mb-6">Enter password to access the dashboard</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setLoginError('')
                }}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent-primary"
                placeholder="Enter admin password"
                autoFocus
              />
              {loginError && (
                <p className="text-red-400 text-sm mt-2">{loginError}</p>
              )}
            </div>
            <button type="submit" className="w-full btn-primary">
              Unlock Dashboard
            </button>
          </form>

        </motion.div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-20 bg-background-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400"
          >
            {message}
          </motion.div>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex items-center justify-between"
        >
          <div>
            <h1 className="text-5xl font-bold mb-4">
              <span className="text-gradient">Admin Dashboard</span>
            </h1>
            <p className="text-text-secondary text-lg">
              Manage {products.length} products
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => {
                resetForm()
                setShowAddForm(!showAddForm)
              }}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>{showAddForm ? 'Cancel' : 'Add Product'}</span>
            </button>
            <button
              onClick={handleLogout}
              className="btn-secondary flex items-center space-x-2"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </motion.div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-2xl p-8 mb-8"
          >
            <h2 className="text-2xl font-bold mb-6">
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2">Product Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent-primary"
                  placeholder="e.g., PlayStation 5 Slim"
                  required
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium mb-2">Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent-primary"
                  placeholder="49.99"
                  required
                />
              </div>

              {/* Original Price */}
              <div>
                <label className="block text-sm font-medium mb-2">Original Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.original_price}
                  onChange={(e) => setFormData({ ...formData, original_price: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent-primary"
                  placeholder="59.99"
                  required
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-sm font-medium mb-2">Stock</label>
                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent-primary"
                  placeholder="10"
                  required
                />
              </div>

              {/* Platform */}
              <div>
                <label className="block text-sm font-medium mb-2">Platform</label>
                <select
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:border-accent-primary"
                >
                  <option value="PS5">PS5</option>
                  <option value="PS4">PS4</option>
                  <option value="Xbox">Xbox</option>
                  <option value="Nintendo">Nintendo</option>
                  <option value="Multi-Platform">Multi-Platform</option>
                </select>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:border-accent-primary"
                >
                  <option value="Games">Games</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Consoles">Consoles</option>
                  <option value="Collectibles">Collectibles</option>
                </select>
              </div>

              {/* Image Upload */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Product Image</label>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:border-accent-primary cursor-pointer disabled:opacity-50"
                    />
                    <p className="text-xs text-text-secondary mt-1">JPG, PNG, WebP (Max 5MB)</p>
                  </div>
                  {imagePreview && (
                    <div className="w-24 h-24 rounded-lg overflow-hidden border border-white/20">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
                {!formData.image_url && (
                  <p className="text-red-400 text-sm mt-2">Image is required</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2 flex gap-4">
                <button type="submit" className="flex-1 btn-primary">
                  {editingId ? 'Update Product' : 'Add Product'}
                </button>
                <button type="button" onClick={resetForm} className="flex-1 btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Products Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect rounded-2xl overflow-hidden"
        >
          {loading ? (
            <div className="p-8 text-center text-text-secondary">Loading products...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold">Product</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Platform</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Price</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Stock</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-text-secondary">
                        No products found. Click "Add Product" to create one.
                      </td>
                    </tr>
                  ) : (
                    products.map((product) => (
                    <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 font-medium">{product.name}</td>
                      <td className="px-6 py-4 text-text-secondary">{product.platform}</td>
                      <td className="px-6 py-4 text-text-secondary">{product.category}</td>
                      <td className="px-6 py-4 text-accent-primary font-semibold">${product.price}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${product.stock > 5 ? 'bg-green-500/20 text-green-400' : product.stock > 0 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-accent-primary"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-red-400"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/utils/formatting'

export default function CartPage() {
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const getSubtotal = useCartStore((state) => state.getSubtotal)
  const getShippingCost = useCartStore((state) => state.getShippingCost)
  const getTotalPrice = useCartStore((state) => state.getTotalPrice)

  if (items.length === 0) {
    return (
      <div className="pt-20 pb-20 bg-background-primary min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20 glass-effect rounded-2xl">
            <ShoppingCart className="w-20 h-20 mx-auto mb-6 text-text-secondary opacity-50" />
            <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
            <p className="text-text-secondary mb-8">
              Start shopping and add some amazing products to your cart
            </p>
            <Link href="/products" className="btn-primary inline-flex">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-20 bg-background-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-bold mb-12">
            <span className="text-gradient">Shopping Cart</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card p-6 flex gap-6"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-white/10 to-white/5 rounded-lg flex items-center justify-center text-4xl">
                    📦
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{item.product.name}</h3>
                    <p className="text-text-secondary text-sm mb-4">
                      {item.product.category}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-accent-primary">
                        {formatPrice(item.product.price)}
                      </span>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 glass-effect px-3 py-1 rounded-lg">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            className="font-bold text-sm"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            className="font-bold text-sm"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-text-secondary hover:text-red-500 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-effect rounded-2xl p-6 h-fit space-y-6"
            >
              <h2 className="text-2xl font-bold">Order Summary</h2>

              <div className="space-y-3 border-t border-white/10 pt-6">
                <div className="flex justify-between text-text-secondary">
                  <span>Subtotal</span>
                  <span>{formatPrice(getSubtotal())}</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Shipping</span>
                  <span>
                    {getShippingCost() === 0 ? (
                      <span className="text-accent-primary">Free</span>
                    ) : (
                      formatPrice(getShippingCost())
                    )}
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-accent-primary">{formatPrice(getTotalPrice())}</span>
              </div>

              <div className="space-y-3 pt-4">
                <Link
                  href="/checkout"
                  className="btn-primary w-full text-center py-3 text-lg font-bold"
                >
                  🛒 Proceed to Checkout
                </Link>

                <div className="border-t border-white/10 pt-4">
                  <Link
                    href="/products"
                    className="btn-secondary w-full text-center py-2"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

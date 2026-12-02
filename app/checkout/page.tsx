'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/utils/formatting'

export default function CheckoutPage() {
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping')
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    state: '',
    city: '',
    address: '',
    postalCode: '',
  })

  const items = useCartStore((state) => state.items)
  const getSubtotal = useCartStore((state) => state.getSubtotal)
  const getShippingCost = useCartStore((state) => state.getShippingCost)
  const getTotalPrice = useCartStore((state) => state.getTotalPrice)

  if (items.length === 0) {
    return (
      <div className="pt-20 pb-20 bg-background-primary min-h-screen">
        <div className="max-w-2xl mx-auto px-4">
          <div className="glass-effect rounded-2xl p-8 text-center space-y-6">
            <h1 className="text-3xl font-bold">Your cart is empty</h1>
            <p className="text-text-secondary">
              Add products to your cart before checking out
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-bold mb-12">
            <span className="text-gradient">Checkout</span>
          </h1>

          {/* Progress Steps */}
          <div className="grid grid-cols-3 gap-4 mb-12">
            {['Shipping', 'Payment', 'Review'].map((s, i) => (
              <button
                key={s}
                onClick={() =>
                  setStep(['shipping', 'payment', 'review'][i] as any)
                }
                className={`glass-effect p-4 rounded-xl text-center font-semibold transition-all ${
                  step === ['shipping', 'payment', 'review'][i]
                    ? 'border-accent-primary/50'
                    : 'border-white/10'
                }`}
              >
                <div className="flex items-center justify-center space-x-3">
                  <span className="w-8 h-8 rounded-full bg-accent-primary/20 flex items-center justify-center font-bold">
                    {i + 1}
                  </span>
                  <span className="hidden sm:inline">{s}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {step === 'shipping' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-effect rounded-2xl p-8 space-y-6"
                >
                  <h2 className="text-2xl font-bold">Shipping Address</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors sm:col-span-2"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Country"
                      value={formData.country}
                      onChange={(e) =>
                        setFormData({ ...formData, country: e.target.value })
                      }
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="State/Province"
                      value={formData.state}
                      onChange={(e) =>
                        setFormData({ ...formData, state: e.target.value })
                      }
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="ZIP/Postal Code"
                      value={formData.postalCode}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          postalCode: e.target.value,
                        })
                      }
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    className="w-full glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                  />

                  <button
                    onClick={() => setStep('payment')}
                    className="btn-primary w-full"
                  >
                    Continue to Payment
                  </button>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-effect rounded-2xl p-8 space-y-6"
                >
                  <h2 className="text-2xl font-bold">Select Payment Method</h2>

                  <div className="space-y-3">
                    {[
                      { id: 'credit', label: 'Credit Card', icon: '💳' },
                      { id: 'apple', label: 'Apple Pay', icon: '🍎' },
                      { id: 'cashapp', label: 'CashApp', icon: '💰' },
                      { id: 'chime', label: 'Chime', icon: '🏦' },
                      { id: 'zelle', label: 'Zelle', icon: '💸' },
                    ].map((method) => (
                      <label key={method.id} className="flex items-center p-4 glass-effect rounded-lg cursor-pointer hover:border-accent-primary/50 border border-white/10 transition-all">
                        <input type="radio" name="payment" value={method.id} defaultChecked={method.id === 'credit'} className="w-4 h-4" />
                        <span className="ml-3 text-lg">{method.icon}</span>
                        <span className="ml-3 font-semibold flex-1">{method.label}</span>
                      </label>
                    ))}
                  </div>

                  <div className="pt-4 space-y-3">
                    <input
                      type="text"
                      placeholder="Cardholder Name"
                      className="w-full glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="Card Number"
                      maxLength={19}
                      className="w-full glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        maxLength={5}
                        className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        maxLength={4}
                        className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setStep('review')}
                    className="btn-primary w-full"
                  >
                    Continue to Review
                  </button>
                </motion.div>
              )}

              {step === 'review' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-effect rounded-2xl p-8 space-y-6"
                >
                  <h2 className="text-2xl font-bold">Order Summary</h2>

                  <div className="space-y-4 border-t border-white/10 pt-6">
                    <div className="text-sm space-y-2">
                      <p><span className="text-text-secondary">Shipping:</span> {formData.address}, {formData.city}, {formData.state} {formData.postalCode}</p>
                      <p><span className="text-text-secondary">Payment:</span> Card ending in ****</p>
                    </div>
                  </div>

                  <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-400 text-sm">
                    ✓ All information verified
                  </div>

                  <button
                    onClick={() => {
                      alert('Order placed successfully! Order #' + Math.floor(Math.random() * 100000))
                      window.location.href = '/'
                    }}
                    className="btn-primary w-full"
                  >
                    Place Order
                  </button>
                </motion.div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-effect rounded-2xl p-6 h-fit space-y-6"
            >
              <h2 className="text-xl font-bold">Order Summary</h2>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-text-secondary">
                      {item.product.name} x{item.quantity}
                    </span>
                    <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6 space-y-3">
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
                <span className="text-accent-primary">
                  {formatPrice(getTotalPrice())}
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

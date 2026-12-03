'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/utils/formatting'
import { submitCheckoutForm } from '@/app/actions/checkout'

export default function CheckoutPage() {
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('credit')
  const [submitted, setSubmitted] = useState(false)
  const [shippingData, setShippingData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',
  })

  const items = useCartStore((state) => state.items)
  const getSubtotal = useCartStore((state) => state.getSubtotal)
  const getShippingCost = useCartStore((state) => state.getShippingCost)
  const getTotalPrice = useCartStore((state) => state.getTotalPrice)
  const clearCart = useCartStore((state) => state.clearCart)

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

  const paymentLabels: Record<string, string> = {
    credit: 'Credit Card',
    apple: 'Apple Pay',
    cashapp: 'CashApp',
    chime: 'Chime',
    zelle: 'Zelle',
  }

  const handleFormSubmit = async (formData: FormData) => {
    setLoading(true)
    setError('')

    try {
      // Add shipping data from state to form data
      Object.entries(shippingData).forEach(([key, value]) => {
        formData.set(key, value)
      })
      formData.set('paymentMethod', paymentMethod)

      const result = await submitCheckoutForm(formData)

      if (result.success) {
        setSubmitted(true)

        // Generate WhatsApp message with order details
        const itemsList = items
          .map((item) => `${item.product.name} (x${item.quantity})`)
          .join('\n')

        const whatsappMessage = `🛒 *New Order Received*\n\n📋 Order ID: ${result.orderId}\n\n👤 *Customer Info:*\nName: ${shippingData.fullName}\nEmail: ${shippingData.email}\nPhone: ${shippingData.phone}\n\n📍 *Shipping Address:*\n${shippingData.address}\n${shippingData.city}, ${shippingData.state} ${shippingData.postalCode}\n${shippingData.country}\n\n🛍️ *Items:*\n${itemsList}\n\n💰 *Order Summary:*\nSubtotal: $${getSubtotal().toFixed(2)}\nShipping: ${getShippingCost() === 0 ? 'FREE' : '$' + getShippingCost().toFixed(2)}\nTotal: $${getTotalPrice().toFixed(2)}\n\n💳 Payment Method: ${paymentMethod}`

        const whatsappUrl = `https://wa.me/19282742786?text=${encodeURIComponent(whatsappMessage)}`

        try {
          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: '2a7e474e-11b4-4d1e-9cc1-0df7ee864a0d',
              subject: `New GameVault Order #${result.orderId} - ${shippingData.fullName}`,
              from_name: 'GameVault Orders',
              replyto: shippingData.email,
              'Order ID': result.orderId,
              'Full Name': shippingData.fullName,
              Email: shippingData.email,
              'Phone Number': shippingData.phone,
              'Street Address': shippingData.address,
              City: shippingData.city,
              'State/Province': shippingData.state,
              'ZIP/Postal Code': shippingData.postalCode,
              Country: shippingData.country,
              'Payment Method': paymentLabels[paymentMethod] || paymentMethod,
              Items: items
                .map((item) => `${item.product.name} x${item.quantity} ($${(item.product.price * item.quantity).toFixed(2)})`)
                .join('; '),
              Subtotal: `$${getSubtotal().toFixed(2)}`,
              Shipping: getShippingCost() === 0 ? 'FREE' : `$${getShippingCost().toFixed(2)}`,
              Total: `$${getTotalPrice().toFixed(2)}`,
            }),
          })
        } catch (emailErr) {
          console.error('Order email failed:', emailErr)
        }

        clearCart()

        setTimeout(() => {
          alert(
            `✓ Order placed successfully!\n\nOrder ID: #${result.orderId}\n\nOpening WhatsApp to send order details...`
          )
          // Open WhatsApp with order details
          window.open(whatsappUrl, '_blank')
          window.location.href = '/'
        }, 500)
      } else {
        setError(result.error || 'Failed to process order')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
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

          <form
            action={handleFormSubmit}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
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
                      value={shippingData.fullName}
                      onChange={(e) => setShippingData({ ...shippingData, fullName: e.target.value })}
                      placeholder="Full Name"
                      required
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors text-text-primary placeholder-text-secondary"
                    />
                    <input
                      type="email"
                      value={shippingData.email}
                      onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                      placeholder="Email"
                      required
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors text-text-primary placeholder-text-secondary"
                    />
                    <input
                      type="tel"
                      value={shippingData.phone}
                      onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                      placeholder="Phone Number"
                      required
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors text-text-primary placeholder-text-secondary sm:col-span-2"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={shippingData.country}
                      onChange={(e) => setShippingData({ ...shippingData, country: e.target.value })}
                      placeholder="Country"
                      required
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors text-text-primary placeholder-text-secondary"
                    />
                    <input
                      type="text"
                      value={shippingData.state}
                      onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })}
                      placeholder="State/Province"
                      required
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors text-text-primary placeholder-text-secondary"
                    />
                    <input
                      type="text"
                      value={shippingData.city}
                      onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                      placeholder="City"
                      required
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors text-text-primary placeholder-text-secondary"
                    />
                    <input
                      type="text"
                      value={shippingData.postalCode}
                      onChange={(e) => setShippingData({ ...shippingData, postalCode: e.target.value })}
                      placeholder="ZIP/Postal Code"
                      required
                      className="glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors text-text-primary placeholder-text-secondary"
                    />
                  </div>

                  <input
                    type="text"
                    value={shippingData.address}
                    onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                    placeholder="Street Address"
                    required
                    className="w-full glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors text-text-primary placeholder-text-secondary"
                  />

                  {error && (
                    <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
                      {error}
                    </div>
                  )}

                  <button
                    type="button"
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

                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-text-primary font-semibold mb-2 block">Payment Method</span>
                      <select
                        name="paymentMethod"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        required
                        className="w-full glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent-primary/50 outline-none transition-colors text-text-primary"
                      >
                        <option value="">-- Select a Payment Method --</option>
                        <option value="credit">💳 Credit Card</option>
                        <option value="apple">🍎 Apple Pay</option>
                        <option value="cashapp">💰 CashApp</option>
                        <option value="chime">🏦 Chime</option>
                        <option value="zelle">💸 Zelle</option>
                      </select>
                    </label>

                    {paymentMethod && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-accent-primary/10 border border-accent-primary/30 rounded-lg p-4"
                      >
                        <p className="text-text-primary">
                          <span className="font-semibold">Selected:</span> {
                            {
                              credit: '💳 Credit Card',
                              apple: '🍎 Apple Pay',
                              cashapp: '💰 CashApp',
                              chime: '🏦 Chime',
                              zelle: '💸 Zelle',
                            }[paymentMethod]
                          }
                        </p>
                        <p className="text-text-secondary text-sm mt-2">
                          You will complete payment on the next step.
                        </p>
                      </motion.div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => paymentMethod && setStep('review')}
                    disabled={!paymentMethod}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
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
                  <h2 className="text-2xl font-bold">Order Review</h2>

                  <div className="space-y-4 border-t border-white/10 pt-6">
                    <div className="text-sm space-y-2">
                      <p>
                        <span className="text-text-secondary">Shipping:</span> Check your
                        shipping details above
                      </p>
                      <p>
                        <span className="text-text-secondary">Payment:</span> {paymentMethod}
                      </p>
                    </div>
                  </div>

                  <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-400 text-sm">
                    ✓ All information verified. Order details will be sent to our team by email and WhatsApp
                  </div>

                  {error && (
                    <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
                      {error}
                    </div>
                  )}

                  {/* Hidden fields for order data */}
                  <input
                    type="hidden"
                    name="items"
                    value={JSON.stringify(
                      items.map((item) => ({
                        name: item.product.name,
                        quantity: item.quantity,
                        price: item.product.price,
                      }))
                    )}
                  />
                  <input type="hidden" name="subtotal" value={getSubtotal().toString()} />
                  <input type="hidden" name="shipping" value={getShippingCost().toString()} />
                  <input type="hidden" name="total" value={getTotalPrice().toString()} />

                  <button
                    type="submit"
                    disabled={loading || submitted}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Processing Order...' : 'Place Order & Send Invoice'}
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
                <span className="text-accent-primary">{formatPrice(getTotalPrice())}</span>
              </div>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

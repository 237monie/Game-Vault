'use server'

import { revalidatePath } from 'next/cache'

interface OrderData {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  country: string
  postalCode: string
  items: Array<{
    name: string
    quantity: number
    price: number
  }>
  subtotal: number
  shipping: number
  total: number
  paymentMethod: string
}

function validateOrderData(data: Partial<OrderData>): {
  valid: boolean
  error?: string
} {
  if (!data.fullName?.trim()) return { valid: false, error: 'Full name is required' }
  if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    return { valid: false, error: 'Valid email is required' }
  if (!data.phone?.trim()) return { valid: false, error: 'Phone number is required' }
  if (!data.address?.trim()) return { valid: false, error: 'Street address is required' }
  if (!data.city?.trim()) return { valid: false, error: 'City is required' }
  if (!data.state?.trim()) return { valid: false, error: 'State/Province is required' }
  if (!data.postalCode?.trim()) return { valid: false, error: 'Postal code is required' }
  if (!data.country?.trim()) return { valid: false, error: 'Country is required' }

  return { valid: true }
}


export async function submitCheckoutForm(formData: FormData) {
  try {
    // Parse form data
    const orderData: Partial<OrderData> = {
      fullName: formData.get('fullName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      state: formData.get('state') as string,
      country: formData.get('country') as string,
      postalCode: formData.get('postalCode') as string,
      paymentMethod: formData.get('paymentMethod') as string,
    }

    // Validate
    const validation = validateOrderData(orderData)
    if (!validation.valid) {
      return { success: false, error: validation.error }
    }

    // Get items from hidden field
    const itemsJson = formData.get('items') as string
    const items = JSON.parse(itemsJson)

    const subtotal = parseFloat(formData.get('subtotal') as string)
    const shipping = parseFloat(formData.get('shipping') as string)
    const total = parseFloat(formData.get('total') as string)

    const completeOrderData: OrderData & { orderId: string } = {
      orderId: 'ORD-' + Date.now().toString().slice(-8).toUpperCase(),
      ...(orderData as OrderData),
      items,
      subtotal,
      shipping,
      total,
    }

    // Send email to customer and admin
    try {
      await fetch('http://localhost:3000/api/orders/send-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...completeOrderData,
          adminEmail: 'vaultgame739@gmail.com',
        }),
      })
    } catch (emailError) {
      console.error('Email sending failed:', emailError)
      // Continue even if email fails
    }

    // Log order
    console.log('✅ Order placed successfully:', completeOrderData.orderId)
    console.log('📧 Invoice will be sent to:', completeOrderData.email)

    // Revalidate
    revalidatePath('/checkout')
    revalidatePath('/cart')

    return {
      success: true,
      orderId: completeOrderData.orderId,
      email: completeOrderData.email,
    }
  } catch (error) {
    console.error('Checkout error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to process order',
    }
  }
}

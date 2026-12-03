import { NextRequest, NextResponse } from 'next/server'

// Email configuration - optional nodemailer
// For production, configure SMTP credentials in environment variables
let transporter: any = null

// Try to initialize nodemailer if available and credentials are set
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  try {
    // Dynamic import to avoid build errors if nodemailer not installed
    const nodemailer = require('nodemailer')
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  } catch (err) {
    console.log('Nodemailer not configured - email will be logged to console only')
  }
}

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
  adminEmail?: string
}

function generateInvoiceHTML(order: OrderData & { orderId: string }): string {
  const itemsHTML = order.items
    .map(
      (item) =>
        `
    <tr style="border-bottom: 1px solid #e5e7eb;">
      <td style="padding: 12px; color: #1f2937;">${item.name}</td>
      <td style="padding: 12px; color: #1f2937; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px; color: #1f2937; text-align: right;">$${item.price.toFixed(2)}</td>
      <td style="padding: 12px; color: #1f2937; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `
    )
    .join('')

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%); color: white; padding: 20px; border-radius: 8px; text-align: center; }
        .header h1 { margin: 0; font-size: 28px; }
        .content { margin: 20px 0; }
        .order-info { background: #f9fafb; padding: 15px; border-radius: 8px; margin: 20px 0; }
        .order-info p { margin: 8px 0; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th { background: #f3f4f6; padding: 12px; text-align: left; color: #1f2937; font-weight: bold; }
        .totals { margin: 20px 0; padding: 15px; background: #f9fafb; border-radius: 8px; }
        .total-row { display: flex; justify-content: space-between; padding: 8px 0; }
        .total-label { color: #6b7280; }
        .total-value { font-weight: bold; color: #1f2937; }
        .grand-total { border-top: 2px solid #e5e7eb; padding-top: 12px; margin-top: 12px; font-size: 18px; }
        .footer { text-align: center; color: #9ca3af; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
        .success-badge { color: #10b981; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎮 GameVault Order Invoice</h1>
          <p>Thank you for your purchase!</p>
        </div>

        <div class="content">
          <div class="order-info">
            <h3 style="margin-top: 0;">Order Details</h3>
            <p><strong>Order ID:</strong> #${order.orderId}</p>
            <p><strong>Order Date:</strong> ${new Date().toLocaleDateString()}</p>
            <p><strong>Status:</strong> <span class="success-badge">✓ Confirmed</span></p>
          </div>

          <div class="order-info">
            <h3 style="margin-top: 0;">Shipping Address</h3>
            <p><strong>${order.fullName}</strong></p>
            <p>${order.address}</p>
            <p>${order.city}, ${order.state} ${order.postalCode}</p>
            <p>${order.country}</p>
            <p><strong>Phone:</strong> ${order.phone}</p>
          </div>

          <h3>Order Items</h3>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th style="text-align: center;">Quantity</th>
                <th style="text-align: right;">Unit Price</th>
                <th style="text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHTML}
            </tbody>
          </table>

          <div class="totals">
            <div class="total-row">
              <span class="total-label">Subtotal:</span>
              <span class="total-value">$${order.subtotal.toFixed(2)}</span>
            </div>
            <div class="total-row">
              <span class="total-label">Shipping:</span>
              <span class="total-value">${order.shipping === 0 ? 'Free' : '$' + order.shipping.toFixed(2)}</span>
            </div>
            <div class="total-row grand-total">
              <span class="total-label">Total Amount:</span>
              <span class="total-value" style="color: #3B82F6; font-size: 20px;">$${order.total.toFixed(2)}</span>
            </div>
          </div>

          <div style="background: #ecfdf5; border: 1px solid #d1fae5; border-radius: 8px; padding: 15px; margin: 20px 0; color: #065f46;">
            <p><strong>✓ Payment Confirmed</strong></p>
            <p>Your order has been successfully placed and payment has been received. You will receive tracking information via email shortly.</p>
          </div>
        </div>

        <div class="footer">
          <p>GameVault © 2026 - Your Premium Gaming Store</p>
          <p>Thank you for shopping with us!</p>
        </div>
      </div>
    </body>
    </html>
  `
}

export async function POST(request: NextRequest) {
  try {
    const orderData = (await request.json()) as OrderData & { orderId: string }

    // Validate required fields
    if (!orderData.email || !orderData.fullName || !orderData.address) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const invoiceHTML = generateInvoiceHTML(orderData)

    // Try to send email if transporter is available
    if (transporter) {
      try {
        const fromEmail = orderData.adminEmail || '"GameVault" <noreply@gamevault.com>'

        // Send to customer
        await transporter.sendMail({
          from: fromEmail,
          to: orderData.email,
          subject: `GameVault Order Confirmation - #${orderData.orderId}`,
          html: invoiceHTML,
        })

        // Send copy to admin if email provided
        if (orderData.adminEmail) {
          try {
            await transporter.sendMail({
              from: fromEmail,
              to: orderData.adminEmail,
              subject: `[ADMIN] GameVault Order - #${orderData.orderId}`,
              html: `
                <h2>New Order Received</h2>
                <p><strong>Order ID:</strong> #${orderData.orderId}</p>
                <p><strong>Customer:</strong> ${orderData.fullName}</p>
                <p><strong>Email:</strong> ${orderData.email}</p>
                <p><strong>Total:</strong> $${orderData.total.toFixed(2)}</p>
                <hr>
                ${invoiceHTML}
              `,
            })
          } catch (adminEmailError) {
            console.error('Admin email failed:', adminEmailError)
            // Continue - customer email was sent successfully
          }
        }

        return NextResponse.json(
          {
            success: true,
            message: 'Invoice sent successfully',
            orderId: orderData.orderId,
          },
          { status: 200 }
        )
      } catch (emailError) {
        console.error('Email sending failed:', emailError)
        // Return success anyway - order is valid even if email fails
        return NextResponse.json(
          {
            success: true,
            message: 'Order confirmed (email notification failed - check SMTP configuration)',
            orderId: orderData.orderId,
          },
          { status: 200 }
        )
      }
    } else {
      // Email not configured - log to console for demo
      console.log('📧 ORDER INVOICE (Email not configured):')
      console.log(`Order ID: ${orderData.orderId}`)
      console.log(`Customer: ${orderData.fullName}`)
      console.log(`Customer Email: ${orderData.email}`)
      console.log(`Admin Email: ${orderData.adminEmail || 'Not configured'}`)
      console.log(`Total: $${orderData.total.toFixed(2)}`)
      console.log('Invoice HTML would be sent here.')

      return NextResponse.json(
        {
          success: true,
          message:
            'Order confirmed! (Email service not configured - configure SMTP in environment variables for email invoices)',
          orderId: orderData.orderId,
        },
        { status: 200 }
      )
    }
  } catch (error) {
    console.error('Order processing error:', error)
    return NextResponse.json(
      { error: 'Failed to process order' },
      { status: 500 }
    )
  }
}

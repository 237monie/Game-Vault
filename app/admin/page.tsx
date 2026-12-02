'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AdminDashboard() {
  return (
    <div className="pt-20 pb-20 bg-background-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-gradient">Admin Dashboard</span>
          </h1>
          <p className="text-text-secondary text-lg">
            Manage products, orders, and customers
          </p>
        </motion.div>

        <div className="glass-effect rounded-2xl p-8 text-center space-y-6">
          <p className="text-text-secondary text-lg">
            Admin dashboard will be developed in Phase 9
          </p>
          <p className="text-text-secondary">
            Features will include product management, order management, customer management, and analytics
          </p>
          <div className="pt-4">
            <Link href="/" className="btn-primary inline-flex">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

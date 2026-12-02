'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AccountPage() {
  return (
    <div className="pt-20 pb-20 bg-background-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <h1 className="text-5xl font-bold mb-8">
            <span className="text-gradient">Account</span>
          </h1>

          <div className="glass-effect rounded-2xl p-8 text-center space-y-6">
            <p className="text-text-secondary text-lg">
              Account authentication will be integrated with Supabase in Phase 6
            </p>
            <p className="text-text-secondary">
              Features will include user registration, login, profile management, and order history
            </p>
            <div className="pt-4">
              <Link href="/" className="btn-primary inline-flex">
                Return Home
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

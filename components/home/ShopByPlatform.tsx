'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

interface Platform {
  name: string
  icon: string
  href: string
  color: string
}

const platforms: Platform[] = [
  { name: 'PlayStation 5', icon: '🎮', href: '/products?platform=ps5', color: 'from-blue-500' },
  { name: 'PlayStation 4', icon: '🎮', href: '/products?platform=ps4', color: 'from-blue-400' },
  { name: 'Xbox Series X', icon: '🎮', href: '/products?platform=xbox', color: 'from-green-500' },
  { name: 'Nintendo Switch', icon: '🎮', href: '/products?platform=nintendo', color: 'from-red-500' },
  { name: 'Gaming Accessories', icon: '⚙️', href: '/products?category=accessories', color: 'from-purple-500' },
]

export function ShopByPlatform() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-20 bg-background-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Shop by Platform</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Browse our extensive collection for your favorite gaming platform
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {platforms.map((platform) => (
            <motion.div key={platform.name} variants={itemVariants}>
              <Link href={platform.href}>
                <div className="glass-card-hover group h-48 flex flex-col items-center justify-center space-y-4 cursor-pointer">
                  <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {platform.icon}
                  </div>
                  <h3 className="font-semibold text-lg text-center group-hover:text-accent-primary transition-colors">
                    {platform.name}
                  </h3>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-accent-primary text-sm font-semibold">Explore →</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

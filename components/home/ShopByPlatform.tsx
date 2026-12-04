'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

interface Platform {
  name: string
  badge: string
  href: string
  gradient: string
  borderColor: string
  glowColor: string
  description: string
}

const platforms: Platform[] = [
  {
    name: 'PlayStation 5',
    badge: 'PS5',
    href: '/products?platform=ps5&category=Consoles',
    gradient: 'from-blue-600 via-blue-500 to-cyan-400',
    borderColor: 'border-blue-500/50',
    glowColor: 'shadow-blue-500/50',
    description: 'Latest PlayStation Games & Accessories'
  },
  {
    name: 'PlayStation 4',
    badge: 'PS4',
    href: '/products?platform=ps4&category=Consoles',
    gradient: 'from-blue-500 via-blue-400 to-indigo-400',
    borderColor: 'border-blue-400/50',
    glowColor: 'shadow-blue-400/50',
    description: 'PS4 Games & Exclusive Titles'
  },
  {
    name: 'Xbox Series X',
    badge: 'XBOX',
    href: '/products?platform=xbox&category=Consoles',
    gradient: 'from-green-600 via-green-500 to-emerald-400',
    borderColor: 'border-green-500/50',
    glowColor: 'shadow-green-500/50',
    description: 'Xbox Games & Game Pass Ready'
  },
  {
    name: 'Nintendo Switch',
    badge: '🎮',
    href: '/products?platform=nintendo&category=Consoles',
    gradient: 'from-red-600 via-red-500 to-pink-400',
    borderColor: 'border-red-500/50',
    glowColor: 'shadow-red-500/50',
    description: 'Nintendo Games & Exclusive Releases'
  },
  {
    name: 'Gaming Accessories',
    badge: '⚡',
    href: '/products?category=Games,Accessories',
    gradient: 'from-purple-600 via-purple-500 to-pink-400',
    borderColor: 'border-purple-500/50',
    glowColor: 'shadow-purple-500/50',
    description: 'Controllers, Headsets & More'
  },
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
                <div className={`group relative h-56 rounded-2xl overflow-hidden cursor-pointer border ${platform.borderColor} transition-all duration-300 hover:shadow-2xl ${platform.glowColor}`}>
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${platform.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-300`} />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />

                  {/* Glass Effect */}
                  <div className="absolute inset-0 backdrop-blur-sm" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3 p-4 text-center">
                    {/* Badge */}
                    <div className="text-5xl font-bold text-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {platform.badge}
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-xl text-white drop-shadow-lg group-hover:text-accent-primary transition-colors duration-300">
                      {platform.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-white/80 drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {platform.description}
                    </p>

                    {/* Explore Arrow */}
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                      <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-semibold hover:bg-white/30 transition-colors">
                        Shop Now →
                      </span>
                    </div>
                  </div>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-t from-transparent via-transparent to-white blur-xl" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

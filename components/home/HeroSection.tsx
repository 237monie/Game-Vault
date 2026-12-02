'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'

export function HeroSection() {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient and effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background-primary via-background-secondary to-background-primary" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-secondary/20 rounded-full blur-3xl animate-pulse" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block glass-effect-sm px-4 py-2 rounded-full">
              <div className="flex items-center space-x-2 text-sm">
                <Zap className="w-4 h-4 text-accent-primary" />
                <span className="text-accent-primary">New Arrivals Every Week</span>
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-gradient">Level Up</span>
              <br />
              <span className="text-text-primary">Your Gaming Setup</span>
            </h1>

            <p className="text-lg text-text-secondary max-w-lg">
              Discover the ultimate collection of gaming consoles, games, controllers, and accessories. Shop premium gaming products at GameVault.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/products" className="btn-primary flex items-center justify-center space-x-2 group">
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/products" className="btn-secondary flex items-center justify-center space-x-2">
                <span>Explore Games</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div>
                <p className="text-2xl font-bold text-accent-primary">40+</p>
                <p className="text-text-secondary text-sm">Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent-secondary">3</p>
                <p className="text-text-secondary text-sm">Platforms</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent-primary">24/7</p>
                <p className="text-text-secondary text-sm">Support</p>
              </div>
            </div>
          </motion.div>

          {/* Right side - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 lg:h-full"
          >
            <div className="absolute inset-0 glass-effect rounded-3xl overflow-hidden flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-6xl">🎮</div>
                <p className="text-text-secondary">Premium Gaming Experience</p>
              </div>
            </div>
            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-10 right-10 glass-effect p-4 rounded-2xl"
            >
              <Zap className="w-8 h-8 text-accent-primary" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

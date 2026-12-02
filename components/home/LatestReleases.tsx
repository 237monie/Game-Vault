'use client'

import { motion } from 'framer-motion'

export function LatestReleases() {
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
            <span className="text-gradient">Latest Releases</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Discover the newest and hottest gaming releases
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-effect rounded-2xl p-8 text-center"
        >
          <p className="text-text-secondary text-lg">
            Products will be loaded from the database in Phase 4
          </p>
        </motion.div>
      </div>
    </section>
  )
}

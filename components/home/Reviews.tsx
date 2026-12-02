'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

interface Review {
  id: string
  name: string
  avatar: string
  rating: number
  review: string
  product: string
  verified: boolean
}

const reviews: Review[] = [
  {
    id: '1',
    name: 'Marcus Johnson',
    avatar: '👨‍💻',
    rating: 5,
    review: 'Absolutely amazing service! Got my PS5 games delivered in perfect condition. Will definitely order again!',
    product: 'PS5 Games',
    verified: true,
  },
  {
    id: '2',
    name: 'Sarah Chen',
    avatar: '👩‍🎮',
    rating: 5,
    review: 'The gaming headset I ordered exceeded my expectations. Great quality and very responsive customer support.',
    product: 'Gaming Headset',
    verified: true,
  },
  {
    id: '3',
    name: 'Alex Rodriguez',
    avatar: '👨‍🦱',
    rating: 4,
    review: 'Great selection of Xbox games. Prices are competitive and shipping was fast. Highly recommend!',
    product: 'Xbox Games',
    verified: true,
  },
  {
    id: '4',
    name: 'Emma Wilson',
    avatar: '👩‍🦰',
    rating: 5,
    review: 'Found exactly what I was looking for! The Nintendo Switch collection is fantastic. Five stars!',
    product: 'Nintendo Switch',
    verified: true,
  },
  {
    id: '5',
    name: 'James Mitchell',
    avatar: '👨‍🦲',
    rating: 5,
    review: 'Best gaming store online. Quality products, great prices, and excellent delivery service. Keep it up!',
    product: 'Gaming Accessories',
    verified: true,
  },
  {
    id: '6',
    name: 'Lisa Anderson',
    avatar: '👩‍🦱',
    rating: 4,
    review: 'Very happy with my purchase. The RGB keyboard is amazing and works perfectly with my setup.',
    product: 'RGB Keyboard',
    verified: true,
  },
  {
    id: '7',
    name: 'David Thompson',
    avatar: '👨‍💼',
    rating: 5,
    review: 'Fantastic experience from start to finish. Product arrived quickly and in excellent condition!',
    product: 'Gaming Controller',
    verified: true,
  },
  {
    id: '8',
    name: 'Jessica Brown',
    avatar: '👩‍🦱',
    rating: 5,
    review: 'Exceeded my expectations! Great quality games and the checkout process was super smooth.',
    product: 'PS5 Games',
    verified: true,
  },
  {
    id: '9',
    name: 'Michael Lee',
    avatar: '👨‍🦱',
    rating: 4,
    review: 'Impressive selection and competitive pricing. Will definitely be a returning customer!',
    product: 'Gaming Accessories',
    verified: true,
  },
  {
    id: '10',
    name: 'Rachel Green',
    avatar: '👩‍🦰',
    rating: 5,
    review: 'The best gaming store I\'ve found! Outstanding service, amazing products, and fast delivery!',
    product: 'Xbox Games',
    verified: true,
  },
  {
    id: '11',
    name: 'Christopher Davis',
    avatar: '👨‍💻',
    rating: 5,
    review: 'Absolutely loved my experience. Great customer service and the gaming logitech mouse is perfect!',
    product: 'Logitech G502 Mouse',
    verified: true,
  },
  {
    id: '12',
    name: 'Nicole Martinez',
    avatar: '👩‍🦱',
    rating: 4,
    review: 'Really impressed with the quality and variety. This is now my go-to gaming store!',
    product: 'Gaming Setup',
    verified: true,
  },
]

export function Reviews() {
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
    <section className="py-20 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Customer Reviews</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Join thousands of gamers who trust GameVault for their gaming needs
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reviews.map((review) => (
            <motion.div key={review.id} variants={itemVariants}>
              <div className="glass-effect rounded-2xl p-6 h-full flex flex-col space-y-4 hover:shadow-xl hover:shadow-accent-primary/20 transition-all duration-300">
                {/* Header with Avatar and Name */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-4xl">{review.avatar}</div>
                    <div>
                      <p className="font-semibold text-text-primary">{review.name}</p>
                      <p className="text-xs text-text-secondary">{review.product}</p>
                    </div>
                  </div>
                  {review.verified && (
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full font-semibold">
                      ✓ Verified
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-text-secondary'
                      }`}
                    />
                  ))}
                  <span className="text-sm text-text-secondary ml-2">({review.rating}.0)</span>
                </div>

                {/* Review Text */}
                <p className="text-text-secondary leading-relaxed flex-grow">
                  "{review.review}"
                </p>

                {/* Bottom Border */}
                <div className="pt-4 border-t border-white/10">
                  <span className="text-xs text-accent-primary font-semibold">GameVault Verified Purchase</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          <div className="glass-effect rounded-2xl p-8 text-center">
            <p className="text-4xl font-bold text-accent-primary mb-2">4.8★</p>
            <p className="text-text-secondary">Average Rating</p>
          </div>
          <div className="glass-effect rounded-2xl p-8 text-center">
            <p className="text-4xl font-bold text-accent-secondary mb-2">10K+</p>
            <p className="text-text-secondary">Happy Customers</p>
          </div>
          <div className="glass-effect rounded-2xl p-8 text-center">
            <p className="text-4xl font-bold text-accent-primary mb-2">98%</p>
            <p className="text-text-secondary">Satisfaction Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

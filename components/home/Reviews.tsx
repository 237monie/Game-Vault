'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { useState, useEffect } from 'react'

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
    review: 'Absolutely amazing service! Got my PS5 games delivered in perfect condition.',
    product: 'PS5 Games',
    verified: true,
  },
  {
    id: '2',
    name: 'Sarah Chen',
    avatar: '👩‍🎮',
    rating: 5,
    review: 'The gaming headset exceeded my expectations. Great quality and support!',
    product: 'Gaming Headset',
    verified: true,
  },
  {
    id: '3',
    name: 'Alex Rodriguez',
    avatar: '👨‍🦱',
    rating: 4,
    review: 'Great Xbox games selection. Prices are competitive and shipping was fast!',
    product: 'Xbox Games',
    verified: true,
  },
  {
    id: '4',
    name: 'Emma Wilson',
    avatar: '👩‍🦰',
    rating: 5,
    review: 'Found exactly what I was looking for! Nintendo Switch collection is fantastic.',
    product: 'Nintendo Switch',
    verified: true,
  },
  {
    id: '5',
    name: 'James Mitchell',
    avatar: '👨‍🦲',
    rating: 5,
    review: 'Best gaming store online. Quality products and excellent delivery service!',
    product: 'Gaming Accessories',
    verified: true,
  },
  {
    id: '6',
    name: 'Lisa Anderson',
    avatar: '👩‍🦱',
    rating: 4,
    review: 'Very happy with my purchase. The RGB keyboard works perfectly!',
    product: 'RGB Keyboard',
    verified: true,
  },
  {
    id: '7',
    name: 'David Thompson',
    avatar: '👨‍💼',
    rating: 5,
    review: 'Fantastic experience from start to finish. Product arrived quickly!',
    product: 'Gaming Controller',
    verified: true,
  },
  {
    id: '8',
    name: 'Jessica Brown',
    avatar: '👩‍🦱',
    rating: 5,
    review: 'Exceeded my expectations! Great quality games and smooth checkout.',
    product: 'PS5 Games',
    verified: true,
  },
  {
    id: '9',
    name: 'Michael Lee',
    avatar: '👨‍🦱',
    rating: 4,
    review: 'Impressive selection and competitive pricing. Definitely returning!',
    product: 'Gaming Accessories',
    verified: true,
  },
  {
    id: '10',
    name: 'Rachel Green',
    avatar: '👩‍🦰',
    rating: 5,
    review: 'The best gaming store I\'ve found! Outstanding service and fast delivery!',
    product: 'Xbox Games',
    verified: true,
  },
  {
    id: '11',
    name: 'Christopher Davis',
    avatar: '👨‍💻',
    rating: 5,
    review: 'Absolutely loved my experience. Great service and gaming mouse!',
    product: 'Logitech G502 Mouse',
    verified: true,
  },
  {
    id: '12',
    name: 'Nicole Martinez',
    avatar: '👩‍🦱',
    rating: 4,
    review: 'Really impressed with quality and variety. My go-to gaming store!',
    product: 'Gaming Setup',
    verified: true,
  },
]

export function Reviews() {
  const [displayedReviews, setDisplayedReviews] = useState<Review[]>([])

  useEffect(() => {
    // Create infinite carousel by cycling through reviews
    let currentIndex = 0
    const intervalId = setInterval(() => {
      const newReview = reviews[currentIndex % reviews.length]
      setDisplayedReviews((prev) => {
        const updated = [...prev, newReview]
        // Keep only last 6 reviews in display
        return updated.slice(-6)
      })
      currentIndex++
    }, 2000) // Add new review every 2 seconds

    return () => clearInterval(intervalId)
  }, [])

  const popVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } },
    exit: { scale: 0, opacity: 0, transition: { duration: 0.3 } },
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
            <span className="text-gradient">What Gamers Are Saying</span>
          </h2>
          <p className="text-text-secondary text-lg">
            Real reviews from real customers
          </p>
        </motion.div>

        {/* Carousel Reviews - Single Line */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-4 pb-4"
            animate={{ x: 0 }}
            transition={{ type: 'tween', ease: 'linear' }}
          >
            {displayedReviews.map((review, index) => (
              <motion.div
                key={`${review.id}-${index}`}
                variants={popVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-shrink-0 w-80"
              >
                <div className="glass-effect rounded-xl p-5 h-full flex flex-col space-y-3 border border-accent-primary/30 hover:border-accent-primary/60 transition-all duration-300 hover:shadow-lg hover:shadow-accent-primary/20">
                  {/* Header with Avatar */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="text-3xl">{review.avatar}</div>
                      <div>
                        <p className="font-semibold text-sm text-text-primary">{review.name}</p>
                        <p className="text-xs text-text-secondary">{review.product}</p>
                      </div>
                    </div>
                    {review.verified && (
                      <span className="text-xs bg-green-500/30 text-green-300 px-2 py-0.5 rounded-full font-bold">
                        ✓
                      </span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-text-secondary/50'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-text-secondary text-sm leading-relaxed">
                    "{review.review}"
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          <div className="glass-effect rounded-xl p-6 text-center border border-accent-primary/30">
            <p className="text-3xl font-bold text-accent-primary mb-1">4.8★</p>
            <p className="text-text-secondary text-sm">Average Rating</p>
          </div>
          <div className="glass-effect rounded-xl p-6 text-center border border-accent-secondary/30">
            <p className="text-3xl font-bold text-accent-secondary mb-1">10K+</p>
            <p className="text-text-secondary text-sm">Happy Customers</p>
          </div>
          <div className="glass-effect rounded-xl p-6 text-center border border-accent-primary/30">
            <p className="text-3xl font-bold text-accent-primary mb-1">98%</p>
            <p className="text-text-secondary text-sm">Satisfaction Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

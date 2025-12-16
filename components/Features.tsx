'use client'

import { motion } from 'framer-motion'
import { Palette, Heart, Sparkles, Flower2 } from 'lucide-react'
export default function Features() {
  const features = [
  {
    icon: Palette,
    title: 'Custom Designs',
    description: 'Every creation is uniquely handcrafted based on your preferences and occasion.'
  },
  {
    icon: Heart,
    title: 'Handmade with Love',
    description: 'Each piece is carefully created by hand with attention to every detail.'
  },
  {
    icon: Sparkles,
    title: 'Unique & One-of-a-Kind',
    description: 'No two pieces are exactly alike - your creation is truly special.'
  },
  {
    icon: Flower2,
    title: 'Quality Craftsmanship',
    description: 'Made with premium materials and years of artisan experience.'
  }
]

  return (
    <section className="py-24 bg-cream-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-display font-light text-gray-900 mb-4">
            Why Choose <span className="font-accent italic text-sage-600">Us</span>
          </h2>
          <p className="text-gray-600">
            We're passionate about creating beautiful moments through flowers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sage-100 text-sage-600 mb-6 group-hover:bg-sage-400 group-hover:text-white transition-all duration-300">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-display font-medium text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

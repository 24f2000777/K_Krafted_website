'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, CheckCircle } from 'lucide-react'
import { createInquiry } from '@/lib/supabase'
import { validatePhone } from '@/lib/utils'

const formSchema = z.object({
  customer_name: z.string().min(2, 'Name must be at least 2 characters'),
  customer_phone: z.string().refine(validatePhone, 'Please enter a valid 10-digit phone number'),
  occasion: z.string().min(1, 'Please select an occasion'),
  budget_range: z.string().min(1, 'Please select a budget range'),
  preferred_colors: z.string().min(2, 'Please enter your color preferences'),
  delivery_date: z.string().min(1, 'Please select a delivery date'),
  special_requirements: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      await createInquiry(data)
      setIsSuccess(true)
      reset()
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false)
      }, 5000)
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('Something went wrong. Please try again or contact us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const occasions = [
    'Birthday',
    'Anniversary',
    'Wedding',
    'Valentine\'s Day',
    'Mother\'s Day',
    'Congratulations',
    'Get Well Soon',
    'Just Because',
    'Other',
  ]

  const budgetRanges = [
    '₹500 - ₹1000',
    '₹1000 - ₹1500',
    '₹1500 - ₹2000',
    '₹2000 - ₹2500',
    '₹2500 - ₹3000',
    '₹3000+',
  ]

  return (
    <section id="order" className="py-24 gradient-radial">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl sm:text-6xl font-display font-light text-gray-900 mb-6">
              Create Your <span className="font-accent italic text-sage-600">Bouquet</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Share your preferences, and we'll create a stunning bouquet tailored just for you.
              We'll contact you within 2-4 hours to discuss the details.
            </p>
          </motion.div>

          {/* Form */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {isSuccess ? (
              <motion.div
                className="text-center py-12"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <CheckCircle className="w-16 h-16 text-sage-500 mx-auto mb-4" />
                <h3 className="text-2xl font-display text-gray-900 mb-2">
                  Thank You!
                </h3>
                <p className="text-gray-600 mb-6">
                  We've received your inquiry. We'll contact you shortly to discuss your perfect bouquet!
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="btn btn-primary"
                >
                  Create Another Order
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="customer_name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    {...register('customer_name')}
                    type="text"
                    id="customer_name"
                    className="input"
                    placeholder="Enter your full name"
                  />
                  {errors.customer_name && (
                    <p className="mt-1 text-sm text-rose-600">{errors.customer_name.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="customer_phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    {...register('customer_phone')}
                    type="tel"
                    id="customer_phone"
                    className="input"
                    placeholder="Enter 10-digit phone number"
                  />
                  {errors.customer_phone && (
                    <p className="mt-1 text-sm text-rose-600">{errors.customer_phone.message}</p>
                  )}
                </div>

                {/* Occasion & Budget */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="occasion" className="block text-sm font-medium text-gray-700 mb-2">
                      Occasion *
                    </label>
                    <select
                      {...register('occasion')}
                      id="occasion"
                      className="input"
                    >
                      <option value="">Select occasion</option>
                      {occasions.map((occasion) => (
                        <option key={occasion} value={occasion}>
                          {occasion}
                        </option>
                      ))}
                    </select>
                    {errors.occasion && (
                      <p className="mt-1 text-sm text-rose-600">{errors.occasion.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="budget_range" className="block text-sm font-medium text-gray-700 mb-2">
                      Budget Range *
                    </label>
                    <select
                      {...register('budget_range')}
                      id="budget_range"
                      className="input"
                    >
                      <option value="">Select budget</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                    {errors.budget_range && (
                      <p className="mt-1 text-sm text-rose-600">{errors.budget_range.message}</p>
                    )}
                  </div>
                </div>

                {/* Colors & Date */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="preferred_colors" className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Colors *
                    </label>
                    <input
                      {...register('preferred_colors')}
                      type="text"
                      id="preferred_colors"
                      className="input"
                      placeholder="e.g., Red & White, Pastels"
                    />
                    {errors.preferred_colors && (
                      <p className="mt-1 text-sm text-rose-600">{errors.preferred_colors.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="delivery_date" className="block text-sm font-medium text-gray-700 mb-2">
                      Delivery Date *
                    </label>
                    <input
                      {...register('delivery_date')}
                      type="date"
                      id="delivery_date"
                      min={new Date().toISOString().split('T')[0]}
                      className="input"
                    />
                    {errors.delivery_date && (
                      <p className="mt-1 text-sm text-rose-600">{errors.delivery_date.message}</p>
                    )}
                  </div>
                </div>

                {/* Special Requirements */}
                <div>
                  <label htmlFor="special_requirements" className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requirements (Optional)
                  </label>
                  <textarea
                    {...register('special_requirements')}
                    id="special_requirements"
                    rows={4}
                    className="input resize-none"
                    placeholder="Any specific flowers, themes, or instructions..."
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner w-5 h-5 border-2" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Submit Order Request</span>
                    </>
                  )}
                </motion.button>

                <p className="text-sm text-center text-gray-500 mt-4">
                  Your contact information is kept private and secure. We'll only use it to discuss your order.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

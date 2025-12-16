'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, Flower2 } from 'lucide-react'
import { getGalleryImages, type GalleryImage } from '@/lib/supabase'

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadImages()
  }, [])

  const loadImages = async () => {
    try {
      const data = await getGalleryImages()
      setImages(data)
    } catch (error) {
      console.error('Error loading images:', error)
    } finally {
      setLoading(false)
    }
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + images.length) % images.length)
    }
  }

  if (loading) {
    return (
      <section id="gallery" className="py-24 bg-white relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 text-sage-400">
            <Flower2 size={100} />
          </div>
          <div className="absolute bottom-10 right-10 text-rose-400">
            <Flower2 size={120} />
          </div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="spinner w-12 h-12 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading our beautiful collection...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section id="gallery" className="py-24 bg-gradient-to-b from-white to-cream-50 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <motion.div
            className="absolute top-20 left-20 text-sage-400"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <Flower2 size={100} />
          </motion.div>
          <motion.div
            className="absolute bottom-20 right-20 text-rose-400"
            animate={{ rotate: -360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          >
            <Flower2 size={120} />
          </motion.div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage-100/50 backdrop-blur-sm border border-sage-200 mb-6">
              <Flower2 className="text-sage-600" size={20} />
              <span className="text-sm font-medium text-sage-700 tracking-wide">
                Our Portfolio
              </span>
            </div>
            
            <h2 className="text-5xl sm:text-6xl font-display font-light text-gray-900 mb-6">
              Our <span className="font-accent italic text-sage-600">Creations</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Every bouquet is a unique work of art, handcrafted to perfection.
              Browse our portfolio for inspiration—each piece tells its own story.
            </p>
            
            {/* Decorative Divider */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-sage-300" />
              <Flower2 className="text-sage-400" size={20} />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-sage-300" />
            </div>
          </motion.div>

          {/* Gallery Grid */}
          {images.length === 0 ? (
            <div className="text-center py-20">
              <div className="inline-flex flex-col items-center gap-4 p-12 rounded-2xl bg-white/60 backdrop-blur-sm border border-sage-200 shadow-lg">
                <Flower2 className="text-sage-300" size={64} />
                <p className="text-gray-500 text-lg">No images yet. Check back soon!</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {images.map((image, index) => (
                <motion.div
                  key={image.id}
                  className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  onClick={() => setSelectedImage(index)}
                >
                  {/* Image */}
                  <Image
                    src={image.image_url}
                    alt={image.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="font-display text-xl mb-2">{image.title}</h3>
                      <div className="flex items-center justify-between">
                        <p className="text-lg font-semibold text-gold-300">{image.price_range}</p>
                        <span className="text-sm bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                          {image.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Corner Decoration */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                      <Flower2 className="text-white" size={20} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Note */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="inline-block px-6 py-3 rounded-full bg-white/60 backdrop-blur-sm border border-sage-200 shadow-sm">
              <p className="text-gray-600 italic flex items-center gap-2">
                <span className="text-2xl">✨</span>
                All bouquets are custom-made. These are samples of our previous work.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 text-white hover:text-rose-300 transition-colors z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              <X size={28} />
            </button>

            {/* Navigation */}
            <button
              className="absolute left-6 text-white hover:text-rose-300 transition-colors z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation()
                prevImage()
              }}
            >
              <ChevronLeft size={32} />
            </button>

            <button
              className="absolute right-6 text-white hover:text-rose-300 transition-colors z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation()
                nextImage()
              }}
            >
              <ChevronRight size={32} />
            </button>

            {/* Image Container */}
            <motion.div
              className="relative max-w-6xl max-h-[85vh] w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden">
                <Image
                  src={images[selectedImage].image_url}
                  alt={images[selectedImage].title}
                  fill
                  className="object-contain"
                />
              </div>
              
              {/* Image Info */}
              <div className="text-center mt-8 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <h3 className="font-display text-3xl text-white mb-3">
                  {images[selectedImage].title}
                </h3>
                <div className="flex items-center justify-center gap-6 text-white/90">
                  <p className="text-2xl font-semibold text-gold-300">
                    {images[selectedImage].price_range}
                  </p>
                  <span className="text-lg bg-white/20 px-4 py-1.5 rounded-full">
                    {images[selectedImage].category}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

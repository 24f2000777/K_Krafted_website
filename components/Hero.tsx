"use client";

import { motion } from "framer-motion";
import { Flower2, Sparkles, Heart, Star } from "lucide-react";

export default function FeminineHero() {
  const scrollToOrder = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-mesh-soft pt-20">
      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large Flowers */}
        <motion.div
          className="absolute top-20 left-10 text-blush-200 opacity-30"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Flower2 size={120} />
        </motion.div>

        <motion.div
          className="absolute top-40 right-20 text-lavender-200 opacity-30"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles size={100} />
        </motion.div>

        <motion.div
          className="absolute bottom-40 left-1/4 text-sage-200 opacity-25"
          animate={{
            y: [0, -15, 0],
            rotate: [0, 15, 0],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <Heart size={80} />
        </motion.div>

        <motion.div
          className="absolute bottom-20 right-1/3 text-peach-200 opacity-30"
          animate={{
            y: [0, 15, 0],
            rotate: [0, -15, 0],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <Star size={70} />
        </motion.div>

        {/* Small Scattered Elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 13}%`,
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          >
            <Flower2 size={40} className="text-blush-300" />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blush-50 to-lavender-50 border border-blush-200 mb-8 shadow-sm">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="text-blush-500" size={20} />
              </motion.div>
              <span className="text-sm font-medium text-blush-600 tracking-wide">
                ✨ Handcrafted with Love & Care
              </span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-display font-light text-gray-800 leading-tight mb-4">
              Blooms & Threads:
              <span className="block font-display italic text-gradient-primary mt-3">
                Handcrafted with Heart
              </span>
            </h1>

            {/* Decorative Divider */}
            <motion.div
              className="flex items-center justify-center gap-3 mt-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="h-px w-20 bg-gradient-to-r from-transparent via-blush-300 to-transparent" />
              <Flower2 className="text-blush-400" size={24} />
              <div className="h-px w-20 bg-gradient-to-l from-transparent via-blush-300 to-transparent" />
            </motion.div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Each creation is a unique masterpiece, thoughtfully designed and
            lovingly handcrafted to celebrate your special moments. From
            intimate celebrations to grand occasions, we bring your floral
            dreams to life.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button
              onClick={scrollToOrder}
              className="btn-primary group flex items-center gap-2 text-lg"
            >
              <Flower2 size={20} />
              Order Your Bouquet
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("gallery")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-secondary text-lg"
            >
              View Gallery
            </button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 text-sm text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            {[
              { icon: "🎨", text: "100% Handmade" },
              { icon: "✨", text: "Unique Designs" },
              { icon: "🧵", text: "Quality Crafts" },
              { icon: "💝", text: "Made with Love" },
            ].map((item, index) => (
              <motion.div
                key={item.text}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/80 backdrop-blur-sm border border-blush-100 shadow-sm hover:shadow-md transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="font-medium text-gray-700">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-blush-400 flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "linear-gradient(135deg, #FF7595, #FFADBF)" }}
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

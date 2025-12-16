"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Flower2, ShoppingBag, Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";

export default function FeminineHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.05 }}
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-lg bg-white p-1">
                <img
                  src="/logo.png"
                  alt="K Krafted Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
                style={{
                  background: "linear-gradient(135deg, #FF7595, #FFADBF)",
                }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div>
              <h1 className="text-2xl font-display font-semibold text-gradient-primary">
                Floral Boutique
              </h1>
              <p className="text-xs text-blush-500 font-light tracking-wide">
                Handcrafted with Love
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-gray-700 hover:text-blush-500 transition-colors font-medium relative group"
            >
              Gallery
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blush-400 to-lavender-400 group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection("order")}
              className="text-gray-700 hover:text-blush-500 transition-colors font-medium relative group"
            >
              Order Now
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blush-400 to-lavender-400 group-hover:w-full transition-all duration-300" />
            </button>
            <Link
              href="/admin/login"
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-blush-50 to-lavender-50 text-blush-600 hover:shadow-lg transition-all duration-300 font-medium border border-blush-200"
            >
              <Sparkles size={18} />
              <span>Admin</span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-700 hover:text-blush-500 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden py-4 border-t border-pink-100"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("gallery")}
                className="text-left text-gray-700 hover:text-blush-500 transition-colors font-medium py-2"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("order")}
                className="text-left text-gray-700 hover:text-blush-500 transition-colors font-medium py-2"
              >
                Order Now
              </button>
              <Link
                href="/admin/login"
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-blush-50 to-lavender-50 text-blush-600 hover:shadow-lg transition-all duration-300 font-medium border border-blush-200 w-fit"
              >
                <Sparkles size={18} />
                <span>Admin Login</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </div>

      {/* Decorative Border */}
      <div className="h-1 bg-gradient-to-r from-transparent via-blush-200 to-transparent opacity-50" />
    </header>
  );
}

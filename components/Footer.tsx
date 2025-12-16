"use client";

import { motion } from "framer-motion";
import { Flower2, Instagram } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-cream-100 to-cream-200 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-white shadow-md">
                <img
                  src="/logo.png"
                  alt="K Krafted Logo"
                  className="w-full h-full object-contain p-1"
                />
              </div>
              <span className="text-2xl font-display font-medium text-gray-900">
                Floral Boutique
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Creating beautiful moments with handcrafted thread arrangements,
              designed with love and care.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-display font-medium text-gray-900 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#gallery"
                  className="text-gray-600 hover:text-sage-600 transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#order"
                  className="text-gray-600 hover:text-sage-600 transition-colors"
                >
                  Order Now
                </a>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="text-gray-600 hover:text-sage-600 transition-colors"
                >
                  Admin
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-display font-medium text-gray-900 mb-4">
              Connect With Us
            </h3>
            <div className="space-y-3">
              <a
                href="https://www.instagram.com/k_kraftedthat"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-sage-600 transition-colors group"
              >
                <Instagram
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
                <span>@k_kraftedthat</span>
              </a>
              <p className="text-sm text-gray-500 italic">
                Follow us for inspiration and latest creations
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-8 border-t border-sage-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <p>© {currentYear} Floral Boutique. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <span className="text-rose-500">♥</span> for beautiful
              moments
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

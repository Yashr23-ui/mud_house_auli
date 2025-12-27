'use client'

import { motion } from 'framer-motion'
import { Facebook, Instagram, Twitter, MessageCircle, Mail, Phone } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ]

  const quickLinks = [
    { name: 'Our Story', href: '#story' },
    { name: 'Experience', href: '#experience' },
    { name: 'Services', href: '#services' },
    { name: 'Meet Your Host', href: '#host' },
    { name: 'Explore', href: '#explore' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-earth-900 text-earth-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Mud House Auli</h3>
            <p className="text-earth-300 leading-relaxed mb-4">
              An earthen escape in the Himalayas, where authentic mountain living meets modern comfort.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-earth-800 rounded-full flex items-center justify-center hover:bg-clay-600 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      const element = document.querySelector(link.href)
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                    className="text-earth-300 hover:text-clay-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+918755934365"
                  className="flex items-center space-x-2 text-earth-300 hover:text-clay-400 transition-colors"
                >
                  <Phone size={18} />
                  <span>+91 8755934365</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:mudhouseauli@gmail.com"
                  className="flex items-center space-x-2 text-earth-300 hover:text-clay-400 transition-colors"
                >
                  <Mail size={18} />
                  <span>mudhouseauli@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918755934365"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-earth-300 hover:text-clay-400 transition-colors"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-earth-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-earth-400 text-sm">
              © {currentYear} Mud House Auli. All rights reserved.
            </p>
            <p className="text-earth-400 text-sm">
              Made with ❤️ in the Himalayas
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}


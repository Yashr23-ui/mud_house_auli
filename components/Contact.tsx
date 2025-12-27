'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Phone, Mail, MessageCircle, MapPin, Clock, Send } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    // For now, we'll use mailto or WhatsApp
    const whatsappMessage = `Hello! I'm ${formData.name}. ${formData.message} Contact: ${formData.email}, ${formData.phone}`
    window.open(`https://wa.me/918755934365?text=${encodeURIComponent(whatsappMessage)}`, '_blank')
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 8755934365',
      link: 'tel:+918755934365',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+91 8755934365',
      link: 'https://wa.me/918755934365',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'mudhouseauli@gmail.com',
      link: 'mailto:mudhouseauli@gmail.com',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: MapPin,
      title: 'Address',
      value: 'Auli, Uttarakhand, India',
      link: 'https://maps.google.com/?q=Auli,Uttarakhand',
      color: 'bg-clay-100 text-clay-600',
    },
  ]

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-earth-900 mb-6">
            Get in Touch
          </h2>
          <div className="w-24 h-1 bg-clay-600 mx-auto mb-8" />
          <p className="text-xl text-earth-700 max-w-3xl mx-auto leading-relaxed">
            Have questions or want to plan your stay? We're here to help you create unforgettable memories.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-earth-50 to-white rounded-2xl p-8 md:p-12 shadow-lg"
          >
            <h3 className="text-3xl font-bold text-earth-900 mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-earth-900 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-earth-200 focus:border-clay-600 focus:ring-2 focus:ring-clay-200 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-earth-900 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-earth-200 focus:border-clay-600 focus:ring-2 focus:ring-clay-200 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-earth-900 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-earth-200 focus:border-clay-600 focus:ring-2 focus:ring-clay-200 outline-none transition-all"
                  placeholder="+91 8755934365"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-earth-900 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-earth-200 focus:border-clay-600 focus:ring-2 focus:ring-clay-200 outline-none transition-all resize-none"
                  placeholder="Tell us about your plans or ask any questions..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-clay-600 text-white rounded-full text-lg font-semibold hover:bg-clay-700 transition-colors flex items-center justify-center space-x-2 shadow-lg"
              >
                <Send size={20} />
                <span>Send Message via WhatsApp</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.a
                  key={info.title}
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : undefined}
                  rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center space-x-4 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  <div className={`w-14 h-14 rounded-xl ${info.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-earth-900 mb-1">{info.title}</h4>
                    <p className="text-earth-700">{info.value}</p>
                  </div>
                </motion.a>
              )
            })}

            {/* Operating Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="bg-gradient-to-br from-clay-50 to-earth-50 p-6 rounded-2xl shadow-lg"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-14 h-14 rounded-xl bg-clay-100 text-clay-600 flex items-center justify-center">
                  <Clock size={24} />
                </div>
                <h4 className="text-lg font-bold text-earth-900">Operating Hours</h4>
              </div>
              <div className="space-y-2 text-earth-700">
                <p><strong>Check-in:</strong> 2:00 PM onwards</p>
                <p><strong>Check-out:</strong> 11:00 AM</p>
                <p><strong>Support:</strong> Available 24/7</p>
              </div>
            </motion.div>

            {/* Quick WhatsApp CTA */}
            <motion.a
              href="https://wa.me/918755934365"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block w-full px-8 py-4 bg-green-500 text-white rounded-full text-lg font-semibold hover:bg-green-600 transition-colors text-center shadow-lg flex items-center justify-center space-x-2"
            >
              <MessageCircle size={20} />
              <span>Chat with us on WhatsApp</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


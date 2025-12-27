'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Navigation, Plane, Train, Car as CarIcon } from 'lucide-react'

export default function Location() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const directions = [
    {
      icon: Plane,
      title: 'By Air',
      description: 'Nearest airport: Jolly Grant Airport, Dehradun (280 km). From there, take a taxi or bus to Auli.',
    },
    {
      icon: Train,
      title: 'By Train',
      description: 'Nearest railway station: Haridwar (270 km) or Rishikesh (250 km). Regular buses and taxis available to Auli.',
    },
    {
      icon: CarIcon,
      title: 'By Road',
      description: 'Well-connected by road. Drive from Delhi (500 km) or take a bus from major cities. The journey offers scenic mountain views.',
    },
  ]

  return (
    <section id="location" className="py-24 bg-gradient-to-b from-earth-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-earth-900 mb-6">
            How to Reach Us
          </h2>
          <div className="w-24 h-1 bg-clay-600 mx-auto mb-8" />
          <p className="text-xl text-earth-700 max-w-3xl mx-auto leading-relaxed">
            Located in the heart of Auli, Mud House Auli is easily accessible and offers breathtaking views.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d33935.83778084715!2d79.5717733!3d30.5340288!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a78371477cceeb%3A0x51a6420e6643e35f!2sMud%20House%20Auli!5e1!3m2!1sen!2sin!4v1766732739760!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="Mud House Auli Location"
            />
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
              <div className="flex items-center space-x-2">
                <MapPin className="text-clay-600" size={20} />
                <span className="font-semibold text-earth-900">Auli, Uttarakhand</span>
              </div>
            </div>
          </motion.div>

          {/* Directions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-earth-900 mb-6">Getting Here</h3>
              <div className="space-y-6">
                {directions.map((direction, index) => {
                  const Icon = direction.icon
                  return (
                    <div key={direction.title} className="flex space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-clay-100 rounded-full flex items-center justify-center">
                          <Icon className="text-clay-600" size={24} />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-earth-900 mb-2">{direction.title}</h4>
                        <p className="text-earth-700 leading-relaxed">{direction.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <motion.a
              href="https://www.google.com/maps?q=30.53521164619401,79.57151580792743"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center space-x-2 w-full px-6 py-4 bg-clay-600 text-white rounded-full hover:bg-clay-700 transition-colors shadow-lg"
            >
              <Navigation size={20} />
              <span className="font-semibold">Open in Google Maps</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <h3 className="text-3xl font-bold text-earth-900 mb-6 text-center">
            Travel Tips
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold text-earth-900 mb-4">Best Time to Visit</h4>
              <ul className="space-y-2 text-earth-700">
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold">•</span>
                  <span><strong>Summer (April-June):</strong> Pleasant weather, perfect for trekking</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold">•</span>
                  <span><strong>Monsoon (July-September):</strong> Lush greenery, occasional rain</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold">•</span>
                  <span><strong>Winter (December-March):</strong> Snow-covered peaks, skiing season</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold text-earth-900 mb-4">Important Notes</h4>
              <ul className="space-y-2 text-earth-700">
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold">•</span>
                  <span>Carry warm clothing, especially in winter</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold">•</span>
                  <span>Roads can be challenging; drive carefully</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold">•</span>
                  <span>Mobile network may be limited; inform family</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold">•</span>
                  <span>We can help arrange local transportation</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


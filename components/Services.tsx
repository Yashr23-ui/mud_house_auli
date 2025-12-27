'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Utensils, CarIcon, Mountain, Flame, Snowflake, Camera } from 'lucide-react'

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const services = [
    {
      icon: Utensils,
      title: 'Local Cuisine',
      description: 'Authentic Garhwali meals prepared with fresh, local ingredients and traditional recipes.',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: CarIcon,
      title: 'Transport Assistance',
      description: 'Help with arranging transportation and local travel guidance for your convenience.',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Mountain,
      title: 'Guided Treks',
      description: 'Explore the surrounding trails with our local guides who know the mountains best.',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Flame,
      title: 'Bonfire Evenings',
      description: 'Cozy bonfire sessions under the stars with storytelling and warm conversations.',
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: Snowflake,
      title: 'Skiing and Snowboarding',
      description: 'Experience world-class skiing and snowboarding at Auli. Equipment rental and guidance available for all skill levels.',
      color: 'bg-cyan-100 text-cyan-600',
    },
    {
      icon: Camera,
      title: 'Bird Watching',
      description: 'Discover the diverse birdlife of the Himalayas. Guided bird watching tours to spot rare and beautiful mountain birds.',
      color: 'bg-teal-100 text-teal-600',
    },
    {
      icon: Camera,
      title: 'Photography Spots',
      description: 'Discover the best viewpoints and photography locations with our recommendations.',
      color: 'bg-pink-100 text-pink-600',
    },
  ]

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-earth-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-earth-900 mb-6">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-clay-600 mx-auto mb-8" />
          <p className="text-xl text-earth-700 max-w-3xl mx-auto leading-relaxed">
            We provide everything you need for a comfortable and memorable stay in the mountains.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${service.color} mb-4`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-earth-900 mb-2">{service.title}</h3>
                <p className="text-earth-700 leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <h3 className="text-3xl font-bold text-earth-900 mb-6 text-center">
            What's Included
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-clay-600 rounded-full mt-2" />
                <p className="text-earth-700">Comfortable accommodation with mountain views</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-clay-600 rounded-full mt-2" />
                <p className="text-earth-700">All meals (breakfast, lunch, dinner)</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-clay-600 rounded-full mt-2" />
                <p className="text-earth-700">Hot water and heating facilities</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-clay-600 rounded-full mt-2" />
                <p className="text-earth-700">Power backup for essential needs</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-clay-600 rounded-full mt-2" />
                <p className="text-earth-700">Local travel assistance and recommendations</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-clay-600 rounded-full mt-2" />
                <p className="text-earth-700">24/7 support from our team</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-clay-600 rounded-full mt-2" />
                <p className="text-earth-700">Parking space available</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-clay-600 rounded-full mt-2" />
                <p className="text-earth-700">Safe and secure environment</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


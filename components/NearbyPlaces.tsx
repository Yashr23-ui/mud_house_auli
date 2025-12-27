'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { MapPin, Mountain, Snowflake, Camera, Coffee } from 'lucide-react'

export default function NearbyPlaces() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [videoError, setVideoError] = useState(false)

  const places = [
    {
      icon: Snowflake,
      title: 'Auli Ski Resort',
      distance: '2 km',
      description: 'One of Asia\'s best skiing destinations with pristine slopes and stunning mountain views. Perfect for skiing, snowboarding, and winter sports enthusiasts.',
      highlights: ['Skiing', 'Snowboarding', 'Cable Car', 'Mountain Views'],
      color: 'from-blue-400 to-cyan-500',
      iconBg: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Mountain,
      title: 'Joshimath',
      distance: '16 km',
      description: 'A sacred town and the gateway to Badrinath. Explore ancient temples, bustling markets, and experience the local Garhwali culture.',
      highlights: ['Temples', 'Local Markets', 'Cultural Heritage'],
      color: 'from-purple-400 to-indigo-500',
      iconBg: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Mountain,
      title: 'Gorson Bugyal',
      distance: '3 km',
      description: 'A beautiful alpine meadow offering breathtaking views of Nanda Devi and other Himalayan peaks. Perfect for trekking and camping.',
      highlights: ['Trekking', 'Camping', 'Alpine Meadows', 'Wildflowers'],
      color: 'from-green-400 to-emerald-500',
      iconBg: 'bg-green-100 text-green-600',
    },
    {
      icon: Mountain,
      title: 'Chattrakund',
      distance: '5 km',
      description: 'A serene natural pond surrounded by lush meadows. A peaceful spot for picnics and nature photography.',
      highlights: ['Nature Spot', 'Photography', 'Picnic'],
      color: 'from-teal-400 to-cyan-500',
      iconBg: 'bg-teal-100 text-teal-600',
    },
    {
      icon: Mountain,
      title: 'Kwani Bugyal',
      distance: '8 km',
      description: 'One of the largest high-altitude meadows in India. Offers panoramic views and is a paradise for nature lovers and trekkers.',
      highlights: ['High Altitude', 'Panoramic Views', 'Trekking'],
      color: 'from-amber-400 to-orange-500',
      iconBg: 'bg-amber-100 text-amber-600',
    },
    {
      icon: Camera,
      title: 'Nanda Devi Peak View',
      distance: 'Various',
      description: 'Witness the majestic Nanda Devi, India\'s second-highest mountain. Multiple viewpoints around Auli offer spectacular sunrise and sunset views.',
      highlights: ['Sunrise Views', 'Sunset Views', 'Photography'],
      color: 'from-rose-400 to-pink-500',
      iconBg: 'bg-rose-100 text-rose-600',
    },
    {
      icon: Camera,
      title: 'Auli Artificial Lake',
      distance: '1 km',
      description: 'The world\'s highest artificial lake, created for snow-making. A unique attraction that reflects the surrounding peaks beautifully.',
      highlights: ['Artificial Lake', 'Reflections', 'Scenic Views'],
      color: 'from-sky-400 to-blue-500',
      iconBg: 'bg-sky-100 text-sky-600',
    },
    {
      icon: Mountain,
      title: 'Badrinath Temple',
      distance: '48 km',
      description: 'One of the four Char Dham pilgrimage sites. A sacred Hindu temple dedicated to Lord Vishnu, surrounded by stunning mountain scenery.',
      highlights: ['Pilgrimage', 'Temple', 'Spiritual'],
      color: 'from-yellow-400 to-amber-500',
      iconBg: 'bg-yellow-100 text-yellow-600',
    },
  ]

  return (
    <section id="explore" className="relative py-24 overflow-hidden">
      {/* Video Background */}
      {!videoError && (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover -z-10"
          onError={() => setVideoError(true)}
        >
          <source src="/videos/nearby-places-background.mp4" type="video/mp4" />
          <source src="/videos/nearby-places-background.webm" type="video/webm" />
        </video>
      )}
      
      {/* Fallback Gradient Background */}
      {videoError && (
        <div className="absolute inset-0 bg-gradient-to-b from-white to-earth-50 -z-10" />
      )}
      
      {/* Overlay for readability - lighter overlay to show video better */}
      <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] -z-10" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-earth-900 mb-6">
            Explore Nearby Places
          </h2>
          <div className="w-24 h-1 bg-clay-600 mx-auto mb-8" />
          <p className="text-xl text-earth-700 max-w-3xl mx-auto leading-relaxed">
            Discover the natural wonders, sacred sites, and adventure destinations surrounding Mud House Auli
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {places.map((place, index) => {
            const Icon = place.icon
            return (
              <motion.div
                key={place.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Gradient Header */}
                <div className={`h-32 bg-gradient-to-br ${place.color} relative`}>
                  <div className="absolute top-4 left-4">
                    <div className={`w-12 h-12 rounded-xl ${place.iconBg} flex items-center justify-center shadow-lg`}>
                      <Icon size={24} />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-3 py-1 rounded-full">
                      {place.distance}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-earth-900 mb-3">{place.title}</h3>
                  <p className="text-earth-700 text-sm leading-relaxed mb-4 line-clamp-3">
                    {place.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {place.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="text-xs font-medium px-2 py-1 bg-earth-100 text-earth-700 rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-earth-900 mb-4 flex items-center space-x-2">
                <Mountain className="text-clay-600" size={28} />
                <span>Adventure Activities</span>
              </h3>
              <ul className="space-y-2 text-earth-700">
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>Skiing and snowboarding (December to March)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>Trekking to nearby meadows and peaks</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>Photography tours of Himalayan landscapes</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>Cable car rides with panoramic views</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>Camping under starlit skies</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-earth-900 mb-4 flex items-center space-x-2">
                <Coffee className="text-clay-600" size={28} />
                <span>Planning Your Visit</span>
              </h3>
              <ul className="space-y-2 text-earth-700">
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>We can help arrange transportation to nearby places</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>Guided tours available upon request</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>Best time: Summer (April-June) and Winter (Dec-Mar)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>Pack warm clothing and trekking gear</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-clay-600 font-bold mt-1">•</span>
                  <span>Some places require permits - we can assist</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


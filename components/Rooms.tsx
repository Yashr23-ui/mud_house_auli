'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Bed, Home, Coffee } from 'lucide-react'

export default function Rooms() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Room photos - add your room images to public/images/rooms/ folder
  // Name them: room-1.jpg, room-2.jpg, room-3.jpg
  const rooms = [
    {
      image: '/images/rooms/room-1.png',
      fallback: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Cozy Bedroom',
      description: 'Comfortable accommodation with mountain views',
      icon: Bed,
    },
    {
      image: '/images/rooms/room-2.jpg',
      fallback: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Living Space',
      description: 'Warm and inviting common areas',
      icon: Home,
    },
    {
      image: '/images/rooms/room-3.png',
      fallback: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Dining Area',
      description: 'Enjoy meals with stunning views',
      icon: Coffee,
    },
  ]

  return (
    <section id="rooms" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-earth-900 mb-6">
            Our Rooms
          </h2>
          <div className="w-24 h-1 bg-clay-600 mx-auto mb-8" />
          <p className="text-xl text-earth-700 max-w-3xl mx-auto leading-relaxed">
            Comfortable and authentic spaces designed for your mountain retreat
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, index) => {
            const Icon = room.icon
            return (
              <motion.div
                key={room.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = room.fallback
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                      <Icon className="text-clay-600" size={24} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-earth-900 mb-2">{room.title}</h3>
                  <p className="text-earth-700 leading-relaxed">{room.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


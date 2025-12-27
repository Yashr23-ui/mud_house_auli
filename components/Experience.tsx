'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Sunrise, Coffee, Mountain, Moon, Star } from 'lucide-react'

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [experienceImage, setExperienceImage] = useState('/images/experience/experience-banner.jpg')

  useEffect(() => {
    // Check if experience image exists, otherwise use placeholder
    const img = new Image()
    img.onerror = () => {
      setExperienceImage('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')
    }
    img.src = '/images/experience/experience-banner.jpg'
  }, [])

  const dayMoments = [
    {
      time: 'Morning',
      icon: Sunrise,
      title: 'Sunrise & Breakfast',
      description: 'Wake up to breathtaking mountain views and enjoy a hearty breakfast with locally sourced ingredients.',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      time: 'Afternoon',
      icon: Mountain,
      title: 'Adventure & Exploration',
      description: 'Explore the surrounding trails, visit nearby villages, or simply relax and soak in the mountain air.',
      color: 'from-green-400 to-blue-500',
    },
    {
      time: 'Evening',
      icon: Coffee,
      title: 'Cozy Evenings',
      description: 'Gather around the fireplace with hot tea, share stories, and watch the sunset paint the sky.',
      color: 'from-purple-400 to-pink-500',
    },
    {
      time: 'Night',
      icon: Star,
      title: 'Starlit Skies',
      description: 'End your day under a canopy of stars, far from city lights, in complete tranquility.',
      color: 'from-indigo-400 to-purple-600',
    },
  ]

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-earth-900 mb-6">
            Your Experience
          </h2>
          <div className="w-24 h-1 bg-clay-600 mx-auto mb-8" />
          <p className="text-xl text-earth-700 max-w-3xl mx-auto leading-relaxed">
            Every moment at Mud House Auli is designed to reconnect you with nature and yourself.
          </p>
        </motion.div>

        {/* Day Moments */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {dayMoments.map((moment, index) => {
            const Icon = moment.icon
            return (
              <motion.div
                key={moment.time}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${moment.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                <div className="relative p-8 text-white h-full flex flex-col">
                  <div className="mb-4">
                    <Icon size={40} className="mb-4" />
                    <span className="text-sm font-semibold uppercase tracking-wider opacity-90">
                      {moment.time}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{moment.title}</h3>
                  <p className="text-white/90 leading-relaxed flex-grow">{moment.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Feature Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${experienceImage}')`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
          </div>
          <div className="relative z-10 p-12 md:p-20 text-white">
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              A Day in the Mountains
            </h3>
            <p className="text-xl md:text-2xl leading-relaxed max-w-3xl mb-8">
              From the first light of dawn to the last star of the night, experience the rhythm
              of mountain life. Whether you're seeking adventure or tranquility, Mud House Auli
              offers the perfect backdrop for your Himalayan journey.
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-clay-600 text-white rounded-full text-lg font-semibold hover:bg-clay-700 transition-colors"
            >
              Plan Your Visit
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Heart, Leaf, Mountain } from 'lucide-react'

export default function Story() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [storyImage, setStoryImage] = useState('/images/story/story-image.jpg')

  useEffect(() => {
    // Check if story image exists, otherwise use placeholder
    const img = new Image()
    img.onerror = () => {
      setStoryImage('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')
    }
    img.src = '/images/story/story-image.jpg'
  }, [])

  const values = [
    {
      icon: Heart,
      title: 'Handcrafted with Love',
      description: 'Every corner of Mud House Auli is thoughtfully designed and built by local artisans, preserving traditional building techniques.',
    },
    {
      icon: Leaf,
      title: 'Sustainable Living',
      description: 'Built with natural materials and designed to harmonize with nature, we minimize our environmental footprint while maximizing comfort.',
    },
    {
      icon: Mountain,
      title: 'Mountain Heritage',
      description: 'Experience authentic Himalayan culture and hospitality, connecting you to the rich traditions of the mountains.',
    },
  ]

  return (
    <section id="story" className="py-24 bg-gradient-to-b from-earth-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-earth-900 mb-6">
            Our Story
          </h2>
          <div className="w-24 h-1 bg-clay-600 mx-auto mb-8" />
          <p className="text-xl text-earth-700 max-w-3xl mx-auto leading-relaxed">
            Mud House Auli was born from a dream to create a space where travelers could experience
            the authentic beauty of mountain living, wrapped in warmth and comfort.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${storyImage}')`,
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-earth-900">A Vision of Authenticity</h3>
            <p className="text-lg text-earth-700 leading-relaxed">
              Nestled in the pristine mountains of Auli, our mud house represents a return to
              sustainable, earth-friendly architecture. Built using traditional techniques and
              natural materials, every wall tells a story of craftsmanship and care.
            </p>
            <p className="text-lg text-earth-700 leading-relaxed">
              We believe in slow travel—taking time to appreciate the simple pleasures of mountain
              life, from morning tea with panoramic views to evenings by the fireplace under a
              starlit sky.
            </p>
            <p className="text-lg text-earth-700 leading-relaxed">
              Our commitment extends beyond hospitality; we work closely with local communities,
              supporting artisans and preserving the cultural heritage of this beautiful region.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-clay-100 rounded-full mb-6">
                  <Icon className="text-clay-600" size={32} />
                </div>
                <h4 className="text-xl font-bold text-earth-900 mb-4">{value.title}</h4>
                <p className="text-earth-700 leading-relaxed">{value.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


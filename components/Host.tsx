'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Mountain, Award, Users, Snowflake, MapPin, Star } from 'lucide-react'

export default function Host() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hostImage, setHostImage] = useState('/images/host/kamal-kishore-dimri.jpeg')

  // Check if image exists, fallback to placeholder
  useEffect(() => {
    const img = new Image()
    img.onerror = () => {
      setHostImage('https://images.unsplash.com/photo-1539185441755-769473a23570?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')
    }
    img.src = '/images/host/kamal-kishore-dimri.jpeg'
  }, [])

  const achievements = [
    {
      icon: Mountain,
      title: 'Summited Mt. Kamet',
      description: 'Successfully summited one of the highest peaks in the Indian Himalayas, showcasing exceptional mountaineering skills.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Snowflake,
      title: 'Ski Instructor',
      description: 'Certified ski instructor in Auli, helping countless enthusiasts master the slopes of the Himalayas.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Users,
      title: 'Local Guide Expert',
      description: 'Years of experience guiding travelers through the mountains, sharing deep knowledge of local trails and culture.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Award,
      title: 'Mountaineering Expert',
      description: 'Extensive experience in high-altitude mountaineering with a deep understanding of mountain safety and techniques.',
      color: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <section id="host" className="py-24 bg-gradient-to-b from-earth-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-earth-900 mb-6">
            Meet Your Host
          </h2>
          <div className="w-24 h-1 bg-clay-600 mx-auto mb-8" />
          <p className="text-xl text-earth-700 max-w-3xl mx-auto leading-relaxed">
            Experience the mountains with a true Himalayan expert
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Host Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('${hostImage}')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center space-x-2 text-white mb-2">
                  <Star className="fill-yellow-400 text-yellow-400" size={20} />
                  <Star className="fill-yellow-400 text-yellow-400" size={20} />
                  <Star className="fill-yellow-400 text-yellow-400" size={20} />
                  <Star className="fill-yellow-400 text-yellow-400" size={20} />
                  <Star className="fill-yellow-400 text-yellow-400" size={20} />
                </div>
                <p className="text-white/90 text-sm">Expert Guide & Mountaineer</p>
              </div>
            </div>
          </motion.div>

          {/* Host Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-4xl font-bold text-earth-900 mb-2">Kamal Kishore Dimri</h3>
              <div className="flex items-center space-x-2 text-earth-700 mb-4">
                <MapPin size={18} className="text-clay-600" />
                <p className="text-lg">Auli, Uttarakhand</p>
              </div>
              <div className="flex items-center space-x-2 mb-6">
                <Mountain className="text-clay-600" size={24} />
                <span className="text-xl font-semibold text-earth-800">Mountaineer & Local Guide Expert</span>
              </div>
            </div>

            <p className="text-lg text-earth-700 leading-relaxed">
              Welcome to Mud House Auli! I'm Kamal Kishore Dimri, a passionate mountaineer and 
              experienced local guide with deep roots in the Himalayas. My journey in the mountains 
              began decades ago, and I've had the privilege of exploring some of the world's most 
              challenging peaks.
            </p>

            <p className="text-lg text-earth-700 leading-relaxed">
              Having successfully summited Mt. Kamet, one of India's highest peaks, I bring a wealth 
              of mountaineering expertise to your stay. As a certified ski instructor in Auli, I've 
              helped countless visitors discover the joy of skiing on these pristine slopes.
            </p>

            <p className="text-lg text-earth-700 leading-relaxed">
              My goal is to share the beauty, culture, and adventure of the Himalayas with every 
              guest. Whether you're seeking guided treks, skiing lessons, or simply want to learn 
              about the mountains, I'm here to make your experience unforgettable.
            </p>

            <div className="pt-4 border-t border-earth-200">
              <h4 className="text-xl font-bold text-earth-900 mb-3">Specializations</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-clay-100 text-clay-700 rounded-full text-sm font-medium">
                  High-Altitude Mountaineering
                </span>
                <span className="px-4 py-2 bg-clay-100 text-clay-700 rounded-full text-sm font-medium">
                  Ski Instruction
                </span>
                <span className="px-4 py-2 bg-clay-100 text-clay-700 rounded-full text-sm font-medium">
                  Mountain Safety
                </span>
                <span className="px-4 py-2 bg-clay-100 text-clay-700 rounded-full text-sm font-medium">
                  Local Culture & Heritage
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Achievements Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                <div className="relative p-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <h4 className="text-xl font-bold text-earth-900 mb-2">{achievement.title}</h4>
                  <p className="text-earth-700 leading-relaxed text-sm">{achievement.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 bg-gradient-to-br from-clay-50 to-earth-50 rounded-2xl p-8 md:p-12 shadow-lg text-center"
        >
          <h3 className="text-3xl font-bold text-earth-900 mb-4">
            Ready for an Adventure?
          </h3>
          <p className="text-xl text-earth-700 mb-8 max-w-2xl mx-auto">
            Let me guide you through the majestic Himalayas and share the stories, 
            trails, and experiences that have shaped my love for these mountains.
          </p>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-clay-600 text-white rounded-full text-lg font-semibold hover:bg-clay-700 transition-colors shadow-lg"
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}


'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Story from '@/components/Story'
import Experience from '@/components/Experience'
import Services from '@/components/Services'
import Rooms from '@/components/Rooms'
import Host from '@/components/Host'
import NearbyPlaces from '@/components/NearbyPlaces'
import Gallery from '@/components/Gallery'
import Location from '@/components/Location'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
        }
      })
    }, { threshold: 0.1 })

    reveals.forEach((reveal) => revealObserver.observe(reveal))
  }, [])

  return (
    <main className="min-h-screen">
      <Navbar isScrolled={isScrolled} />
      <Hero />
      <Story />
      <Experience />
      <Services />
      <Rooms />
      <Host />
      <NearbyPlaces />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
    </main>
  )
}


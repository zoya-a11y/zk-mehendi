"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "../ui/button"
import { Star, ShieldCheck, MapPin } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] pt-32 pb-20 flex items-center overflow-hidden bg-zk-background">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-zk-section rounded-l-[100px] -z-10 hidden lg:block" />
      <motion.div 
        initial={{ opacity: 0.05, scale: 0.8 }}
        animate={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-zk-primary pointer-events-none"
      />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Side Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left z-10"
            initial={{ opacity: 1, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex justify-center lg:justify-start mb-6 lg:-ml-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zk-secondary/30 bg-zk-secondary/10 text-zk-secondary text-sm font-semibold">
                <Star size={14} fill="currentColor" />
                <span>Bangalore&apos;s Premium Mehendi Artist</span>
              </div>
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-zk-primary leading-tight mb-6">
              Art That Speaks <br className="hidden md:block" />
              <span className="italic text-zk-secondary font-light">Through Henna</span>
            </h1>
            
            <p className="text-lg text-zk-text mb-8 max-w-xl mx-auto lg:mx-0">
              Elegant <Link href="/services/bridal-mehendi"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">Bridal</span></Link>, <Link href="/services/arabic-mehendi"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">Arabic</span></Link>, Baby Shower, Mom To Be, Engagement and Festival Mehendi crafted with perfection. Experience luxury henna artistry by the <Link href="/about"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">best mehendi artist in Bangalore</span></Link>.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <Button asChild variant="luxury" size="lg" className="w-full sm:w-auto rounded-full" data-testid="hero-book-btn">
                <Link href="/book">Book Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto rounded-full" data-testid="hero-gallery-btn">
                <Link href="/gallery">Explore Gallery</Link>
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm font-medium text-zk-text">
              <div className="flex items-center gap-2">
                <div className="flex items-center text-yellow-400">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <span>4.9 Google Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-zk-secondary" />
                <span>Trusted by Brides</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-zk-primary" />
                <span>Home Service Available</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side Image */}
          <motion.div 
            className="flex-1 relative w-full max-w-lg lg:max-w-none mx-auto"
            initial={{ opacity: 1, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative aspect-[4/5] rounded-t-full rounded-b-3xl overflow-hidden shadow-2xl luxury-shadow border-4 border-white">
              <Image 
                src="/gallery_media/WhatsApp Image 2026-07-05 at 7.03.32 PM.jpeg" 
                alt="Luxury Bridal Mehendi applied on a bride's hands"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-zk-secondary/20 flex items-center justify-center text-zk-secondary">
                <span className="font-bold text-xl">7+</span>
              </div>
              <div>
                <p className="font-bold text-zk-primary">Years of</p>
                <p className="text-sm text-zk-text">Experience</p>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}

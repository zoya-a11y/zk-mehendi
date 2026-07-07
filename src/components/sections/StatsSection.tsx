"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "1200+", label: "Designs Created" },
  { value: "4.9★", label: "Average Rating" },
  { value: "7+", label: "Years Experience" },
  { value: "50+", label: "Wedding Events" },
]

export function StatsSection() {
  return (
    <section className="py-12 bg-zk-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] pointer-events-none mix-blend-overlay"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 lg:gap-24">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <h3 className="font-heading text-4xl md:text-5xl font-bold text-zk-secondary mb-2">
                {stat.value}
              </h3>
              <p className="text-white/80 font-medium text-sm uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

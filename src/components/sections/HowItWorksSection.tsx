"use client"

import { motion } from "framer-motion"
import { CalendarCheck, PhoneCall, Paintbrush, HeartHandshake } from "lucide-react"

const steps = [
  {
    icon: <PhoneCall size={24} />,
    title: "1. Consultation & Booking",
    description: "Reach out via WhatsApp or call. We'll discuss your occasion, style preference, and confirm the date."
  },
  {
    icon: <CalendarCheck size={24} />,
    title: "2. Confirm Details",
    description: "Select your desired mehendi package and finalize the location for our home service."
  },
  {
    icon: <Paintbrush size={24} />,
    title: "3. The Artistry",
    description: "Our professional artist arrives at your doorstep to craft your luxurious mehendi design."
  },
  {
    icon: <HeartHandshake size={24} />,
    title: "4. Celebrate",
    description: "Enjoy your beautiful, rich-staining natural mehendi for your special celebration."
  }
]

export function HowItWorksSection() {
  return (
    <section className="py-24 bg-zk-primary relative overflow-hidden">
      {/* Decorative Mandala Half */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10 rounded-bl-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-zk-secondary mb-4">
            How Booking Works
          </h2>
          <p className="text-white/80">
            A seamless, stress-free process to get the best mehendi experience in Bangalore.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 1, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-1/2 w-full h-[2px] bg-gradient-to-r from-zk-secondary/50 to-transparent z-0" />
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-zk-background/10 border border-zk-secondary/30 flex items-center justify-center text-zk-secondary mb-6 shadow-[0_0_30px_rgba(212,175,55,0.15)] backdrop-blur-sm">
                  {step.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

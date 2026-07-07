"use client"

import { motion } from "framer-motion"
import { Leaf, Heart, MapPin, Sparkles, Star, Clock } from "lucide-react"
import Link from "next/link"

const reasons = [
  {
    title: "Customised Design",
    description: "Bespoke patterns customized to your personal style and bridal outfit.",
    icon: <Sparkles size={24} />,
  },
  {
    title: "Natural Henna",
    description: "100% organic, chemical-free henna that yields a rich, dark stain safely.",
    icon: <Leaf size={24} />,
  },
  {
    title: "Professional Artist",
    description: "Expertise and professionalism you can trust on your biggest day.",
    icon: <Star size={24} />,
  },
  {
    title: "Home Service",
    description: "Enjoy a comfortable, luxury experience right at your doorstep in Bangalore.",
    icon: <MapPin size={24} />,
  },
  {
    title: "Affordable Packages",
    description: "Premium service combined with transparent and <Link href=\"/pricing\"><span className=\"text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4\">competitive pricing</span></Link>.",
    icon: <Heart size={24} />,
  },
  {
    title: "On Time Service",
    description: "We value your time and guarantee prompt, reliable service for your big day.",
    icon: <Clock size={24} />,
  }
]

export function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-zk-section relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 1, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-zk-primary mb-6">
                Why Choose <br/> ZK Mehendi Art?
              </h2>
              <p className="text-zk-text text-lg mb-8 leading-relaxed">
                We don't just apply mehendi; we craft memories. Our commitment to quality, <Link href="/blog?category=Henna%20Care"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">natural ingredients</span></Link>, and <Link href="/gallery"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">stunning artistry</span></Link> sets us apart as <Link href="/about"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">Bangalore's premier choice</span></Link>.
              </p>
              
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl hidden lg:block border-8 border-white">
                <img 
                  src="/images/why-choose-us.jpg" 
                  alt="Henna Application"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-zk-primary/5"
              >
                <div className="w-12 h-12 rounded-full bg-zk-primary/10 flex items-center justify-center text-zk-primary mb-6">
                  {reason.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-zk-dark mb-3">
                  {reason.title}
                </h3>
                <p className="text-zk-text text-sm">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

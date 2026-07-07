"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Shabana Begum",
    location: "Indiranagar, Bangalore",
    occasion: "Bridal Mehendi",
    rating: 5,
    text: "Zoya is incredibly talented! My bridal mehendi came out exactly how I pictured it. The stain was dark maroon, and the details were flawless. Highly recommend her for any bride in Bangalore.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Rajashree",
    location: "Koramangala, Bangalore",
    occasion: "Baby Shower",
    rating: 5,
    text: "Loved the natural henna she used for my baby shower. It was completely safe and smelled amazing. The mandala design on the back of my hand was so elegant and beautiful.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Priya Sharma",
    location: "Jayanagar, Bangalore",
    occasion: "Eid Celebration",
    rating: 5,
    text: "Got Arabic mehendi done for Eid. Zoya was extremely professional, arrived on time for the home service, and her speed without compromising quality is unmatched!",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-zk-section">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-zk-primary mb-4">
            Trusted by Brides
          </h2>
          <p className="text-zk-text">
            Read what our beautiful clients have to say about their luxury mehendi experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow relative border border-zk-primary/5"
            >
              <Quote className="absolute top-6 right-6 text-zk-secondary/20" size={48} />
              
              <div className="flex items-center gap-4 mb-6">
                <Image 
                  src={testimonial.image} 
                  alt={`${testimonial.name} profile photo`}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-full object-cover border-2 border-zk-secondary/50"
                />
                <div>
                  <h4 className="font-bold text-zk-dark">{testimonial.name}</h4>
                  <p className="text-xs text-zk-text">{testimonial.location}</p>
                </div>
              </div>
              
              <div className="flex text-yellow-400 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-zk-text text-sm italic mb-4 leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>
              
              <div className="inline-block px-3 py-1 bg-zk-background rounded-full text-xs font-semibold text-zk-primary">
                {testimonial.occasion}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

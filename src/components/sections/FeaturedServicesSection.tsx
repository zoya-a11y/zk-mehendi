"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const services = [
  {
    title: "Bridal Mehendi",
    description: "Intricate, full-length designs for your special day.",
    image: "/images/bridal%20mehendi1.png",
    slug: "bridal-mehendi"
  },
  {
    title: "Engagement Mehendi",
    description: "Elegant patterns to celebrate your ring ceremony.",
    image: "/images/engagement%20mehendi.jpg",
    slug: "engagement-mehendi"
  },
  {
    title: "Baby Shower Mehendi",
    description: "Safe, natural henna designs for the mom-to-be.",
    image: "/images/Baby%20Shower%20Mehendi.jpg",
    slug: "baby-shower-mehendi"
  },
  {
    title: "Arabic Mehendi",
    description: "Bold, spaced-out floral and vine motifs.",
    image: "/images/arabic%20mehendi.jpg",
    slug: "arabic-mehendi"
  },
  {
    title: "Festival Mehendi",
    description: "Celebrate Eid, Diwali, and Teej with traditional art.",
    image: "/images/festival%20mehendi.jpg",
    slug: "festival-mehendi"
  },
  {
    title: "Party Mehendi",
    description: "Minimalist and stylish designs for any occasion.",
    image: "/images/luxury%20mehendi.jpg",
    slug: "party-mehendi"
  }
]

export function FeaturedServicesSection() {
  return (
    <section id="services" className="py-24 bg-zk-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-zk-primary mb-4">
            Featured Services
          </h2>
          <p className="text-zk-text leading-relaxed">
            Explore our range of <Link href="/services"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">premium mehendi services</span></Link> tailored for your special occasions. Every design is crafted with love and natural, <Link href="/blog?category=Henna%20Care"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">chemical-free henna</span></Link>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 1, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500 border border-zk-primary/10 flex flex-col"
            >
              <Link href={`/services/${service.slug}`} className="relative h-64 overflow-hidden block">
                <Image 
                  src={service.image} 
                  alt={`${service.title} - Luxury Mehendi Service in Bangalore`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
              
              <div className="p-8 flex flex-col flex-1">
                <h3 className="font-heading text-2xl font-semibold text-zk-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-zk-text text-sm mb-6 flex-1">
                  {service.description}
                </p>
                <Link href={`/services/${service.slug}`} aria-label={`Explore ${service.title}`} data-testid={`service-explore-${service.title.toLowerCase().replace(' ', '-')}`} className="inline-flex items-center gap-2 text-zk-secondary font-semibold hover:text-zk-primary transition-colors mt-auto uppercase tracking-wide text-sm w-fit group/btn">
                  Explore {service.title} <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

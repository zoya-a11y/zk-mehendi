import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { getServiceBySlug, allServiceSlugs } from "@/lib/data/servicesData"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Clock, IndianRupee, MapPin } from "lucide-react"
import Link from "next/link"
import { FAQSection } from "@/components/sections/FAQSection"

type Props = {
  params: { slug: string }
}

// Generate all 30+ static routes at build time for instant loading & perfect SEO
export function generateStaticParams() {
  return allServiceSlugs.map((slug) => ({
    slug: slug,
  }))
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getServiceBySlug(params.slug)
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `https://zkmehendiart.vercel.app/services/${service.slug}`,
    }
  }
}

export default function ServiceLandingPage({ params }: Props) {
  const service = getServiceBySlug(params.slug)

  // JSON-LD Schema for Service
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.seoDescription,
    "provider": {
      "@type": "LocalBusiness",
      "name": "ZK Mehendi Art",
      "image": service.image,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Bangalore",
        "addressRegion": "Karnataka",
        "addressCountry": "IN"
      }
    },
    "areaServed": {
      "@type": "City",
      "name": "Bangalore"
    },
    "offers": {
      "@type": "Offer",
      "price": service.startingPrice,
      "priceCurrency": "INR"
    }
  }

  return (
    <main className="min-h-screen bg-zk-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      
      {/* Dynamic Hero */}
      <section className="pt-40 pb-20 relative overflow-hidden bg-zk-dark text-white">
        <div className="absolute inset-0">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-zk-dark to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-zk-secondary mb-6">
              {service.title}
            </h1>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              {service.shortDescription}
            </p>
            
            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium">
                <MapPin size={16} className="text-zk-secondary" />
                <span>Bangalore Home Service</span>
              </div>
            </div>

            <Link href={`/book?service=${service.slug}`}>
              <Button variant="luxury" size="lg" className="rounded-full px-8 py-6 text-lg">
                Book {service.title} Package
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Description & Benefits */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-4xl font-bold text-zk-primary mb-6">About {service.title}</h2>
              <p className="text-zk-text text-lg leading-relaxed mb-8">
                {service.longDescription}
              </p>
              
              <h3 className="font-bold text-zk-dark mb-4 text-xl">Service Benefits:</h3>
              <ul className="space-y-4">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-zk-secondary shrink-0 mt-1" size={20} />
                    <span className="text-zk-text">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img src={service.image} alt={`${service.title} Application`} className="w-full h-full object-cover" />
              </div>
              {/* Decorative Frame */}
              <div className="absolute inset-0 border-2 border-zk-secondary/50 rounded-3xl -m-4 pointer-events-none hidden md:block" />
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic FAQ for this specific service */}
      {/* We reuse FAQSection layout but inject dynamic FAQs if we modify it, for brevity we will just render them directly here */}
      <section className="py-24 bg-zk-section">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold text-zk-primary mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="space-y-6">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-zk-primary/10">
                <h4 className="font-bold text-lg text-zk-dark mb-2">{faq.question}</h4>
                <p className="text-zk-text">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 luxury-gradient text-center">
         <div className="container mx-auto px-6">
            <h2 className="font-heading text-4xl font-bold text-white mb-8">Secure Your Date</h2>
            <Link href={`/book?service=${service.slug}`}>
              <Button variant="luxury" size="lg" className="rounded-full px-10">
                Book {service.title} Now
              </Button>
            </Link>
         </div>
      </section>

      <Footer />
    </main>
  )
}

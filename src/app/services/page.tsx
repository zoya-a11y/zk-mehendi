import Link from "next/link"
import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { servicesData, allServiceSlugs, getServiceBySlug } from "@/lib/data/servicesData"
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "Luxury Mehendi Services in Bangalore | ZK Mehendi Art",
  description: "Elegant Mehendi for Weddings, Engagements, Baby Showers, Festivals and Every Special Occasion in Bangalore.",
}

export default function ServicesPage() {
  // We'll map a few top-tier services prominently, then list the rest.
  const featured = servicesData;
  
  return (
    <main className="min-h-screen bg-zk-background">
      <Navigation />
      
      {/* Hero Banner */}
      <section className="pt-40 pb-20 luxury-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] mix-blend-overlay"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
            Luxury Mehendi Services <br className="hidden md:block"/> in Bangalore
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Elegant Mehendi for Weddings, Engagements, Baby Showers, Festivals and Every Special Occasion.
          </p>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {featured.map((service) => (
              <div key={service.slug} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-zk-primary/10 flex flex-col">
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <h2 className="font-heading text-3xl font-bold text-zk-primary mb-3">
                    {service.title}
                  </h2>
                  <p className="text-zk-text mb-6">
                    {service.shortDescription}
                  </p>
                  
                  <div className="flex gap-6 mb-8 text-sm text-zk-text font-medium border-t border-b border-zk-primary/5 py-4">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-zk-secondary" />
                      <span>Home Service</span>
                    </div>
                  </div>
                  
                  <div className="mt-auto flex flex-col sm:flex-row gap-4">
                    <Link href={`/book?service=${service.slug}`} className="flex-1">
                      <Button variant="luxury" className="w-full rounded-full">Book {service.title}</Button>
                    </Link>
                    <Link href={`/services/${service.slug}`} className="flex-1">
                      <Button variant="outline" className="w-full rounded-full border-zk-primary text-zk-primary group-hover:bg-zk-primary group-hover:text-white px-2">
                        View Details <ArrowRight size={16} className="ml-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Explore All Specialized Services */}
      <section className="py-24 bg-zk-section">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-zk-primary mb-12">Explore All Specialized Services</h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {allServiceSlugs.map(slug => (
              <Link 
                key={slug} 
                href={`/services/${slug}`}
                className="px-6 py-3 bg-white rounded-full text-sm font-medium text-zk-text hover:text-zk-primary hover:shadow-md border border-zk-primary/10 transition-all capitalize"
              >
                {slug.replace(/-/g, ' ')}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

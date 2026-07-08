import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { generateLocalBusinessSchema } from "@/lib/seo"
import Link from "next/link"
import { Star, MapPin, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Best Mehendi Artist in Bangalore | ZK Mehendi Art",
  description: "ZK Mehendi Art is the top-rated luxury mehendi artist in Bangalore, offering premium Bridal, Arabic, and organic henna home services.",
  alternates: {
    canonical: "https://zkmehendiart.vercel.app/locations/bangalore"
  }
}

export default function BangaloreLocationPage() {
  const schema = generateLocalBusinessSchema(
    "ZK Mehendi Art Bangalore", 
    "https://zkmehendiart.vercel.app/locations/bangalore",
    "https://images.unsplash.com/photo-1595180419077-d6023cbaf22e?q=80&w=800",
    "Premium Bridal & Luxury Mehendi Artist serving all of Bangalore.",
    "Bangalore"
  );

  return (
    <main className="min-h-screen bg-zk-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navigation />

      <section className="pt-40 pb-20 bg-zk-dark text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1595180419077-d6023cbaf22e?q=80&w=1200&auto=format&fit=crop" alt="Bridal Mehendi in Bangalore" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zk-secondary/20 text-zk-secondary text-sm font-semibold mb-6">
            <Star size={14} fill="currentColor" /> 4.9 Rated on Google
          </div>
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Best Mehendi Artist <br /> in Bangalore
          </h1>
          <p className="text-xl text-white/80 mb-10 leading-relaxed">
            Experience the luxury of premium, organic henna artistry at your doorstep. From magnificent royal bridal designs to elegant Arabic trails.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/book">
              <Button variant="luxury" size="lg" className="rounded-full px-10 h-14">Book Home Service</Button>
            </Link>
            <Button variant="outline" size="lg" className="rounded-full px-10 h-14 border-white text-white hover:bg-white hover:text-zk-primary">
              WhatsApp Us
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-4xl font-bold text-zk-primary mb-6">Why Bangalore Brides Choose Us</h2>
              <p className="text-zk-text text-lg mb-8 leading-relaxed">
                Finding a reliable, professional mehendi artist in the bustling city of Namma Bengaluru can be daunting. ZK Mehendi Art brings the premium studio experience directly to your home, avoiding traffic and stress.
              </p>
              <ul className="space-y-4">
                {["100% Organic, Essential-Oil Free Henna", "Guaranteed Dark, Rich Mahogany Stain", "Professional Home Service across Bangalore", "Highly detailed Portrait & Mandala expertise"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-zk-secondary shrink-0 mt-1" size={20} />
                    <span className="text-zk-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <img src="https://plus.unsplash.com/premium_photo-1682092147136-1e0e8e6ab203?q=80&w=800&auto=format&fit=crop" alt="Mehendi Artist applying henna" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-zk-section text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <MapPin className="mx-auto text-zk-secondary mb-4" size={48} />
          <h2 className="font-heading text-4xl font-bold text-zk-primary mb-6">Areas We Cover in Bangalore</h2>
          <p className="text-zk-text text-lg mb-12">
            We provide our luxury mehendi home services across all major neighborhoods in Bangalore.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Whitefield", "Koramangala", "HSR Layout", "Indiranagar", "Jayanagar", "JP Nagar", "Malleswaram", "Electronic City", "Bellandur"].map(area => (
              <Link key={area} href={`/locations/${area.toLowerCase().replace(' ', '-')}`} className="bg-white px-5 py-2 rounded-full text-sm font-semibold text-zk-dark border border-zk-primary/10 hover:border-zk-secondary transition-colors">
                {area}
              </Link>
            ))}
            <Link href="/locations" className="bg-zk-primary text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors hover:bg-zk-dark">
              View All 30+ Areas
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

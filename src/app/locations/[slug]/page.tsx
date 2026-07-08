import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { generateLocalBusinessSchema, generateFAQSchema } from "@/lib/seo"
import { getLocationBySlug, allLocationSlugs } from "@/lib/data/locationsData"
import Link from "next/link"
import { MapPin, Check, Star } from "lucide-react"
import { FAQSection } from "@/components/sections/FAQSection"

type Props = {
  params: { slug: string }
}

export function generateStaticParams() {
  return allLocationSlugs.map((slug) => ({
    slug: slug,
  }))
}

export function generateMetadata({ params }: Props): Metadata {
  const loc = getLocationBySlug(params.slug)
  return {
    title: `Best Mehendi Artist in ${loc.name}, Bangalore | Home Service`,
    description: `Looking for a luxury mehendi artist near ${loc.name}? ZK Mehendi Art offers premium bridal and Arabic henna services at your doorstep in ${loc.name}, Bangalore.`,
    alternates: {
      canonical: `https://zkmehendiart.vercel.app/locations/${loc.slug}`
    }
  }
}

export default function NeighborhoodLocationPage({ params }: Props) {
  const loc = getLocationBySlug(params.slug)
  
  const localBusinessSchema = generateLocalBusinessSchema(
    `ZK Mehendi Art in ${loc.name}`, 
    `https://zkmehendiart.vercel.app/locations/${loc.slug}`,
    "https://images.unsplash.com/photo-1595180419077-d6023cbaf22e?q=80&w=800",
    `Premium Mehendi Artist serving ${loc.name}, Bangalore.`,
    loc.name
  );

  const localFaqs = [
    { question: `Do you charge extra for travel to ${loc.name}?`, answer: `Travel within 10km of our base is free. For specific locations in ${loc.name}, a minor travel fee may apply depending on the exact distance.` },
    { question: `Are your artists familiar with venues around ${loc.name}?`, answer: `Yes! We have worked extensively at major hotels and residential complexes throughout ${loc.name} and the surrounding landmarks like ${loc.landmarks[0]}.` }
  ];
  
  const faqSchema = generateFAQSchema(localFaqs);

  return (
    <main className="min-h-screen bg-zk-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navigation />

      {/* Localized Hero */}
      <section className="pt-40 pb-20 bg-zk-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] mix-blend-overlay"></div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-semibold mb-6">
            <MapPin size={16} className="text-zk-secondary" /> Serving {loc.name}, Bangalore
          </div>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-zk-secondary mb-6 leading-tight">
            Premium Mehendi Artist <br /> in {loc.name}
          </h1>
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            {loc.travelInfo} Experience luxury bridal and party henna in the comfort of your home.
          </p>
          <Link href="/book">
            <Button variant="luxury" size="lg" className="rounded-full px-10 h-14 text-base">Book Home Service in {loc.name}</Button>
          </Link>
        </div>
      </section>

      {/* Localized Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-xl">
              <img src="https://images.unsplash.com/photo-1610425330368-809ba249f782?q=80&w=800&auto=format&fit=crop" alt={`Mehendi in ${loc.name}`} className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="font-heading text-3xl font-bold text-zk-primary mb-6">Luxury Henna Near {loc.name}</h2>
              <p className="text-zk-text text-lg mb-6 leading-relaxed">
                Whether you reside near {loc.landmarks[0]} or anywhere else in {loc.name}, our professional artists arrive on time with freshly mixed organic henna. Avoid the Bangalore traffic and let us bring the studio experience to your living room.
              </p>
              <h3 className="font-bold text-zk-dark mb-4">Why Locals Choose Us:</h3>
              <ul className="space-y-3 mb-8">
                {["Punctual, professional home service", "100% natural, chemical-free paste", "Customizable packages for brides and guests"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-zk-secondary shrink-0 mt-0.5" size={18} />
                    <span className="text-zk-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Localized FAQs */}
      <section className="py-24 bg-zk-section">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-zk-primary mb-10 text-center">Frequently Asked Questions for {loc.name}</h2>
          <div className="space-y-6">
            {localFaqs.map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-zk-primary/10">
                <h4 className="font-bold text-lg text-zk-dark mb-2">{faq.question}</h4>
                <p className="text-zk-text">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

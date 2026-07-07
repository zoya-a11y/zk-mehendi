import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Check, Info } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Pricing & Packages | ZK Mehendi Art Bangalore",
  description: "View our luxury mehendi packages including Basic, Premium, Royal Bridal, and Destination Wedding packages in Bangalore.",
}

const packages = [
  {
    id: "basic",
    name: "Basic Elegance",
    price: "₹600",
    description: "Perfect for guests, bridesmaids, or simple festival requirements.",
    features: [
      "Simple Arabic or Minimal design",
      "Front or back of one hand",
      "100% Organic Henna",
      "Duration: ~30-45 Mins"
    ],
    highlighted: false,
  },
  {
    id: "premium",
    name: "Premium Occasion",
    price: "₹3,000",
    description: "Ideal for engagements, baby showers, or heavy festival designs.",
    features: [
      "Bridal design (Front & Back)",
      "Leg design (Indian style)",
      "Duration: ~2-3 Hours"
    ],
    highlighted: true,
  },
  {
    id: "royal-bridal",
    name: "Royal Bridal",
    price: "₹5,000",
    description: "The ultimate luxury bridal experience with bespoke detailing.",
    features: [
      "Bespoke Full Hand & Feet Design",
      "Custom Portraits or Figures",
      "Pre-wedding consultation",
      "Premium Aftercare Kit included",
      "Duration: ~5-7 Hours"
    ],
    highlighted: false,
  },
  {
    id: "destination",
    name: "Destination Wedding",
    price: "Custom",
    description: "Comprehensive henna services for the bride and guests anywhere.",
    features: [
      "Bridal + 10 Guest minimum",
      "Travel & Accommodation (actuals)",
      "Multi-artist team available",
      "Exclusive Mehendi Night coverage"
    ],
    highlighted: false,
  }
]

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-zk-background">
      <Navigation />
      
      <section className="pt-40 pb-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-zk-primary mb-6">
            Luxury Packages & Pricing
          </h1>
          <p className="text-zk-text max-w-2xl mx-auto text-lg mb-16">
            Transparent, premium pricing for an unforgettable henna experience. All our packages include the use of our signature organic, chemical-free henna for the richest stain.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg) => (
              <div 
                key={pkg.id} 
                className={`rounded-3xl p-8 text-left transition-all duration-300 relative ${
                  pkg.highlighted 
                    ? "bg-zk-primary text-white shadow-2xl scale-105 border-none" 
                    : "bg-white text-zk-dark border border-zk-primary/10 hover:shadow-xl hover:-translate-y-1"
                }`}
              >
                {pkg.highlighted && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zk-secondary text-zk-dark text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest shadow-md">
                    Most Popular
                  </div>
                )}
                
                <h3 className={`font-heading text-2xl font-bold mb-2 ${pkg.highlighted ? "text-zk-secondary" : "text-zk-primary"}`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm mb-6 ${pkg.highlighted ? "text-white/80" : "text-zk-text"}`}>
                  {pkg.description}
                </p>
                <div className="mb-8">
                  <span className="text-4xl font-bold">{pkg.price}</span>
                  {pkg.price !== "Custom" && <span className={`text-sm ${pkg.highlighted ? "text-white/70" : "text-zk-text"}`}> / starting</span>}
                </div>
                
                <ul className="space-y-4 mb-10 flex-1">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className={`shrink-0 mt-0.5 ${pkg.highlighted ? "text-zk-secondary" : "text-zk-primary"}`} size={18} />
                      <span className={`text-sm ${pkg.highlighted ? "text-white/90" : "text-zk-text"}`}>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link href={`/book?package=${pkg.id}`} className="block w-full">
                  <Button 
                    variant={pkg.highlighted ? "luxury" : "outline"} 
                    className={`w-full rounded-full h-12 ${!pkg.highlighted && "border-zk-primary text-zk-primary"}`}
                  >
                    Select Package
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          
          {/* Important Note */}
          <div className="mt-16 max-w-3xl mx-auto bg-zk-section p-6 rounded-2xl flex gap-4 text-left border border-zk-secondary/30">
            <Info className="text-zk-secondary shrink-0 mt-1" size={24} />
            <div>
              <h4 className="font-bold text-zk-dark mb-1">Important Information</h4>
              <p className="text-sm text-zk-text">
                Prices listed are starting rates and can differ based on the final design chosen. Traveling charges are applicable for everyone. A 30% non-refundable advance is required to block your date.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

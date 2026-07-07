import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { FAQSection } from "@/components/sections/FAQSection"

export const metadata: Metadata = {
  title: "Frequently Asked Questions | ZK Mehendi Art",
  description: "Find answers to all your questions regarding bridal mehendi, pricing, home service, and henna aftercare.",
}

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-zk-background">
      <Navigation />
      
      <section className="pt-40 pb-10">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-zk-primary mb-6">
            Help & Support
          </h1>
          <p className="text-zk-text max-w-xl mx-auto">
            Everything you need to know before booking your luxury mehendi experience in Bangalore.
          </p>
        </div>
      </section>

      {/* We reuse the FAQ Section component we already built, which has the accordion logic */}
      <FAQSection />

      <Footer />
    </main>
  )
}

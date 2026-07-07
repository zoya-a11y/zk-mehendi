import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import Link from "next/link"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | Best Mehendi Artist in Bangalore",
  description: "Learn about ZK Mehendi Art, the best luxury mehendi artist in Bangalore, specializing in bespoke bridal henna, Arabic designs, and organic mehendi."
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zk-background">
      <Navigation />
      
      <section className="pt-40 pb-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-zk-primary mb-6">
            About ZK Mehendi Art
          </h1>
          <p className="text-zk-text text-lg mb-16 leading-relaxed">
            Welcome to ZK Mehendi Art, where tradition meets luxury. As the <Link href="/"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">best mehendi artist in Bangalore</span></Link>, we are dedicated to crafting unforgettable memories through the ancient art of henna. 
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left items-center mb-20">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-square">
              <img 
                src="/images/about_mehendi_artist.jpg" 
                alt="Professional Mehendi Artist applying henna" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading text-3xl font-bold text-zk-primary mb-4">Our Journey</h2>
              <p className="text-zk-text mb-4 leading-relaxed">
                What began as a passionate hobby has blossomed into Bangalore's premier luxury mehendi service. Zoya has spent years perfecting her craft, drawing inspiration from classical Indian motifs, intricate Arabic geometry, and contemporary fusion designs.
              </p>
              <p className="text-zk-text leading-relaxed">
                Today, we are proud to be recognized as a top-tier <Link href="/services"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">bridal mehendi artist</span></Link>, trusted by hundreds of brides to add that perfect touch of elegance to their special day.
              </p>
            </div>
          </div>

          <div className="bg-zk-section p-10 rounded-3xl border border-zk-primary/10 mb-20">
            <h2 className="font-heading text-3xl font-bold text-zk-primary mb-6">Our Promise: 100% Organic Henna</h2>
            <p className="text-zk-text max-w-2xl mx-auto leading-relaxed">
              We believe that true beauty shouldn't come at the cost of your skin's health. That's why we strictly use <Link href="/blog"><span className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">100% natural, organic henna</span></Link> mixed with essential oils. Our chemical-free paste not only guarantees a rich, dark maroon stain but also ensures a completely safe and soothing experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-zk-primary/5">
              <h3 className="font-heading text-xl font-bold text-zk-dark mb-3">Luxury Home Service</h3>
              <p className="text-zk-text text-sm">We bring the premium mehendi experience right to your doorstep, anywhere in Bangalore, ensuring your comfort and convenience.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-zk-primary/5">
              <h3 className="font-heading text-xl font-bold text-zk-dark mb-3">Bespoke Designs</h3>
              <p className="text-zk-text text-sm">Every bride is unique, and her mehendi should be too. We customize our designs to perfectly match your bridal outfit and personal style.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-zk-primary/5">
              <h3 className="font-heading text-xl font-bold text-zk-dark mb-3">Professionalism</h3>
              <p className="text-zk-text text-sm">Punctuality, hygiene, and a seamless booking process are the hallmarks of our luxury service.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

"use client"

import { Button } from "../ui/button"

export function FinalCTASection() {
  return (
    <section className="py-24 luxury-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] pointer-events-none mix-blend-overlay"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Ready to Make Your Special <br className="hidden md:block" /> Day Beautiful?
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
          Book your Mehendi appointment today with Bangalore's finest artist. Let us add a touch of luxury and tradition to your celebration.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/book">
            <Button variant="luxury" size="lg" className="rounded-full w-full sm:w-auto font-bold text-base px-10 h-14">
              Book Appointment
            </Button>
          </a>
          <a href="https://wa.me/918710867609" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="lg" className="rounded-full w-full sm:w-auto font-bold text-base px-10 h-14 border-white text-white hover:bg-white hover:text-zk-primary">
              WhatsApp Us
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}

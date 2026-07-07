"use client"

import { useState } from "react"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { CalendarCheck, MapPin, Sparkles, MessageCircle } from "lucide-react"

export default function BookAppointmentPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      await fetch("https://formsubmit.co/ajax/zkmehendiart12@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });
      setIsSubmitted(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-zk-background">
      <Navigation />
      
      <section className="pt-40 pb-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-zk-primary mb-6">
              Book Your Appointment
            </h1>
            <p className="text-zk-text text-lg max-w-2xl mx-auto">
              Secure your date with Bangalore's finest luxury mehendi artist. Fill out the details below and we will confirm your booking shortly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Info Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-zk-primary/10">
                <h3 className="font-heading text-xl font-bold text-zk-primary mb-6">Why Choose ZK Mehendi?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Sparkles className="text-zk-secondary shrink-0 mt-1" size={20} />
                    <span className="text-zk-text text-sm">100% Organic & Chemical-Free Henna</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CalendarCheck className="text-zk-secondary shrink-0 mt-1" size={20} />
                    <span className="text-zk-text text-sm">Guaranteed Rich, Dark Stain</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="text-zk-secondary shrink-0 mt-1" size={20} />
                    <span className="text-zk-text text-sm">Professional Home & Venue Service</span>
                  </li>
                </ul>
                <div className="mt-8 pt-8 border-t border-zk-primary/10">
                  <p className="text-sm text-zk-text mb-4">Have urgent questions?</p>
                  <a href="https://wa.me/918710867609" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full rounded-full border-zk-primary text-zk-primary hover:bg-zk-primary hover:text-white transition-colors">
                      <MessageCircle size={18} className="mr-2" /> WhatsApp Us
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2 bg-zk-section p-8 md:p-12 rounded-[3rem] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>
              
              <h3 className="font-heading text-3xl font-bold text-zk-primary mb-8">Reservation Details</h3>
              
              {isSubmitted ? (
                <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-zk-primary/10">
                  <div className="w-20 h-20 bg-zk-section rounded-full flex items-center justify-center mx-auto mb-6">
                    <CalendarCheck size={40} className="text-zk-secondary" />
                  </div>
                  <h4 className="font-heading text-3xl font-bold text-zk-primary mb-4">Booking Received!</h4>
                  <p className="text-zk-text text-lg max-w-md mx-auto">
                    Thank you! Your appointment request has been sent successfully. We will contact you shortly to confirm the details.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <input type="hidden" name="_subject" value="New Booking Request from ZK Mehendi!" />
                  <input type="hidden" name="_captcha" value="false" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-zk-dark mb-2">First Name</label>
                      <input type="text" name="First Name" required className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none bg-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zk-dark mb-2">Last Name</label>
                      <input type="text" name="Last Name" required className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none bg-white" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-zk-dark mb-2">Email Address</label>
                      <input type="email" name="Email" required className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none bg-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zk-dark mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        name="Phone Number" 
                        required 
                        pattern="[0-9]{10}"
                        maxLength={10}
                        minLength={10}
                        title="Please enter a valid 10-digit phone number"
                        className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none bg-white" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-zk-dark mb-2">Event Date</label>
                      <input type="date" name="Event Date" required className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none bg-white text-zk-text" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zk-dark mb-2">Service Required</label>
                      <select name="Service" required className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none bg-white text-zk-text">
                        <option value="">Select Service...</option>
                        <option value="Bridal Mehendi">Bridal Mehendi</option>
                        <option value="Baby Shower">Baby Shower / Godh Bharai</option>
                        <option value="Engagement">Engagement Mehendi</option>
                        <option value="Festival">Festival Mehendi</option>
                        <option value="Other">Other Event</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-zk-dark mb-2">Venue / Location Address</label>
                    <input type="text" name="Venue" placeholder="Where will the event take place?" required className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none bg-white" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-zk-dark mb-2">Additional Details</label>
                    <textarea name="Details" placeholder="Any specific designs or requirements?" rows={4} className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none bg-white"></textarea>
                  </div>

                  <Button type="submit" variant="luxury" size="lg" disabled={isSubmitting} className="w-full rounded-full h-14 mt-4 text-lg">
                    {isSubmitting ? "Processing..." : "Confirm Booking Request"}
                  </Button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
} 

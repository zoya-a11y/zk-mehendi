"use client"

import { useState } from "react"
import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"

// Removed metadata export as it is unsupported in client components

export default function ContactPage() {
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
      }, 3000);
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
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-zk-primary mb-6">
              Let's Connect
            </h1>
            <p className="text-zk-text text-lg max-w-2xl mx-auto">
              Ready to book your bridal mehendi or have a question? We are here to help you craft the perfect henna experience.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-zk-primary/10">
            
            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-3xl font-bold text-zk-primary mb-8">Get In Touch</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-zk-section flex items-center justify-center text-zk-secondary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zk-dark mb-1">Phone / WhatsApp</h4>
                    <a href="tel:+918710867609" className="text-zk-text hover:text-zk-primary text-lg">+91 8710867609</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-zk-section flex items-center justify-center text-zk-secondary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zk-dark mb-1">Email</h4>
                    <a href="mailto:zkmehendiart12@gmail.com" className="text-zk-text hover:text-zk-primary text-lg">zkmehendiart12@gmail.com</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-zk-section flex items-center justify-center text-zk-secondary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zk-dark mb-1">Studio Address</h4>
                    <p className="text-zk-text text-lg">8th cross 1st main, New Gurappan Palya, Bangalore 560029</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-zk-section flex items-center justify-center text-zk-secondary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zk-dark mb-1">Business Hours</h4>
                    <p className="text-zk-text text-lg">Monday - Sunday: 9:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                <a href="https://wa.me/918710867609" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg" className="rounded-full border-zk-primary text-zk-primary hover:bg-zk-primary hover:text-white transition-colors">
                    <MessageCircle size={20} className="mr-2" /> WhatsApp Us
                  </Button>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-zk-section p-8 rounded-3xl">
              <h3 className="font-heading text-2xl font-bold text-zk-primary mb-6">Send an Inquiry</h3>
              {isSubmitted ? (
                <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-zk-primary/10">
                  <div className="w-16 h-16 bg-zk-section rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle size={32} className="text-zk-secondary" />
                  </div>
                  <h4 className="font-heading text-2xl font-bold text-zk-primary mb-2">Message Sent!</h4>
                  <p className="text-zk-text">Thank you for reaching out. We will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="hidden" name="_subject" value="New Inquiry from ZK Mehendi Website!" />
                  <input type="hidden" name="_captcha" value="false" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" name="First Name" required placeholder="First Name" className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none" />
                    <input type="text" name="Last Name" required placeholder="Last Name" className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none" />
                  </div>
                  <input type="email" name="email" required placeholder="Email Address" className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none" />
                  <input 
                    type="tel" 
                    name="Phone Number" 
                    required 
                    placeholder="Phone Number (10 digits)" 
                    pattern="[0-9]{10}"
                    maxLength={10}
                    minLength={10}
                    title="Please enter a valid 10-digit phone number"
                    className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none" 
                  />
                  <select name="Occasion" className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none text-zk-text">
                    <option value="">Select Occasion</option>
                    <option value="Bridal Mehendi">Bridal Mehendi</option>
                    <option value="Baby Shower">Baby Shower</option>
                    <option value="Engagement">Engagement</option>
                    <option value="Other Event">Other Event</option>
                  </select>
                  <textarea name="Message" required placeholder="Your Message..." rows={4} className="w-full p-4 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none"></textarea>
                  <Button type="submit" variant="luxury" size="lg" disabled={isSubmitting} className="w-full rounded-full h-14">
                    {isSubmitting ? "Sending..." : "Send Message"}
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

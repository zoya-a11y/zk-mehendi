import { Calendar, Clock, MapPin, IndianRupee, ArrowRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { auth } from "@/lib/auth"

export default async function CustomerDashboardHome() {
  const session = await auth();
  const firstName = session?.user?.name?.split(" ")[0] || "Customer";

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Welcome Banner */}
      <div className="bg-zk-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] mix-blend-overlay"></div>
        <div className="relative z-10">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-zk-secondary mb-2">
            Welcome back, {firstName}!
          </h2>
          <p className="text-white/80 max-w-md mb-8">
            Your upcoming bridal mehendi appointment is just 14 days away. We can't wait to craft your masterpiece.
          </p>
          <Button variant="luxury" className="rounded-full px-8 shadow-lg">View Booking Details</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Next Appointment Card */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-zk-primary/10 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-heading text-2xl font-bold text-zk-primary">Next Appointment</h3>
            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase tracking-wider">Confirmed</span>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 flex-1">
            <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1595180419077-d6023cbaf22e?q=80&w=400&auto=format&fit=crop" alt="Bridal Service" className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1 flex flex-col justify-center space-y-4">
              <h4 className="text-xl font-bold text-zk-dark">Royal Bridal Package</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm text-zk-text">
                  <Calendar size={16} className="text-zk-secondary" /> 
                  <span className="font-semibold text-zk-dark">Oct 24, 2026</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zk-text">
                  <Clock size={16} className="text-zk-secondary" /> 
                  <span className="font-semibold text-zk-dark">10:00 AM</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-zk-text col-span-2">
                  <MapPin size={16} className="text-zk-secondary shrink-0 mt-0.5" /> 
                  <span className="font-semibold text-zk-dark">ITC Gardenia, Bangalore (Bridal Suite)</span>
                </div>
              </div>
              
              <div className="pt-4 mt-2 border-t border-zk-primary/10 flex justify-between items-center">
                <div className="flex items-center gap-2 text-sm font-bold text-zk-dark">
                  <IndianRupee size={16} className="text-zk-primary" />
                  8,500 <span className="text-zk-text font-normal text-xs">(30% Advance Paid)</span>
                </div>
                <Link href="/dashboard/bookings" className="text-zk-primary font-bold text-sm hover:text-zk-secondary transition-colors flex items-center">
                  Manage <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Wishlist Snapshot */}
        <div className="bg-white rounded-3xl p-8 border border-zk-primary/10 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-heading text-2xl font-bold text-zk-primary">Wishlist</h3>
            <Link href="/dashboard/wishlist" className="text-zk-text hover:text-zk-primary transition-colors">
              <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="aspect-[4/5] rounded-xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1610425330368-809ba249f782?q=80&w=300" className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 text-zk-secondary drop-shadow-md"><Heart size={16} fill="currentColor" /></div>
            </div>
            <div className="aspect-[4/5] rounded-xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1512411993240-fba4849615eb?q=80&w=300" className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 text-zk-secondary drop-shadow-md"><Heart size={16} fill="currentColor" /></div>
            </div>
          </div>
          
          <Button variant="outline" className="w-full rounded-xl border-zk-primary text-zk-primary mt-auto">
            View All 12 Saved
          </Button>
        </div>

      </div>
    </div>
  )
}

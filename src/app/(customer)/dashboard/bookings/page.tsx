"use client"

import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Download, ChevronRight } from "lucide-react"

const mockBookings = [
  { id: "BKG-8492", service: "Royal Bridal Package", date: "Oct 24, 2026", time: "10:00 AM", status: "Confirmed", payment: "Advance Paid", amount: "₹8,500" },
  { id: "BKG-7104", service: "Engagement Mehendi", date: "Mar 12, 2026", time: "02:00 PM", status: "Completed", payment: "Paid in Full", amount: "₹3,500" },
  { id: "BKG-4299", service: "Arabic Guest Henna", date: "Jan 10, 2026", time: "11:00 AM", status: "Completed", payment: "Paid in Full", amount: "₹1,500" },
]

export default function CustomerBookingsPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="font-heading text-3xl font-bold text-zk-primary mb-1">My Bookings</h2>
          <p className="text-zk-text text-sm">Manage your upcoming and past henna appointments.</p>
        </div>
        <Button variant="luxury" className="rounded-full shadow-md">Book New Service</Button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-zk-primary/10 overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-6 gap-4 p-6 bg-zk-section border-b border-zk-primary/10 text-xs font-bold text-zk-primary uppercase tracking-wider">
          <div className="col-span-2">Service Details</div>
          <div>Date & Time</div>
          <div>Status</div>
          <div>Payment</div>
          <div className="text-right">Actions</div>
        </div>

        {/* List */}
        <div className="divide-y divide-zk-primary/5">
          {mockBookings.map((booking) => (
            <div key={booking.id} className="grid grid-cols-6 gap-4 p-6 items-center hover:bg-zk-section/50 transition-colors">
              <div className="col-span-2 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-zk-primary/10 flex items-center justify-center text-zk-primary font-bold text-xs shrink-0">
                  ZK
                </div>
                <div>
                  <h4 className="font-bold text-zk-dark">{booking.service}</h4>
                  <p className="text-xs text-zk-text">{booking.id}</p>
                </div>
              </div>
              
              <div>
                <p className="font-semibold text-sm text-zk-dark">{booking.date}</p>
                <p className="text-xs text-zk-text">{booking.time}</p>
              </div>

              <div>
                <span className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider ${
                  booking.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                }`}>
                  {booking.status}
                </span>
              </div>

              <div>
                <p className="font-bold text-sm text-zk-dark">{booking.amount}</p>
                <p className="text-xs text-zk-text">{booking.payment}</p>
              </div>

              <div className="text-right flex items-center justify-end gap-2">
                {booking.status === "Completed" && (
                  <button 
                    onClick={() => alert("Invoice downloads are coming soon!")}
                    className="p-2 text-zk-text hover:text-zk-primary transition-colors tooltip-trigger relative group"
                  >
                    <Download size={18} />
                  </button>
                )}
                <Button 
                  onClick={() => alert("Full booking details page is coming soon!")}
                  variant="outline" size="sm" className="rounded-lg border-zk-primary/20 text-zk-dark hover:bg-zk-primary hover:text-white transition-colors h-9"
                >
                  Details <ChevronRight size={14} className="ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

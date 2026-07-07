import { Button } from "@/components/ui/button"
import { Search, Filter, MoreVertical, CheckCircle, XCircle, CalendarClock } from "lucide-react"

const adminBookings = [
  { id: "BKG-8492", client: "Aisha Khan", phone: "+91 9876543210", service: "Royal Bridal", date: "Oct 24, 2026", status: "Pending", amount: "₹8,500" },
  { id: "BKG-7104", client: "Priya S.", phone: "+91 9988776655", service: "Engagement", date: "Mar 12, 2026", status: "Confirmed", amount: "₹3,500" },
  { id: "BKG-4299", client: "Neha R.", phone: "+91 9123456789", service: "Arabic", date: "Jan 10, 2026", status: "Completed", amount: "₹1,500" },
  { id: "BKG-1123", client: "Farah M.", phone: "+91 9988112233", service: "Baby Shower", date: "Dec 05, 2025", status: "Cancelled", amount: "₹2,500" },
]

export default function AdminBookingsManagement() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="font-heading text-3xl font-bold text-zk-primary mb-1">Bookings Management</h2>
          <p className="text-zk-text text-sm">Approve, assign, and track client appointments.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-full bg-white border-zk-primary/10">Export CSV</Button>
          <Button variant="luxury" className="rounded-full">Add Manual Booking</Button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-zk-primary/5 overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-zk-primary/5 flex justify-between items-center bg-zk-section/50">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zk-text/50" size={16} />
            <input 
              type="text" 
              placeholder="Search by ID or Client..." 
              className="pl-10 pr-4 py-2 w-64 rounded-xl border border-zk-primary/10 text-sm outline-none focus:border-zk-secondary"
            />
          </div>
          <Button variant="outline" size="sm" className="rounded-xl border-zk-primary/10 text-zk-text">
            <Filter size={14} className="mr-2" /> Filter
          </Button>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-7 gap-4 p-4 border-b border-zk-primary/5 text-xs font-bold text-zk-primary uppercase tracking-wider bg-zk-background/50">
          <div className="col-span-2">Client Details</div>
          <div>Service</div>
          <div>Date</div>
          <div>Status</div>
          <div>Amount</div>
          <div className="text-right">Actions</div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-zk-primary/5">
          {adminBookings.map((booking) => (
            <div key={booking.id} className="grid grid-cols-7 gap-4 p-4 items-center hover:bg-zk-section/30 transition-colors">
              <div className="col-span-2">
                <p className="font-bold text-zk-dark text-sm">{booking.client}</p>
                <div className="flex items-center gap-2 text-xs text-zk-text mt-0.5">
                  <span>{booking.id}</span> • <span>{booking.phone}</span>
                </div>
              </div>
              
              <div className="text-sm font-medium text-zk-dark">{booking.service}</div>
              
              <div className="text-sm text-zk-text">{booking.date}</div>

              <div>
                <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider ${
                  booking.status === "Confirmed" ? "bg-green-100 text-green-700" : 
                  booking.status === "Pending" ? "bg-yellow-100 text-yellow-700" :
                  booking.status === "Cancelled" ? "bg-red-100 text-red-700" :
                  "bg-gray-100 text-gray-700"
                }`}>
                  {booking.status}
                </span>
              </div>

              <div className="text-sm font-bold text-zk-dark">{booking.amount}</div>

              <div className="text-right flex items-center justify-end gap-1">
                {booking.status === "Pending" && (
                  <>
                    <button className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition-colors"><CheckCircle size={18}/></button>
                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors"><XCircle size={18}/></button>
                  </>
                )}
                <button className="p-1.5 text-zk-text hover:bg-zk-section rounded-md transition-colors"><CalendarClock size={18}/></button>
                <button className="p-1.5 text-zk-text hover:bg-zk-section rounded-md transition-colors"><MoreVertical size={18}/></button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-zk-primary/5 flex justify-between items-center text-sm text-zk-text bg-zk-background/50">
          <span>Showing 1 to 4 of 4 entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 rounded-md border border-zk-primary/10 hover:bg-zk-section">Prev</button>
            <button className="px-3 py-1 rounded-md bg-zk-primary text-white">1</button>
            <button className="px-3 py-1 rounded-md border border-zk-primary/10 hover:bg-zk-section">Next</button>
          </div>
        </div>

      </div>
    </div>
  )
}

import { IndianRupee, Users, Calendar, TrendingUp } from "lucide-react"

const kpis = [
  { label: "Total Revenue (Monthly)", value: "₹2,45,000", icon: IndianRupee, trend: "+14.5%" },
  { label: "New Bookings", value: "34", icon: Calendar, trend: "+5.2%" },
  { label: "Active Clients", value: "128", icon: Users, trend: "+1.2%" },
  { label: "Conversion Rate", value: "18.4%", icon: TrendingUp, trend: "+4.1%" },
]

export default function AdminDashboardHome() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      <div className="mb-6">
        <h2 className="font-heading text-3xl font-bold text-zk-primary mb-1">Business Overview</h2>
        <p className="text-zk-text text-sm">Monitor your luxury mehendi business performance.</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon
          return (
            <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-zk-primary/5 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-full bg-zk-section flex items-center justify-center text-zk-primary">
                  <Icon size={20} />
                </div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">{kpi.trend}</span>
              </div>
              <h4 className="text-zk-text text-sm font-medium mb-1">{kpi.label}</h4>
              <h3 className="text-3xl font-bold text-zk-dark">{kpi.value}</h3>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Chart Area placeholder */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-zk-primary/5 shadow-sm min-h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-zk-dark text-lg">Revenue Over Time</h3>
            <select className="text-xs p-2 rounded-lg bg-zk-section border-none outline-none">
              <option>Last 30 Days</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-zk-primary/10 rounded-xl bg-zk-background">
            <p className="text-zk-text text-sm font-medium">Chart visualization rendering here (Recharts/Chart.js)</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-3xl p-8 border border-zk-primary/5 shadow-sm">
          <h3 className="font-bold text-zk-dark text-lg mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[
              { time: "10 mins ago", text: "New booking request #BKG-8492" },
              { time: "2 hours ago", text: "Payment of ₹3,500 received from Sarah K." },
              { time: "5 hours ago", text: "New 5-star review published" },
              { time: "1 day ago", text: "Inquiry for Destination Wedding" },
            ].map((activity, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-zk-secondary shrink-0" />
                <div>
                  <p className="text-sm text-zk-dark font-medium">{activity.text}</p>
                  <p className="text-xs text-zk-text">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

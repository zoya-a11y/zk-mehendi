import { Button } from "@/components/ui/button"

export default function CustomerProfilePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="font-heading text-3xl font-bold text-zk-primary mb-1">My Profile</h2>
        <p className="text-zk-text text-sm">Manage your personal information and preferences.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-zk-primary/10 overflow-hidden">
        
        {/* Cover & Avatar */}
        <div className="h-40 bg-zk-section relative">
          <div className="absolute -bottom-12 left-8 w-24 h-24 rounded-full border-4 border-white bg-zk-primary text-white flex items-center justify-center text-3xl font-bold shadow-lg">
            AK
          </div>
        </div>

        <div className="pt-16 p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-2xl font-bold text-zk-dark">Aisha Khan</h3>
              <p className="text-zk-text text-sm">aisha.khan@example.com</p>
            </div>
            <Button variant="outline" className="rounded-full border-zk-primary text-zk-primary">Edit Profile</Button>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-zk-dark mb-2">First Name</label>
                <input type="text" defaultValue="Aisha" className="w-full p-3 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zk-dark mb-2">Last Name</label>
                <input type="text" defaultValue="Khan" className="w-full p-3 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zk-dark mb-2">Phone Number</label>
                <input type="tel" defaultValue="+91 9876543210" className="w-full p-3 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zk-dark mb-2">Wedding Date (Optional)</label>
                <input type="date" defaultValue="2026-10-24" className="w-full p-3 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-zk-dark mb-2">Saved Address (Home Service)</label>
                <textarea rows={3} defaultValue="Apt 4B, Prestige Oasis, Bellandur, Bangalore" className="w-full p-3 rounded-xl border border-zk-primary/10 focus:ring-2 focus:ring-zk-secondary outline-none"></textarea>
              </div>
            </div>
            <div className="flex justify-end border-t border-zk-primary/10 pt-6">
              <Button variant="luxury" className="rounded-full px-8">Save Changes</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

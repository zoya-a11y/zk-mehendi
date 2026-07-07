"use client"

import { Heart, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const wishlist = [
  { id: "W1", image: "https://images.unsplash.com/photo-1610425330368-809ba249f782?q=80&w=400", title: "Royal Elephant Motif", category: "Bridal" },
  { id: "W2", image: "https://images.unsplash.com/photo-1512411993240-fba4849615eb?q=80&w=400", title: "Minimalist Backhand", category: "Arabic" },
  { id: "W3", image: "https://images.unsplash.com/photo-1595180419077-d6023cbaf22e?q=80&w=400", title: "Full Arm Portrait", category: "Bridal" },
  { id: "W4", image: "https://plus.unsplash.com/premium_photo-1682092147136-1e0e8e6ab203?q=80&w=400", title: "Geometric Fusion", category: "Indo-Western" },
]

export default function CustomerWishlistPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="font-heading text-3xl font-bold text-zk-primary mb-1">My Wishlist</h2>
          <p className="text-zk-text text-sm">Designs you've saved for inspiration.</p>
        </div>
        <Button variant="outline" className="rounded-full border-zk-primary text-zk-primary">Share Collection</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((item) => (
          <div key={item.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-zk-primary/10 relative">
            <div className="aspect-[4/5] overflow-hidden relative">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-zk-primary hover:bg-zk-secondary transition-colors">
                  <Heart size={18} fill="currentColor" />
                </button>
                <button 
                  onClick={() => alert("Wishlist database saving is coming soon!")}
                  className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <span className="text-[10px] uppercase font-bold text-zk-secondary tracking-wider block mb-1">{item.category}</span>
              <h4 className="font-bold text-sm text-zk-dark truncate">{item.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

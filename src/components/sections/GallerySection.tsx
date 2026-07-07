"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Heart, Maximize2, ExternalLink } from "lucide-react"
import { Button } from "../ui/button"

const galleryItems = [
  { id: 1, image: "/gallery_media/WhatsApp Image 2026-07-05 at 7.03.32 PM.jpeg", category: "Bridal", height: "h-96", type: "image" },
  { id: 2, image: "/gallery_media/WhatsApp Video 2026-07-05 at 7.03.42 PM.mp4", category: "Arabic", height: "h-64", type: "video" },
  { id: 3, image: "/gallery_media/WhatsApp Image 2026-07-05 at 7.03.50 PM.jpeg", category: "Minimal", height: "h-80", type: "image" },
  { id: 4, image: "/gallery_media/WhatsApp Video 2026-07-05 at 7.04.30 PM.mp4", category: "Festival", height: "h-72", type: "video" },
  { id: 5, image: "/gallery_media/WhatsApp Image 2026-07-05 at 7.06.04 PM.jpeg", category: "Baby Shower", height: "h-96", type: "image" },
  { id: 6, image: "/gallery_media/WhatsApp Image 2026-07-05 at 7.06.06 PM.jpeg", category: "Party", height: "h-64", type: "image" },
]

const categories = ["All", "Bridal", "Arabic", "Minimal", "Baby Shower", "Festival"]

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All")
  
  const filteredItems = galleryItems.filter(
    item => activeCategory === "All" || item.category === activeCategory
  )

  return (
    <section id="gallery" className="py-24 bg-zk-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-zk-primary mb-4">
              Featured Gallery
            </h2>
            <p className="text-zk-text">
              Get inspired by our latest mehendi designs. Save your favorites for your upcoming appointment.
            </p>
          </div>
          <Button variant="outline" className="hidden md:inline-flex rounded-full">
            View Complete Gallery
          </Button>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat 
                  ? "bg-zk-primary text-white" 
                  : "bg-white text-zk-text hover:bg-zk-section border border-zk-primary/10"
              }`}
              aria-label={`Filter by ${cat}`}
              data-testid={`gallery-filter-${cat.toLowerCase().replace(' ', '-')}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid Simulation (Using Columns for Tailwind) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 1, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className={`relative group rounded-2xl overflow-hidden break-inside-avoid ${item.height}`}
              >
                {item.type === "video" ? (
                  <video 
                    src={item.image} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <Image 
                    src={item.image} 
                    alt={`${item.category} Mehendi Design`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <div className="flex justify-between items-start">
                    <span className="bg-white/90 text-zk-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                      {item.category}
                    </span>
                    <button aria-label="Save to wishlist" data-testid={`gallery-save-${item.id}`} className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md flex items-center justify-center text-white transition-colors">
                      <Heart size={20} aria-hidden="true" />
                    </button>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="luxury" size="sm" className="flex-1 rounded-full text-xs">
                      <ExternalLink size={14} className="mr-2" /> View Design
                    </Button>
                    <button className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md flex items-center justify-center text-white transition-colors">
                      <Maximize2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div className="mt-10 text-center md:hidden">
          <Button variant="outline" className="rounded-full w-full">
            View Complete Gallery
          </Button>
        </div>
      </div>
    </section>
  )
}

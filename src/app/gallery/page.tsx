"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { galleryCategories, GalleryItem } from "@/lib/data/galleryData"
import { Heart, Maximize2, Search, ExternalLink, Download } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import galleryDataRaw from "../../../data/gallery.json"

const galleryData = galleryDataRaw as unknown as GalleryItem[]

export default function AdvancedGalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [data, setData] = useState<GalleryItem[]>(galleryData)

  useEffect(() => {
    // No need to fetch, data is imported directly
  }, [])

  const filteredItems = data.filter(item => {
    const matchesCat = activeCategory === "All" || item.categories.includes(activeCategory)
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.style.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCat && matchesSearch
  })

  return (
    <main className="min-h-screen bg-zk-background">
      <Navigation />
      
      {/* Header */}
      <section className="pt-32 pb-10 bg-white border-b border-zk-primary/10">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-zk-primary mb-4">
            Design Inspiration Gallery
          </h1>
          <p className="text-zk-text max-w-2xl mx-auto mb-8">
            Explore our curated collection of luxury mehendi designs. Filter by style, occasion, or search for exactly what you need.
          </p>
          

        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 1, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="relative group rounded-2xl overflow-hidden break-inside-avoid bg-white border border-zk-primary/5 shadow-sm"
                >
                  <Link href={`/gallery/${item.id}`}>
                    {item.isVideo ? (
                      <video 
                        src={item.image} 
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <img 
                        src={item.image} 
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </Link>
                  
                  {/* Pinterest Style Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 pointer-events-none">
                    
                    <div className="flex justify-between items-start pointer-events-auto">
                      <div className="flex flex-col gap-1">
                        {item.categories.slice(0,2).map(c => (
                          <span key={c} className="bg-white/90 text-zk-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm w-fit">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-end pointer-events-auto">
                       <Link href={`/gallery/${item.id}`}>
                         <Button variant="luxury" size="sm" className="rounded-full text-xs shadow-lg">
                           <ExternalLink size={14} className="mr-2" /> Details
                         </Button>
                       </Link>
                    </div>
                  </div>
                  
                  {/* Label below image for masonry flow */}
                  <div className="p-4 bg-white">
                    <h3 className="font-bold text-zk-dark text-sm truncate">{item.title}</h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {filteredItems.length === 0 && (
              <div className="col-span-full py-20 text-center text-zk-text">
                <p className="text-xl font-heading mb-4">No designs found</p>
                <Button variant="outline" onClick={() => {setSearchQuery(""); setActiveCategory("All")}}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
          

        </div>
      </section>

      <Footer />
    </main>
  )
}

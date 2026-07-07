"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Search, Plus, Filter, Image as ImageIcon, Edit, Trash2, GripVertical, X, Upload } from "lucide-react"

export default function AdminGalleryCMS() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [currentItem, setCurrentItem] = useState<any>(null)
  
  // Form State
  const [file, setFile] = useState<File | null>(null)
  const [title, setTitle] = useState("")
  const [style, setStyle] = useState("Indian Traditional")

  useEffect(() => {
    fetchGallery()
  }, [])

  const fetchGallery = async () => {
    const res = await fetch('/api/admin/gallery')
    if (res.ok) {
      const data = await res.json()
      setItems(data)
    }
    setLoading(false)
  }

  // Drag and Drop State
  const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null)

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedItemIndex(index)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    if (draggedItemIndex === null || draggedItemIndex === index) return

    const newItems = [...items]
    const draggedItem = newItems[draggedItemIndex]
    
    // Remove the item from original position
    newItems.splice(draggedItemIndex, 1)
    // Insert at new position
    newItems.splice(index, 0, draggedItem)
    
    setDraggedItemIndex(index)
    setItems(newItems)
  }

  const handleDragEnd = async () => {
    setDraggedItemIndex(null)
    // Save new order to backend
    await fetch('/api/admin/gallery', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(items)
    })
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return alert("Please select a file")
    
    const formData = new FormData()
    formData.append('file', file)
    formData.append('title', title)
    formData.append('style', style)
    
    const res = await fetch('/api/admin/gallery', {
      method: 'POST',
      body: formData
    })
    
    if (res.ok) {
      setIsUploadModalOpen(false)
      setFile(null)
      setTitle("")
      fetchGallery()
    }
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/admin/gallery', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: currentItem.id, title, style })
    })
    
    if (res.ok) {
      setIsEditModalOpen(false)
      setCurrentItem(null)
      fetchGallery()
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this design?")) return
    const res = await fetch(`/api/admin/gallery?id=${id}`, { method: 'DELETE' })
    if (res.ok) {
      fetchGallery()
    }
  }

  const openEditModal = (item: any) => {
    setCurrentItem(item)
    setTitle(item.title)
    setStyle(item.style)
    setIsEditModalOpen(true)
  }

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="font-heading text-3xl font-bold text-zk-primary mb-1">Gallery Manager</h2>
          <p className="text-zk-text text-sm">Upload, edit, and drag-to-reorder your mehendi designs.</p>
        </div>
        <Button onClick={() => { setIsUploadModalOpen(true); setTitle(""); setStyle("Indian Traditional") }} variant="luxury" className="rounded-full shadow-md">
          <Plus size={16} className="mr-2" /> Upload New Design
        </Button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-zk-primary/5 p-6">
        {loading ? (
          <p className="text-center py-20 text-zk-text">Loading gallery...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item, index) => (
              <div 
                key={item.id} 
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`border border-zk-primary/10 rounded-2xl overflow-hidden group cursor-move bg-zk-background transition-transform ${draggedItemIndex === index ? 'opacity-50 scale-95' : ''}`}
              >
                <div className="aspect-[4/5] relative overflow-hidden bg-zk-section">
                  {item.isVideo ? (
                    <video src={item.image} className="w-full h-full object-cover" muted />
                  ) : (
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEditModal(item)} className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-zk-text hover:text-zk-primary">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-zk-text hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="absolute top-2 left-2 bg-black/40 backdrop-blur-sm rounded p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <GripVertical size={16} />
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-sm text-zk-dark truncate mb-1">{item.title}</h4>
                  <p className="text-xs text-zk-secondary font-bold uppercase">{item.style}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full relative">
            <button onClick={() => setIsUploadModalOpen(false)} className="absolute top-4 right-4 text-zk-text hover:text-zk-dark">
              <X size={20} />
            </button>
            <h3 className="font-heading text-2xl font-bold text-zk-primary mb-6">Upload Design</h3>
            <form onSubmit={handleUpload} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-zk-dark">Select Image/Video</label>
                <input type="file" accept="image/*,video/mp4" onChange={(e) => setFile(e.target.files?.[0] || null)} required className="w-full text-sm border p-2 rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-zk-dark">Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-zk-primary/20 outline-none focus:border-zk-secondary" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-zk-dark">Style (e.g., Arabic, Indian Traditional)</label>
                <input type="text" value={style} onChange={(e) => setStyle(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-zk-primary/20 outline-none focus:border-zk-secondary" />
              </div>
              <Button type="submit" variant="luxury" className="w-full rounded-xl mt-4">Upload Design</Button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full relative">
            <button onClick={() => setIsEditModalOpen(false)} className="absolute top-4 right-4 text-zk-text hover:text-zk-dark">
              <X size={20} />
            </button>
            <h3 className="font-heading text-2xl font-bold text-zk-primary mb-6">Edit Design</h3>
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-zk-dark">Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-zk-primary/20 outline-none focus:border-zk-secondary" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-zk-dark">Style</label>
                <input type="text" value={style} onChange={(e) => setStyle(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-zk-primary/20 outline-none focus:border-zk-secondary" />
              </div>
              <Button type="submit" variant="luxury" className="w-full rounded-xl mt-4">Save Changes</Button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

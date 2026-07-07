"use client"
import { Heart, Share2, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"

export function GalleryImageActions() {
  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Share link copied to clipboard!");
  };

  return (
    <div className="absolute top-6 right-6 flex flex-col gap-3 z-10">
      <button onClick={handleShare} className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-zk-text hover:text-zk-primary transition-colors">
        <Share2 size={22} />
      </button>
    </div>
  )
}


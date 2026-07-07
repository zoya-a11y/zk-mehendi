import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import fs from 'fs'
import path from 'path'
import { GalleryItem } from "@/lib/data/galleryData"

function getGalleryData(): GalleryItem[] {
  try {
    const dataPath = path.join(process.cwd(), 'data', 'gallery.json')
    return JSON.parse(fs.readFileSync(dataPath, 'utf8'))
  } catch (e) {
    return []
  }
}
import { Button } from "@/components/ui/button"
import { Heart, Share2, Download, Info, Clock, CheckCircle2, Bookmark } from "lucide-react"
import { GalleryImageActions } from "@/components/GalleryActions"
import Link from "next/link"

type Props = {
  params: { id: string }
}

export async function generateStaticParams() {
  const data = getGalleryData()
  return data.map((item) => ({
    id: item.id,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = getGalleryData()
  const item = data.find(i => i.id === params.id)
  if (!item) return { title: "Design Not Found" }
  return {
    title: `${item.title} | ZK Mehendi Design Gallery`,
    description: item.description,
  }
}

export default async function DesignDetailsPage({ params }: Props) {
  const data = getGalleryData()
  const item = data.find(i => i.id === params.id)

  if (!item) {
    return <div className="min-h-screen flex items-center justify-center">Design Not Found</div>
  }

  return (
    <main className="min-h-screen bg-zk-background">
      <Navigation />
      
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[40px] shadow-sm border border-zk-primary/5 p-6 md:p-10 flex flex-col lg:flex-row gap-12">
            
            {/* Left: Huge Image */}
            <div className="lg:w-1/2">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-xl group">
                {item.isVideo ? (
                  <video 
                    src={item.image} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                )}
                <GalleryImageActions />
              </div>
            </div>

            {/* Right: Details & Meta */}
            <div className="lg:w-1/2 flex flex-col">
              <div className="flex gap-2 flex-wrap mb-4">
                {item.categories.map(c => (
                  <span key={c} className="bg-zk-section text-zk-primary text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    {c}
                  </span>
                ))}
              </div>
              
              <h1 className="font-heading text-4xl lg:text-5xl font-bold text-zk-primary mb-4">
                {item.title}
              </h1>
              
              <p className="text-zk-text text-lg leading-relaxed mb-8">
                {item.description}
              </p>
              
              {/* Meta Grid */}
              <div className="grid grid-cols-2 gap-6 mb-10 bg-zk-section p-6 rounded-2xl">
                <div>
                  <p className="text-xs text-zk-text uppercase tracking-wider font-semibold mb-1">Style</p>
                  <p className="font-bold text-zk-dark">{item.style}</p>
                </div>
                <div>
                  <p className="text-xs text-zk-text uppercase tracking-wider font-semibold mb-1">Occasion</p>
                  <p className="font-bold text-zk-dark">{item.occasion}</p>
                </div>
                <div>
                  <p className="text-xs text-zk-text uppercase tracking-wider font-semibold mb-1">Difficulty</p>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-zk-secondary"></span>
                    <p className="font-bold text-zk-dark">{item.difficulty}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-zk-text uppercase tracking-wider font-semibold mb-1">Expected Stain</p>
                  <p className="font-bold text-zk-dark">{item.colorResult}</p>
                </div>
              </div>

              {/* Artist Notes */}
              <div className="bg-[#FFFDF8] border border-zk-secondary/30 p-6 rounded-2xl mb-10">
                <div className="flex items-center gap-2 mb-2 text-zk-secondary">
                  <Info size={18} />
                  <h4 className="font-bold font-heading text-lg text-zk-primary">Artist Notes</h4>
                </div>
                <p className="text-zk-text text-sm italic">{item.artistNotes}</p>
              </div>

              {/* CTAs */}
              <div className="mt-auto flex flex-col sm:flex-row gap-4">
                <Link href={`/book?design=${item.id}`} className="flex-1">
                  <Button variant="luxury" size="lg" className="w-full rounded-full h-14 text-base">
                    Book This Design
                  </Button>
                </Link>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

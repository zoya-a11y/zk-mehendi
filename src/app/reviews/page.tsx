import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Star, CheckCircle, Video, Image as ImageIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "Client Reviews & Testimonials | ZK Mehendi Art",
  description: "Read verified reviews from our happy brides and clients across Bangalore.",
}

const reviews = [
  { name: "Anjali M.", type: "Bridal", rating: 5, text: "Absolutely phenomenal work! Zoya was patient and her precision is incredible.", verified: true, hasPhoto: true },
  { name: "Sarah K.", type: "Arabic", rating: 5, text: "Loved my Eid mehendi. The stain was so dark and it lasted for two weeks.", verified: true, hasPhoto: false },
  { name: "Priya S.", type: "Baby Shower", rating: 5, text: "The organic henna smelled amazing and was perfectly safe. Highly recommend!", verified: true, hasPhoto: true },
  { name: "Deepa R.", type: "Engagement", rating: 4, text: "Beautiful design and great home service. Very professional.", verified: true, hasPhoto: false },
]

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-zk-background">
      <Navigation />
      
      <section className="pt-40 pb-20 bg-zk-primary relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] mix-blend-overlay"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-zk-secondary mb-6">
            Client Love
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="flex text-zk-secondary">
              {[...Array(5)].map((_, i) => <Star key={i} size={28} fill="currentColor" />)}
            </div>
            <span className="text-white font-bold text-2xl">4.9 / 5.0</span>
          </div>
          <p className="text-white/80 max-w-xl mx-auto">Based on 250+ verified reviews from brides and families across Bangalore.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            {["All Reviews", "Bridal", "Arabic", "Baby Shower", "With Photos", "Video Testimonials"].map(filter => (
              <Button key={filter} variant="outline" className="rounded-full bg-white border-zk-primary/20 text-zk-text">
                {filter}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {reviews.map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-zk-primary/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(review.rating)].map((_, idx) => <Star key={idx} size={16} fill="currentColor" />)}
                  </div>
                  {review.verified && <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full"><CheckCircle size={12}/> Verified</span>}
                </div>
                <p className="text-zk-text text-sm italic mb-6 leading-relaxed">"{review.text}"</p>
                
                {review.hasPhoto && (
                  <div className="flex gap-2 mb-6">
                    <div className="w-16 h-16 rounded-xl bg-zk-section flex items-center justify-center text-zk-text/50">
                      <ImageIcon size={20} />
                    </div>
                  </div>
                )}
                
                <div className="mt-auto border-t border-zk-primary/5 pt-4">
                  <h4 className="font-bold text-zk-dark">{review.name}</h4>
                  <span className="text-xs text-zk-text uppercase">{review.type} Mehendi</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

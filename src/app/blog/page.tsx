"use client"

import { useState } from "react"
import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { blogData, blogCategories } from "@/lib/data/blogData"
import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"

// Metadata must be moved out if it's a client component, but wait, Next.js doesn't allow `export const metadata` in a "use client" component.
// I will remove it from here and let the layout handle it, or we can just remove it since it's a client component now.


import { Suspense } from "react"
import { useSearchParams } from "next/navigation"

function BlogContent() {
  const searchParams = useSearchParams()
  const activeCategory = searchParams.get("category") || "All"

  const filteredPosts = activeCategory === "All" 
    ? blogData 
    : blogData.filter(post => post.category === activeCategory)

  return (
    <main className="min-h-screen bg-zk-background">
      <Navigation />
      
      <section className="pt-40 pb-20 bg-white border-b border-zk-primary/10">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-zk-primary mb-6">
            The ZK Mehendi Journal
          </h1>
          <p className="text-zk-text text-lg mb-10 leading-relaxed">
            Insights, trends, and inspiration from the world of luxury henna. Discover how to <Link href="/services/bridal-mehendi" className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">perfect your bridal look</Link> and naturally <Link href="/blog?category=Henna%20Care" className="text-zk-primary hover:text-zk-secondary transition-colors underline decoration-zk-primary/20 hover:decoration-zk-secondary underline-offset-4">care for your stain</Link>.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {blogCategories.map(cat => (
              <Link 
                href={cat === "All" ? "/blog" : `/blog?category=${encodeURIComponent(cat)}`}
                key={cat} 
                className={`px-5 py-2 rounded-full text-sm font-semibold border transition-colors ${
                  activeCategory === cat 
                    ? 'bg-zk-primary text-white border-zk-primary' 
                    : 'border-zk-primary/20 text-zk-text hover:bg-zk-primary hover:text-white'
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredPosts.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.slug} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-zk-primary/10 flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-zk-primary font-bold text-xs shadow-md">
                    {post.category}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-xs text-zk-text font-medium mb-4">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {post.readingTime}</span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-zk-dark mb-3 group-hover:text-zk-secondary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-zk-text text-sm line-clamp-3 mb-6 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-zk-primary font-semibold text-sm mt-auto group-hover:text-zk-secondary transition-colors">
                    Read Article <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default function BlogIndexPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zk-background pt-40 text-center font-heading text-2xl text-zk-primary">Loading Journal...</div>}>
      <BlogContent />
    </Suspense>
  )
}

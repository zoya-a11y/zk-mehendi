import { Metadata } from "next"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { generateArticleSchema } from "@/lib/seo"
import { blogData, allBlogSlugs } from "@/lib/data/blogData"
import { Calendar, Clock, User, Facebook, Twitter, Linkedin } from "lucide-react"
import Link from "next/link"

type Props = {
  params: { slug: string }
}

export function generateStaticParams() {
  return allBlogSlugs.map((slug) => ({
    slug: slug,
  }))
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogData.find(p => p.slug === params.slug)
  if (!post) return { title: "Not Found" }
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: {
      canonical: `https://zkmehendiart.vercel.app/blog/${post.slug}`
    }
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = blogData.find(p => p.slug === params.slug)

  if (!post) return <div>Post not found</div>;

  const articleSchema = generateArticleSchema(
    post.title,
    post.excerpt,
    `https://zkmehendiart.vercel.app/blog/${post.slug}`,
    post.image,
    "2026-07-03", // in a real app, use post.date ISO format
    post.author
  );

  return (
    <main className="min-h-screen bg-zk-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Navigation />

      <article className="pt-40 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          
          <div className="text-center mb-10">
            <span className="text-zk-secondary font-bold tracking-widest uppercase text-sm mb-4 block">{post.category}</span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-zk-primary mb-8 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap justify-center items-center gap-6 text-zk-text text-sm font-medium border-y border-zk-primary/10 py-4">
              <div className="flex items-center gap-2"><User size={16} /> {post.author}</div>
              <div className="flex items-center gap-2"><Calendar size={16} /> {post.date}</div>
              <div className="flex items-center gap-2"><Clock size={16} /> {post.readingTime}</div>
            </div>
          </div>

          <div className="rounded-[3rem] overflow-hidden shadow-2xl mb-16 aspect-video">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Social Share Sidebar */}
            <div className="lg:w-16 flex lg:flex-col gap-4 items-center justify-start py-2 border-b lg:border-b-0 lg:border-r border-zk-primary/10 lg:pr-8 mb-8 lg:mb-0">
              <span className="text-xs text-zk-text font-bold uppercase tracking-wider lg:-rotate-90 lg:whitespace-nowrap lg:mb-10">Share</span>
              <button className="w-10 h-10 rounded-full border border-zk-primary/20 flex items-center justify-center text-zk-text hover:text-zk-primary hover:border-zk-primary transition-colors"><Facebook size={18}/></button>
              <button className="w-10 h-10 rounded-full border border-zk-primary/20 flex items-center justify-center text-zk-text hover:text-blue-400 hover:border-blue-400 transition-colors"><Twitter size={18}/></button>
              <button className="w-10 h-10 rounded-full border border-zk-primary/20 flex items-center justify-center text-zk-text hover:text-blue-700 hover:border-blue-700 transition-colors"><Linkedin size={18}/></button>
            </div>

            {/* Article Content */}
            <div className="flex-1 prose prose-lg prose-zk max-w-none">
              <p className="lead text-xl text-zk-text leading-relaxed mb-8">{post.excerpt}</p>
              
              <div dangerouslySetInnerHTML={{ __html: post.content }} className="blog-dynamic-content" />

              {/* Inline CTA */}
              <div className="bg-zk-primary text-white p-10 rounded-3xl my-12 text-center shadow-xl">
                <h3 className="font-heading text-3xl font-bold text-zk-secondary mb-4">Want this design for your wedding?</h3>
                <p className="text-white/80 mb-8 max-w-md mx-auto">Book our premium bridal package and let us craft a masterpiece for your special day.</p>
                <Link href="/book">
                  <Button variant="luxury" className="rounded-full px-8">Check Availability</Button>
                </Link>
              </div>

            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}

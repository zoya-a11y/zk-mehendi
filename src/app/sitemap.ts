import { MetadataRoute } from 'next'
// import { prisma } from "@/lib/prisma"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://zkmehendiart.vercel.app'

  /* 
  // Dynamic fetching in production
  const blogs = await prisma.blogPost.findMany({ select: { slug: true, updatedAt: true } })
  const services = await prisma.service.findMany({ select: { slug: true, updatedAt: true } })
  const locations = await prisma.areaPage.findMany({ select: { slug: true, updatedAt: true } })
  */

  // Mock data representing what would be returned from DB
  const blogs = [{ slug: 'top-bridal-mehendi-designs-2026', updatedAt: new Date() }]
  const services = [{ slug: 'bridal-mehendi', updatedAt: new Date() }]
  const locations = [{ slug: 'koramangala', updatedAt: new Date() }]

  const blogUrls = blogs.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const serviceUrls = services.map((srv) => ({
    url: `${baseUrl}/services/${srv.slug}`,
    lastModified: srv.updatedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const locationUrls = locations.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: loc.updatedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const staticRoutes = [
    '',
    '/gallery',
    '/pricing',
    '/faq',
    '/contact',
    '/reviews',
    '/locations/bangalore'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  return [...staticRoutes, ...blogUrls, ...serviceUrls, ...locationUrls]
}

import { MetadataRoute } from 'next'
import { client } from '@/lib/sanity' // וודא שהנתיב ל-client שלך נכון

// Without this the sitemap is frozen at the last deploy and misses new articles
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.sliceafterslice.co.il'

  // 1. רשימת העמודים הקבועים באתר
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/rescue`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/blog`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/calculator/neapolitan`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/calculator/newyork`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/calculator/roman`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/calculator/newhaven`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/calculator/detroit`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/calculator/sicilian`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/pizzerias`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: 'yearly', priority: 0.3 },
    // Written in code, not in Sanity, so the query below doesn't find it
    { url: `${baseUrl}/blog/local-flour-guide`, changeFrequency: 'monthly', priority: 0.7 },
  ]

  // 2. משיכה דינמית של כל הכתבות מה-Sanity
  // השאילתה מושכת את ה-slug ואת תאריך העדכון האחרון של כל פוסט
  const query = `*[_type == "article" && defined(slug.current)]{ "slug": slug.current, _updatedAt }`

  const posts = await client.fetch(query)

  const dynamicPages: MetadataRoute.Sitemap = posts.map((post: any) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post._updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...dynamicPages]
}
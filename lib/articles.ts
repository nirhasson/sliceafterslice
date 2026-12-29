import { client } from "@/lib/sanity"

export interface ArticleCard {
  slug: string
  title: string
  excerpt?: string
}

// This guide is written in code (app/blog/[slug]/page.tsx), not in Sanity
const LOCAL_GUIDE: ArticleCard = {
  slug: "local-flour-guide",
  title: "בחירת הקמח המתאים לפיצה שלכם",
  excerpt: "הבסיס של כל פיצה מעולה מתחיל בקמח.",
}

export async function getAllArticleCards(): Promise<ArticleCard[]> {
  const articles = await client.fetch(`
    *[_type == "article" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) {
      "slug": slug.current, title, excerpt
    }
  `)
  return [...articles, LOCAL_GUIDE]
}

// Specific articles, in the given order. Slugs that no longer exist are skipped.
export async function getArticleCards(slugs: string[]): Promise<ArticleCard[]> {
  const all = await getAllArticleCards()
  return slugs.flatMap((slug) => all.find((a) => a.slug === slug) ?? [])
}

// The next few articles after this one, wrapping around, so every article gets links
export async function getNextArticles(slug: string, count = 3): Promise<ArticleCard[]> {
  const all = await getAllArticleCards()
  const start = all.findIndex((a) => a.slug === slug) + 1
  return [...all.slice(start), ...all.slice(0, start)].filter((a) => a.slug !== slug).slice(0, count)
}

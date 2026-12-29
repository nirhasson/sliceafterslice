import Link from "next/link"
import type { ArticleCard } from "@/lib/articles"

export function RelatedArticles({ title, articles }: { title: string; articles: ArticleCard[] }) {
  if (articles.length === 0) return null

  return (
    <section className="mt-12 border-t-2 border-border pt-8">
      <h2 className="text-2xl font-black mb-4">{title}</h2>
      <ul className="border-2 border-border divide-y-2 divide-border">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/blog/${article.slug}`}
              className="block p-5 hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <span className="block font-bold text-lg leading-snug">{article.title}</span>
              {article.excerpt && (
                <span className="block text-sm opacity-80 mt-1 line-clamp-2">{article.excerpt}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

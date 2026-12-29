import type { Metadata } from "next"
import { Home } from "@/components/pizza/home"
import { JsonLd } from "@/components/json-ld"
import { getAllArticleCards } from "@/lib/articles"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const revalidate = 3600

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default async function HomePage() {
  const articles = await getAllArticleCards()

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL, inLanguage: "he" }} />
      <Home articles={articles.slice(0, 4)} />
    </>
  )
}

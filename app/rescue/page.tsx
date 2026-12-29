import { Rescue } from "@/components/pizza/rescue"
import { Newsletter } from "@/components/pizza/newsletter"
import { SiteHeader } from "@/components/pizza/site-header"
import { SiteFooter } from "@/components/pizza/site-footer"
import { RelatedArticles } from "@/components/pizza/related-articles"
import { getArticleCards } from "@/lib/articles"
import { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'תיקון טעויות בבצק, הצלת בצק | Slice After Slice',
  description: 'הבצק נדבק? לא תופח? המדריך המהיר לפתרון בעיות נפוצות בהכנת פיצה.',
  alternates: { canonical: '/rescue' },
}

export default async function RescuePage() {
  const articles = await getArticleCards(["pizza-hydration", "pizza-dusting-flour", "local-flour-guide"])

  return (
    <div className="min-h-screen bg-background flex flex-col" dir="rtl">
      <SiteHeader />
      <div className="max-w-4xl w-full mx-auto px-6 flex-1">
        <h1 className="text-4xl font-black mb-2 uppercase tracking-tighter">
          הצלת בצק
        </h1>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-mono mb-8">
          פתרון בעיות בזמן אמת
        </p>
        <Rescue />
        <RelatedArticles title="לקריאה נוספת" articles={articles} />
        <div className="mt-12">
          <Newsletter />
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}

"use client"

import { Navigation } from "@/components/pizza/navigation"
import { PizzaCard } from "@/components/pizza/pizza-card"
import { Newsletter } from "@/components/pizza/newsletter"
import { RelatedArticles } from "@/components/pizza/related-articles"
import type { ArticleCard } from "@/lib/articles"
import { useLanguage } from "@/lib/language-context"
import { PIZZA_STYLES, type PizzaStyle } from "@/lib/pizza-types"
import { SiteFooter } from "@/components/pizza/site-footer"
import { HamburgerMenu } from "@/components/pizza/hamburger-menu"

export function Home({ articles }: { articles: ArticleCard[] }) {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-background relative">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <header className="text-center mb-12 relative">
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-border" />
          <div className="absolute top-0 right-0">
            <HamburgerMenu />
          </div>

          <h1
            className="text-7xl md:text-8xl font-black text-primary mb-4 tracking-tighter leading-none"
            style={{
              fontFamily: 'Impact, "Arial Black", sans-serif',
              letterSpacing: "-0.03em",
              fontWeight: 900,
            }}
          >
            {t("siteName")
              .split(" ")
              .map((word, i) => (
                <span key={i}>
                  {word}
                  <br />
                </span>
              ))}
          </h1>

          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-mono mt-6">
            {t("tagline")}
          </p>
        </header>

        {/* הניווט החדש שמוביל לעמודים נפרדים */}
        <Navigation />

        <h2 className="text-2xl font-black text-center mt-8">מחשבון פיצה ובצק</h2>
        <p className="text-sm text-muted-foreground text-center mt-2 mb-2">
          מתכונים לכל סוגי הפיצות בהתאמה לפי כדורי הבצק שתרצו להכין. בחרו את סגנון הפיצה שתרצו וקבלו את המתכון המלא
        </p>

        <main className="mt-6">
          <div className="space-y-4">
            {(
              Object.entries(PIZZA_STYLES) as [
                PizzaStyle,
                typeof PIZZA_STYLES[PizzaStyle]
              ][]
            ).map(([style, config], index) => (
              <PizzaCard
                key={style}
                style={style}
                config={config}
                index={index}
              />
            ))}
          </div>
        </main>

        <RelatedArticles title="מהמגזין" articles={articles} />

        <div className="mt-12">
          <Newsletter />
        </div>

        <SiteFooter />
      </div>
    </div>
  )
}
import { JsonLd } from "@/components/json-ld"
import { Calculator } from "@/components/pizza/calculator"
import { Navigation } from "@/components/pizza/navigation"
import { RelatedArticles } from "@/components/pizza/related-articles"
import { SiteFooter } from "@/components/pizza/site-footer"
import { getArticleCards } from "@/lib/articles"
import { DEFAULT_BALLS, DEFAULT_BALL_WEIGHT, PIZZA_STYLES, calculateRecipe, type PizzaStyle } from "@/lib/pizza-types"
import { SITE_NAME, SITE_URL } from "@/lib/site"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from 'next'

export const revalidate = 3600

export function generateStaticParams() {
  return Object.keys(PIZZA_STYLES).map((style) => ({ style }))
}

const RELATED: Partial<Record<PizzaStyle, string[]>> = {
  newyork: ["new-york-pizza-style", "pizza-hydration", "tomato-sauce-flavor-guide"],
  newhaven: ["iconic-american-pizzerias-guide", "pizza-hydration", "pizza-dusting-flour"],
  detroit: ["cheese-guide", "iconic-american-pizzerias-guide", "pizza-hydration"],
  neapolitan: ["guide-to-caputo-pizza-flour", "pizza-hydration", "pizza-dusting-flour"],
}
const DEFAULT_RELATED = ["pizza-hydration", "local-flour-guide", "tomato-sauce-flavor-guide"]

export async function generateMetadata({ params }: { params: Promise<{ style: string }> }): Promise<Metadata> {
  const { style } = await params
  const config = PIZZA_STYLES[style as PizzaStyle]
  if (!config) return {}

  const description = `מחשבון בצק ל${config.name}: ${config.description}. ${config.hydration}% הידרציה, אפייה ב-${config.baking.temperature} למשך ${config.baking.bakingTime}.`

  return {
    // The style name already starts with "פיצה"
    title: `מחשבון ${config.name} — כמויות, אחוזי מים ומשקל בצק | Slice After Slice`,
    description,
    alternates: { canonical: `/calculator/${style}` },
    openGraph: {
      title: `מחשבון ${config.name} — חשב כמויות מדויקות`,
      description,
      siteName: SITE_NAME,
      locale: 'he_IL',
      images: [config.image],
    }
  }
}

// Describes the default recipe that is visible when the page loads
function recipeJsonLd(style: PizzaStyle) {
  const config = PIZZA_STYLES[style]
  const recipe = calculateRecipe(DEFAULT_BALL_WEIGHT, DEFAULT_BALLS, style)
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: `בצק ל${config.name}`,
    description: config.description,
    image: [`${SITE_URL}${config.image}`],
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    inLanguage: "he",
    recipeCategory: "בצק פיצה",
    recipeYield: `${DEFAULT_BALLS} כדורי בצק`,
    recipeIngredient: [
      `${recipe.flour} גרם קמח`,
      `${recipe.water} גרם מים`,
      `${recipe.salt} גרם מלח`,
      `${recipe.yeast} גרם שמרים`,
      ...(recipe.oil > 0 ? [`${recipe.oil} גרם שמן זית`] : []),
    ],
    recipeInstructions: [
      { "@type": "HowToStep", name: "לישה", text: `${config.kneading.technique}. משך: ${config.kneading.duration}.` },
      { "@type": "HowToStep", name: "תפיחה", text: `בטמפרטורת החדר: ${config.proofing.roomTemp}. תפיחה קרה: ${config.proofing.coldProof}.` },
      { "@type": "HowToStep", name: "אפייה", text: `${config.baking.temperature}, ${config.baking.bakingTime}, ${config.baking.ovenType}.` },
    ],
  }
}

export default async function CalculatorPage({ params }: { params: Promise<{ style: string }> }) {
  const { style } = await params;
  const styleKey = style as PizzaStyle;

  // בדיקה אם סוג הפיצה קיים במערכת
  if (!PIZZA_STYLES[styleKey]) {
    return notFound();
  }

  const articles = await getArticleCards(RELATED[styleKey] ?? DEFAULT_RELATED)
  const otherStyles = (Object.keys(PIZZA_STYLES) as PizzaStyle[]).filter((key) => key !== styleKey)

  return (
    <>
      <JsonLd data={recipeJsonLd(styleKey)} />
      <div className="max-w-4xl mx-auto px-6 pt-12 text-right" dir="rtl">
        <Navigation />
        <div className="mt-8">
          <Calculator selectedStyle={styleKey} />
        </div>

        <RelatedArticles title="לקריאה נוספת" articles={articles} />

        <section className="mt-12 border-t-2 border-border pt-8">
          <h2 className="text-2xl font-black mb-4">סגנונות נוספים</h2>
          <ul className="flex flex-wrap gap-3">
            {otherStyles.map((key) => (
              <li key={key}>
                <Link
                  href={`/calculator/${key}`}
                  className="block border-2 border-border px-4 py-3 text-sm font-bold hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                >
                  {PIZZA_STYLES[key].name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <SiteFooter />
    </>
  )
}

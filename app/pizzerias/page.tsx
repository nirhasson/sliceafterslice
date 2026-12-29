import { JsonLd } from "@/components/json-ld"
import { PizzeriasClient } from "@/components/pizza/pizzerias-client"
import { PIZZERIAS, type Pizzeria } from "@/lib/pizzeria-data"
import { client, pizzeriasQuery, urlFor } from "@/lib/sanity"
import { SITE_URL } from "@/lib/site"

export const revalidate = 3600

function sanityToPizzeria(p: any): Pizzeria {
  return {
    id: p._id,
    name: p.name,
    region: p.region,
    city: p.city,
    address: p.address ?? "",
    lat: p.lat,
    lng: p.lng,
    description: p.description ?? "",
    hours: p.hours ?? "",
    image: p.image ? urlFor(p.image).width(600).auto("format").url() : "/placeholder.jpg",
    specialties: p.specialties,
    tags: p.tags,
    instagram: p.instagram,
    mapsUrl: p.mapsUrl,
  }
}

export default async function PizzeriasPage() {
  const fromSanity: any[] = await client.fetch(pizzeriasQuery)
  const pizzerias = [...fromSanity.map(sanityToPizzeria), ...PIZZERIAS]

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "מדריך הפיצריות המומלצות של ישראל",
          url: `${SITE_URL}/pizzerias`,
          itemListElement: pizzerias.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Restaurant",
              name: p.name,
              description: p.description,
              servesCuisine: "Pizza",
              address: { "@type": "PostalAddress", streetAddress: p.address, addressLocality: p.city, addressCountry: "IL" },
              geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
            },
          })),
        }}
      />
      <PizzeriasClient pizzerias={pizzerias} />
    </>
  )
}

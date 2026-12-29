"use client"

import { useState } from "react"
import Link from "next/link"
import { urlFor } from "@/lib/sanity"
import Image from "next/image"
import { Search, ChevronLeft } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"


// לזה (הוספת שדה slug):
const blogPosts = [
  {
    id: "local-1",
    slug: { current: "local-flour-guide" }, // 👈 הוספת השורה הזו
    title: "בחירת הקמח המתאים לפיצה שלכם",
    excerpt: "הבסיס של כל פיצה מעולה מתחיל בקמח. הנה כל מה שאתם צריכים לדעת על בחירת הקמח המושלם לסגנון שלכם.",
    image: "/images/blog-flour-types.jpg",
    date: "29 ינואר, 2026",
    readTime: "8 דקות קריאה",
    author: "צוות הפיצה",
    tags: ["קמח", "מרכיבים", "טיפים"],
  },

]

export function Blog({ posts }: { posts: any[] }) {
  const [searchQuery, setSearchQuery] = useState("")

  // 💡 איחוד רשימות: סניטי קודם, אחר כך המקומיות
  const allPosts = [...posts, ...blogPosts]

  const filteredPosts = allPosts.filter((post) => {
    const query = searchQuery.toLowerCase()
    return (
      post.title?.toLowerCase().includes(query) ||
      post.excerpt?.toLowerCase().includes(query)
    )
  })

  // פונקציית עזר להצגת תמונה (סניטי או מקומי)
  const getImageUrl = (post: any) => {
    if (post.mainImage) return urlFor(post.mainImage).width(800).auto("format").url() // תמונה מסניטי
    return post.image || "/placeholder.svg" // תמונה מקומית
  }


  return (
    <div className="space-y-8">
      <div className="relative max-w-md">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="חיפוש כתבות..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pr-10"
        />
      </div>

      <div className="space-y-6">
        {filteredPosts.map((post) => (
          <Card key={post._id || post.id} className="border-2 hover:border-primary transition-colors overflow-hidden">
            <CardContent className="p-0 flex flex-col md:flex-row gap-6">
              <Link href={`/blog/${post.slug?.current || post._id || post.id}`} className="relative w-full md:w-64 h-48 block shrink-0">
                <Image src={getImageUrl(post)} alt={post.title} fill className="object-cover" />
              </Link>
              <div className="p-6 flex-1">
                <Link href={`/blog/${post.slug?.current || post._id || post.id}`}>
                  <h2 className="text-2xl font-bold hover:text-primary transition-colors">{post.title}</h2>
                </Link>
                <p className="text-muted-foreground line-clamp-2">{post.excerpt}</p>
                <Button variant="outline" className="mt-4" asChild>
                  <Link href={`/blog/${post.slug?.current || post._id || post.id}`}>
                    המשך קריאה <ChevronLeft className="h-4 w-4 mr-2" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
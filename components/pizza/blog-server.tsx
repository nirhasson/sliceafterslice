import { client, articlesQuery } from "@/lib/sanity"
import { Blog } from "./blog"

// Fetched on the server so the article links are part of the HTML Google reads
export default async function BlogServer() {
  const posts = await client.fetch(articlesQuery)
  return <Blog posts={posts} />
}

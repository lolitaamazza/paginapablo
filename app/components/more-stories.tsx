import { PostPreview } from "./post-preview"
import type { Post } from "@/lib/posts-data"

interface MoreStoriesProps {
  posts: Post[]
}

export function MoreStories({ posts }: MoreStoriesProps) {
  return (
    <section id="articulos" className="mb-16">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8 border-l-4 border-red-600 pl-4">
        Más Artículos
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <PostPreview key={post.slug} post={post} />
        ))}
      </div>
    </section>
  )
}

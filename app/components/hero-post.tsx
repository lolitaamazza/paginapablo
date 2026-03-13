import Link from "next/link"
import { CoverImage } from "./cover-image"
import { DateComponent } from "./date"
import { Avatar } from "./avatar"
import { Badge } from "@/components/ui/badge"
import type { Post } from "@/lib/posts-data"

const categoryLabels: Record<Post["category"], string> = {
  entrevista: "Entrevista",
  articulo: "Artículo",
  opinion: "Opinión",
  partido: "Partido"
}

interface HeroPostProps {
  post: Post
}

export function HeroPost({ post }: HeroPostProps) {
  const { title, coverImage, date, excerpt, author, slug, category } = post

  return (
    <section className="mb-12">
      <div className="mb-6">
        <CoverImage title={title} src={coverImage} slug={slug} priority />
      </div>
      <div className="md:grid md:grid-cols-2 md:gap-x-8">
        <div>
          <Badge 
            variant="secondary" 
            className="mb-3 bg-red-600 text-white hover:bg-red-700"
          >
            {categoryLabels[category]}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            <Link 
              href={`/posts/${slug}`} 
              className="hover:text-red-600 transition-colors"
            >
              {title}
            </Link>
          </h2>
          <div className="mb-4 text-muted-foreground">
            <DateComponent dateString={date} />
          </div>
        </div>
        <div>
          <p className="text-lg leading-relaxed mb-4 text-muted-foreground">
            {excerpt}
          </p>
          <Avatar name={author.name} picture={author.avatar} />
        </div>
      </div>
    </section>
  )
}

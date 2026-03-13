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

interface PostPreviewProps {
  post: Post
}

export function PostPreview({ post }: PostPreviewProps) {
  const { title, coverImage, date, excerpt, author, slug, category } = post

  return (
    <article className="group">
      <div className="mb-4">
        <CoverImage title={title} src={coverImage} slug={slug} />
      </div>
      <Badge 
        variant="outline" 
        className="mb-2 border-red-600 text-red-600"
      >
        {categoryLabels[category]}
      </Badge>
      <h3 className="text-xl font-bold leading-snug mb-2">
        <Link 
          href={`/posts/${slug}`} 
          className="hover:text-red-600 transition-colors"
        >
          {title}
        </Link>
      </h3>
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
        {excerpt}
      </p>
      <div className="flex items-center justify-between">
        <Avatar name={author.name} picture={author.avatar} size="sm" />
        <span className="text-xs text-muted-foreground">
          <DateComponent dateString={date} />
        </span>
      </div>
    </article>
  )
}

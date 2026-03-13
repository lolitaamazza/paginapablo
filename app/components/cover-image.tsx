import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface CoverImageProps {
  title: string
  src: string
  slug?: string
  priority?: boolean
}

export function CoverImage({ title, src, slug, priority }: CoverImageProps) {
  const image = (
    <Image
      alt={`Imagen de portada: ${title}`}
      src={src || "/placeholder.svg"}
      width={1200}
      height={630}
      priority={priority}
      className={cn(
        "w-full aspect-video object-cover rounded-lg shadow-sm",
        slug && "hover:shadow-lg transition-shadow duration-200"
      )}
    />
  )

  return (
    <div className="sm:mx-0">
      {slug ? (
        <Link href={`/posts/${slug}`} aria-label={title}>
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  )
}

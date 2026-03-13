import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { posts, getPostBySlug } from "@/lib/posts-data"
import { CoverImage } from "@/app/components/cover-image"
import { Avatar } from "@/app/components/avatar"
import { DateComponent } from "@/app/components/date"
import { MoreStories } from "@/app/components/more-stories"
import { Badge } from "@/components/ui/badge"

const categoryLabels = {
  entrevista: "Entrevista",
  articulo: "Artículo",
  opinion: "Opinión",
  partido: "Partido"
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  
  if (!post) {
    return { title: "Post no encontrado" }
  }

  return {
    title: `${post.title} | Pablo Molina - River Plate`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
    },
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  
  if (!post) {
    notFound()
  }

  const morePosts = posts.filter(p => p.slug !== slug).slice(0, 3)

  return (
    <main>
      <section className="container mx-auto px-5">
        <header className="flex items-center justify-between py-8 mb-8 border-b-4 border-red-600">
          <Link href="/" className="flex items-center gap-4 group">
            <Image
              src="/river-plate-escudo.jpg"
              alt="Escudo River Plate"
              width={50}
              height={50}
              className="rounded-full border-2 border-red-600"
            />
            <div>
              <span className="text-xl font-bold text-foreground group-hover:text-red-600 transition-colors">
                Pablo Molina
              </span>
              <p className="text-red-600 font-medium text-xs">
                River Plate
              </p>
            </div>
          </Link>
          <Link 
            href="/" 
            className="text-sm font-medium hover:text-red-600 transition-colors"
          >
            Volver al inicio
          </Link>
        </header>

        <article className="max-w-4xl mx-auto">
          <Badge 
            variant="secondary" 
            className="mb-4 bg-red-600 text-white hover:bg-red-700"
          >
            {categoryLabels[post.category]}
          </Badge>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex items-center gap-6 mb-8 text-muted-foreground">
            <Avatar name={post.author.name} picture={post.author.avatar} />
            <span className="text-sm">
              <DateComponent dateString={post.date} />
            </span>
          </div>

          <div className="mb-12">
            <CoverImage title={post.title} src={post.coverImage} priority />
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-foreground prose-a:text-red-600 hover:prose-a:text-red-700">
            <p className="text-xl leading-relaxed">{post.excerpt}</p>
            
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            
            <h2>El análisis del partido</h2>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu 
              fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in 
              culpa qui officia deserunt mollit anim id est laborum.
            </p>
            
            <blockquote>
              "River Plate siempre será el club más grande de Argentina. La pasión que se vive 
              en el Monumental es única e incomparable."
            </blockquote>
            
            <h2>Conclusiones</h2>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium 
              doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore 
              veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
          </div>
        </article>

        <hr className="my-16 border-red-600/20" />
        
        <MoreStories posts={morePosts} />
      </section>
    </main>
  )
}

import { Intro } from "./components/intro"
import { HeroPost } from "./components/hero-post"
import { MoreStories } from "./components/more-stories"
import { Newsletter } from "./components/newsletter"
import { posts } from "@/lib/posts-data"

export default function Page() {
  const heroPost = posts[0]
  const morePosts = posts.slice(1)

  return (
    <main>
      <section className="container mx-auto px-5">
        <Intro />
        {heroPost && <HeroPost post={heroPost} />}
        <MoreStories posts={morePosts} />
      </section>
      <Newsletter />
    </main>
  )
}

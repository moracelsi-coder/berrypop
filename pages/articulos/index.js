import Layout from '../../components/Layout'
import PostCard from '../../components/PostCard'
import NewsletterBand from '../../components/NewsletterBand'
import { getAllPostsMeta } from '../../lib/posts'

export default function Articulos({ posts }) {
  return (
    <Layout
      title="Artículos"
      description="Todos los ensayos, reseñas y crónicas publicados en Berry Pop."
    >
      <section className="mx-auto max-w-6xl px-6 pb-10 pt-12 md:pt-16">
        <h1 className="font-display text-5xl font-bold leading-none text-berry md:text-7xl">
          Artículos
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/70">
          Todo lo que publicamos, de lo más nuevo a lo más viejo.
        </p>
        <span className="rule mt-8 block" />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        {posts.length === 0 ? (
          <p className="text-ink/60">Todavía no hay artículos publicados.</p>
        ) : (
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>

      <NewsletterBand />
    </Layout>
  )
}

export async function getStaticProps() {
  return {
    props: {
      posts: await getAllPostsMeta(),
    },
  }
}

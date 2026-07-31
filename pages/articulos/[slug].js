import Image from 'next/image'
import Link from 'next/link'
import Layout from '../../components/Layout'
import NewsletterBand from '../../components/NewsletterBand'
import { getPostSlugs, getPostBySlug, getAllPostsMeta } from '../../lib/posts'
import { formatearFecha } from '../../lib/fecha'

export default function Articulo({ post, otros }) {
  return (
    <Layout title={post.title} description={post.excerpt} image={post.cover}>
      <article>
        {/* Encabezado de la nota */}
        <header className="mx-auto max-w-3xl px-6 pt-12 text-center md:pt-16">
          <span className="eyebrow text-rose">{post.category}</span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] text-berry md:text-6xl">
            {post.title}
          </h1>
          <p className="mx-auto mt-7 max-w-xl font-display text-xl italic leading-relaxed text-ink/70">
            {post.excerpt}
          </p>
          <p className="mt-8 text-xs uppercase tracking-[0.16em] text-ink/45">
            {post.author} · {formatearFecha(post.date)} · {post.readingTime} min de lectura
          </p>
        </header>

        {/* Imagen de tapa */}
        {post.cover && (
          <div className="mx-auto mt-10 max-w-3xl px-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-blush sm:aspect-[3/2]">
              <Image
                src={post.cover}
                alt={post.coverAlt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        )}

        {/* Cuerpo del texto */}
        <div className="mx-auto mt-10 max-w-prose px-6">
          <div className="article-body" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>

        {/* Cierre */}
        <div className="mx-auto mt-14 max-w-prose px-6 text-center">
          <span className="rule mb-8 block" />
          <Link href="/articulos" className="btn-outline">
            ← Volver a los artículos
          </Link>
        </div>
      </article>

      {/* Otras notas */}
      {otros.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl px-6">
          <div className="mb-8 flex items-center gap-5">
            <span className="eyebrow whitespace-nowrap text-berry">Seguí leyendo</span>
            <span className="rule" />
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {otros.map((otro) => (
              <Link key={otro.slug} href={`/articulos/${otro.slug}`} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-blush">
                  {otro.cover && (
                    <Image
                      src={otro.cover}
                      alt={otro.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-berry group-hover:text-rose">
                  {otro.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-16">
        <NewsletterBand />
      </div>
    </Layout>
  )
}

export async function getStaticPaths() {
  return {
    paths: getPostSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const post = await getPostBySlug(params.slug)
  const otros = (await getAllPostsMeta())
    .filter((p) => p.slug !== params.slug)
    .slice(0, 3)

  return { props: { post, otros } }
}

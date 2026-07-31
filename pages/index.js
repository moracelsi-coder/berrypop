import Image from 'next/image'
import Link from 'next/link'
import Layout from '../components/Layout'
import PostCard from '../components/PostCard'
import NewsletterBand from '../components/NewsletterBand'
import { getAllPostsMeta } from '../lib/posts'
import site from '../site.config'

export default function Home({ posts }) {
  const [destacado, ...resto] = posts

  return (
    <Layout>
      {/* ── Portada ─────────────────────────────────────────── */}
      <section className="bg-berry text-cream">
        <div className="mx-auto max-w-4xl px-6 py-14 text-center md:py-20">
          <Image
            src="/logo.png"
            alt={site.nombre}
            width={220}
            height={220}
            priority
            className="mx-auto"
          />
          <p className="font-script -mt-20 text-3xl text-cream/60">{site.subtitulo}</p>

          <h1 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-bold leading-[1.15] md:text-6xl">
            {site.home.hero}
          </h1>
          {site.home.heroBajada && (
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg">
              {site.home.heroBajada}
            </p>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/articulos" className="btn bg-cream text-berry hover:bg-white">
              Leer los artículos
            </Link>
            {site.links.substack && (
              <a
                href={site.links.substack}
                target="_blank"
                rel="noreferrer"
                className="btn border border-cream/40 text-cream hover:bg-cream hover:text-berry"
              >
                Suscribirme
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ── Artículo destacado ──────────────────────────────── */}
      {destacado && (
        <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <div className="mb-8 flex items-center gap-5">
            <span className="eyebrow whitespace-nowrap text-berry">La nota de tapa</span>
            <span className="rule" />
          </div>
          <PostCard post={destacado} destacado />
        </section>
      )}

      {/* ── Resto de los artículos publicados ───────────────── */}
      {resto.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-14">
          <div className="mb-8 flex items-center gap-5">
            <span className="eyebrow whitespace-nowrap text-berry">También en Berry Pop</span>
            <span className="rule" />
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {resto.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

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

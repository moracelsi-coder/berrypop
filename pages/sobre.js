import Image from 'next/image'
import Layout from '../components/Layout'
import NewsletterBand from '../components/NewsletterBand'
import site from '../site.config'

export default function Sobre() {
  return (
    <Layout title={site.about.titulo} description={site.descripcion}>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-12 md:grid-cols-2 md:items-center md:pt-16">
        <div>
          <h1 className="font-display text-5xl font-bold leading-none text-berry md:text-6xl">
            {site.about.titulo}
          </h1>
          <div className="mt-8 space-y-6 text-lg leading-[1.8] text-ink/80">
            {site.about.parrafos.map((parrafo, i) => (
              <p key={i}>{parrafo}</p>
            ))}
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden bg-berry">
          <Image
            src="/logo.png"
            alt={site.nombre}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain"
          />
        </div>
      </section>

      <NewsletterBand />
    </Layout>
  )
}

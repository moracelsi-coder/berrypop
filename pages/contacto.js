import Layout from '../components/Layout'
import site from '../site.config'

export default function Contacto() {
  const { email, instagram } = site.links

  return (
    <Layout title={site.contacto.titulo} description={site.contacto.bajada}>
      <section className="mx-auto max-w-2xl px-6 py-16 md:py-20">
        <h1 className="font-display text-5xl font-bold leading-none text-berry md:text-6xl">
          {site.contacto.titulo}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/75">{site.contacto.bajada}</p>

        <div className="mt-8 space-y-6">
          {email && (
            <div>
              <p className="eyebrow text-rose">Mail</p>
              <a
                href={`mailto:${email}`}
                className="mt-1 block font-display text-2xl text-berry hover:text-rose"
              >
                {email}
              </a>
            </div>
          )}

          {instagram && (
            <div>
              <p className="eyebrow text-rose">Instagram</p>
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block font-display text-2xl text-berry hover:text-rose"
              >
                {instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, '@').replace(/\/$/, '')}
              </a>
            </div>
          )}

          {!email && !instagram && (
            <p className="rounded-lg border border-dashed border-berry/40 px-5 py-4 text-sm leading-relaxed text-berry/70">
              Falta cargar tu mail y tu Instagram. Abrí <code>site.config.js</code> y completá la
              sección <code>links</code>.
            </p>
          )}
        </div>
      </section>
    </Layout>
  )
}

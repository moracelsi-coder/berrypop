import Layout from '../components/Layout'
import site from '../site.config'

export default function Newsletter() {
  const { substack } = site.links

  return (
    <Layout title={site.newsletter.titulo} description={site.newsletter.bajada}>
      <section className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
        <span className="eyebrow text-rose">Todas las semanas</span>
        <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] text-berry md:text-7xl">
          {site.newsletter.titulo}
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ink/75">
          {site.newsletter.bajada}
        </p>

        {substack ? (
          <a href={substack} target="_blank" rel="noreferrer" className="btn-berry mt-10">
            Suscribirme gratis
          </a>
        ) : (
          <p className="mx-auto mt-10 max-w-md rounded-lg border border-dashed border-berry/40 px-5 py-4 text-sm leading-relaxed text-berry/70">
            Falta cargar el link de Substack. Abrí <code>site.config.js</code> y pegalo en{' '}
            <code>links.substack</code>.
          </p>
        )}

        <p className="mt-10 text-sm text-ink/50">Es gratis y podés darte de baja cuando quieras.</p>
      </section>
    </Layout>
  )
}

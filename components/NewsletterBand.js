import site from '../site.config'

// Franja de suscripción. Si todavía no cargaste el link de Substack
// en site.config.js, muestra un aviso que sólo ves vos mientras
// desarrollás, y no un botón roto.
export default function NewsletterBand() {
  const { substack } = site.links

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-3xl px-6 py-14 text-center">
        <span className="eyebrow text-rose">El newsletter</span>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-berry md:text-5xl">
          {site.newsletter.titulo}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/75">
          {site.newsletter.bajada}
        </p>

        {substack ? (
          <a href={substack} target="_blank" rel="noreferrer" className="btn-berry mt-9">
            Suscribirme gratis
          </a>
        ) : (
          <p className="mt-9 inline-block rounded-lg border border-dashed border-berry/40 px-5 py-3 text-sm text-berry/70">
            Falta cargar el link de Substack en <code>site.config.js</code>
          </p>
        )}
      </div>
    </section>
  )
}

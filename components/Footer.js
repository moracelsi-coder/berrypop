import Link from 'next/link'
import site from '../site.config'

// Arma la lista de redes salteando las que dejaste vacías en site.config.js
function redes() {
  const { instagram, substack, tiktok, email } = site.links
  return [
    instagram && { label: 'Instagram', href: instagram },
    substack && { label: 'Substack', href: substack },
    tiktok && { label: 'TikTok', href: tiktok },
    email && { label: 'Mail', href: `mailto:${email}` },
  ].filter(Boolean)
}

export default function Footer() {
  const enlaces = redes()
  const año = new Date().getFullYear()

  return (
    <footer className="mt-16 bg-berry text-cream">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-3xl font-bold">{site.nombre}</p>
            <p className="font-script -mt-1 text-2xl text-cream/70">{site.subtitulo}</p>
            <p className="mt-4 text-sm leading-relaxed text-cream/70">{site.tagline}</p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="eyebrow text-cream/50">Navegar</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="/articulos" className="hover:text-rose">Artículos</Link></li>
                <li><Link href="/sobre" className="hover:text-rose">Sobre</Link></li>
                <li><Link href="/newsletter" className="hover:text-rose">Newsletter</Link></li>
                <li><Link href="/contacto" className="hover:text-rose">Contacto</Link></li>
              </ul>
            </div>

            {enlaces.length > 0 && (
              <div>
                <p className="eyebrow text-cream/50">Seguinos</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {enlaces.map((r) => (
                    <li key={r.label}>
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-rose"
                      >
                        {r.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 text-xs text-cream/50">
          © {site.desde === año ? año : `${site.desde}–${año}`} {site.nombre}. Todos los
          derechos reservados.
        </div>
      </div>
    </footer>
  )
}

import Head from 'next/head'
import site from '../site.config'

// Se encarga del título de la pestaña, la descripción para Google
// y de cómo se ve el link cuando lo compartís en WhatsApp o Instagram.
export default function Seo({ title, description, image }) {
  const fullTitle = title ? `${title} — ${site.nombre}` : `${site.nombre} ${site.subtitulo}`
  const desc = description || site.descripcion
  const img = image || '/logo.png'

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/logo.png" />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={img} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { formatearFecha } from '../lib/fecha'

// Tarjeta de artículo. Con destacado={true} se muestra grande,
// a dos columnas, para el artículo principal de la home.
export default function PostCard({ post, destacado = false }) {
  if (destacado) {
    return (
      <article className="grid items-center gap-10 md:grid-cols-2">
        <Link href={`/articulos/${post.slug}`} className="group block">
          <div className="relative aspect-[4/5] overflow-hidden bg-blush">
            {post.cover && (
              <Image
                src={post.cover}
                alt={post.coverAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
                priority
              />
            )}
          </div>
        </Link>

        <div>
          <span className="eyebrow text-rose">{post.category}</span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.1] text-berry md:text-5xl">
            <Link href={`/articulos/${post.slug}`} className="hover:text-rose">
              {post.title}
            </Link>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/75">{post.excerpt}</p>
          <p className="mt-6 text-xs uppercase tracking-widest text-ink/45">
            {formatearFecha(post.date)} · {post.readingTime} min de lectura
          </p>
          <Link href={`/articulos/${post.slug}`} className="btn-berry mt-8">
            Leer la nota
          </Link>
        </div>
      </article>
    )
  }

  return (
    <article className="group">
      <Link href={`/articulos/${post.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-blush">
          {post.cover && (
            <Image
              src={post.cover}
              alt={post.coverAlt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          )}
        </div>
        <span className="eyebrow mt-5 block text-rose">{post.category}</span>
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-berry group-hover:text-rose">
          {post.title}
        </h3>
      </Link>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">{post.excerpt}</p>
      <p className="mt-4 text-xs uppercase tracking-widest text-ink/45">
        {formatearFecha(post.date)}
      </p>
    </article>
  )
}

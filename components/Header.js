import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import site from '../site.config'

const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/articulos', label: 'Artículos' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/newsletter', label: 'Newsletter' },
  { href: '/contacto', label: 'Contacto' },
]

export default function Header() {
  const [abierto, setAbierto] = useState(false)
  const { pathname } = useRouter()

  return (
    <header className="sticky top-0 z-50 border-b border-berry/10 bg-[#fffdf7]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setAbierto(false)}>
          <Image
            src="/logo.png"
            alt=""
            width={40}
            height={40}
            className="rounded-md"
            priority
          />
          <span className="font-display text-xl font-bold leading-none text-berry">
            {site.nombre}
          </span>
        </Link>

        {/* Menú en pantallas grandes */}
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => {
            const activo =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition hover:text-rose ${
                  activo ? 'font-semibold text-berry' : 'text-ink/70'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Botón de menú en celular */}
        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-label="Abrir menú"
          aria-expanded={abierto}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-berry/20 text-berry md:hidden"
        >
          <span className="text-lg leading-none">{abierto ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* Menú desplegado en celular */}
      {abierto && (
        <nav className="border-t border-berry/10 bg-[#fffdf7] px-6 pb-5 pt-2 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setAbierto(false)}
              className="block border-b border-berry/5 py-3 text-sm text-ink/80 last:border-0"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

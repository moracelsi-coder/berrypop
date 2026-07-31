import Link from 'next/link'
import Layout from '../components/Layout'

export default function NoEncontrado() {
  return (
    <Layout title="Página no encontrada">
      <section className="mx-auto max-w-xl px-6 py-32 text-center">
        <p className="font-display text-8xl font-bold text-rose">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-berry">
          Esta página no existe
        </h1>
        <p className="mt-4 text-ink/70">
          Puede que la nota se haya movido, o que el link esté mal escrito.
        </p>
        <Link href="/" className="btn-berry mt-9">
          Volver al inicio
        </Link>
      </section>
    </Layout>
  )
}

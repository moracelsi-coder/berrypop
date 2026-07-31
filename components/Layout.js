import Header from './Header'
import Footer from './Footer'
import Seo from './Seo'

// Envuelve todas las páginas para que compartan el mismo encabezado y pie.
export default function Layout({ children, title, description, image }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Seo title={title} description={description} image={image} />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

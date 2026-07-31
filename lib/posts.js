// Lee los artículos escritos en Markdown desde content/posts/
// y los convierte en HTML para mostrarlos en el sitio.

const fs = require('fs')
const path = require('path')
const matter = require('gray-matter')

const postsDirectory = path.join(process.cwd(), 'content', 'posts')

function getPostSlugs() {
  if (!fs.existsSync(postsDirectory)) return []
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''))
}

async function markdownToHtml(markdown) {
  // remark se distribuye como módulo ESM, por eso se importa así.
  const { remark } = await import('remark')
  const remarkHtml = (await import('remark-html')).default
  const processed = await remark().use(remarkHtml, { sanitize: false }).process(markdown)
  return processed.toString()
}

// Arma un resumen limpio a partir del Markdown: sin imágenes, sin
// asteriscos y cortado en la última palabra completa (no a la mitad).
function buildExcerpt(markdown, limit = 220) {
  const plain = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // saca imágenes
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // deja el texto de los links
    .replace(/[*_`>#]/g, '') // saca los símbolos de Markdown
    .replace(/\s+/g, ' ')
    .trim()

  if (plain.length <= limit) return plain
  const cut = plain.slice(0, limit)
  return cut.slice(0, cut.lastIndexOf(' ')) + '…'
}

async function getPostBySlug(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    slug,
    title: data.title || slug,
    date: data.date || '',
    excerpt: data.excerpt || buildExcerpt(content),
    cover: data.cover || null,
    coverAlt: data.coverAlt || data.title || '',
    category: data.category || 'Nota',
    author: data.author || 'Berry Pop',
    readingTime: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
    html: await markdownToHtml(content),
  }
}

// Devuelve todos los artículos, del más nuevo al más viejo.
async function getAllPosts() {
  const posts = await Promise.all(getPostSlugs().map(getPostBySlug))
  return posts.sort((a, b) => new Date(b.date) - new Date(a.date))
}

// Igual que el anterior pero sin el HTML del cuerpo, para las
// páginas que sólo muestran la lista (pesan mucho menos).
async function getAllPostsMeta() {
  const posts = await getAllPosts()
  return posts.map(({ html, ...meta }) => meta)
}

module.exports = { getPostSlugs, getPostBySlug, getAllPosts, getAllPostsMeta }

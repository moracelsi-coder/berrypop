// ─────────────────────────────────────────────────────────────
//  CONFIGURACIÓN DE BERRY POP
//
//  Este es el ÚNICO archivo que necesitás tocar para cambiar
//  textos, links y datos de contacto del sitio.
//  Cambiá lo que está entre comillas y guardá. Nada más.
// ─────────────────────────────────────────────────────────────

const site = {
  // Nombre y descripción del proyecto
  nombre: 'Berry Pop',
  subtitulo: 'Digital Magazine',
  tagline: 'Música, cultura y pop.',

  // Descripción que aparece en Google y al compartir el link
  descripcion:
    'Berry Pop Magazine: ensayos, reseñas y newsletter sobre música, cine y cultura pop. Escrito para quienes todavía creen que el pop merece que se lo piense.',

  // ── LINKS ─────────────────────────────────────────────────
  // Pegá acá las direcciones reales. Si dejás una vacía (''),
  // ese botón simplemente no aparece en el sitio.
  links: {
    instagram: 'https://www.instagram.com/berrypopmag/',
    substack: 'https://substack.com/@berrypopmag',
    tiktok: '',
    email: '', // ej: 'hola@berrypop.com'
  },

  // ── TEXTOS DE LAS PÁGINAS ─────────────────────────────────
  home: {
    hero: 'Sobre cultura, arte, música, actualidad y mucho pop',
    heroBajada: '',
  },

  about: {
    titulo: 'Sobre Berry Pop',
    parrafos: [
      'Berry Pop nació de una obsesión: la cultura pop no es un placer culposo, es el lenguaje con el que una generación entera aprendió a sentir.',
      'Acá escribimos sobre música, cine, series y todo lo que pasa alrededor. Sin ironía defensiva y sin pedir permiso. Con la convicción de que hablar en serio de Disney Channel, de Taylor Swift o de una película de adolescentes es hablar en serio de cómo se construye una identidad.',
      'Si algo de esto te resuena, quedate. Y si escribís, hablemos.',
    ],
  },

  newsletter: {
    titulo: 'El newsletter',
    bajada:
      'Cada edición llega directo a tu mail: un ensayo largo, lo que estamos escuchando y lo que vale la pena mirar.',
  },

  contacto: {
    titulo: 'Contacto',
    bajada:
      '¿Querés escribir en Berry Pop, proponer una nota o simplemente decir algo? Escribinos.',
  },

  // Año en el pie de página
  desde: 2026,
}

module.exports = site

# Berry Pop — Guía para vos

Esta guía asume que no sabés nada de programación. Está bien. No hace falta.

Todo el código ya está hecho y funcionando. Lo único que tenés que hacer vos es
instalar dos programas y crear dos cuentas gratis. Después de eso, publicar
cambios es apretar un botón.

---

## Primero: qué es cada cosa

No necesitás entenderlo a fondo, pero saber para qué sirve cada pieza te va a
ahorrar frustración.

| Cosa | Qué es, en criollo |
|---|---|
| **Node.js** | El motor que hace funcionar la web mientras la mirás en tu computadora. Sin esto no podés ver el sitio antes de publicarlo. |
| **GitHub Desktop** | Una app con botones que guarda las versiones de tu proyecto en internet. Es tu "guardar como" con historial. |
| **GitHub** | La nube donde vive el proyecto. Gratis. |
| **Vercel** | El servicio que agarra lo que hay en GitHub y lo convierte en una página web pública. Gratis. |

El circuito completo es: *editás algo → apretás un botón en GitHub Desktop →
Vercel publica solo, en 40 segundos.*

---

## PASO 1 — Instalar Node.js

1. Entrá a **https://nodejs.org**
2. Vas a ver un botón grande que dice algo como **"LTS"** (dice también un número,
   tipo `22.x.x`). Hacé clic en ese. **No** el que dice "Current".
3. Se te descarga un archivo `.msi`. Abrilo.
4. Siguiente → Acepto los términos → Siguiente → Siguiente → **Instalar**.
   No cambies ninguna opción.
5. Cuando termine, apretá **Finalizar**.

**Cómo saber si funcionó:** apretá la tecla Windows, escribí `powershell`, abrilo,
escribí esto y apretá Enter:

```
node --version
```

Si te responde algo tipo `v22.11.0`, listo. Si dice "no se reconoce", cerrá esa
ventana, abrí una nueva y probá de nuevo (a veces necesita eso).

---

## PASO 2 — Instalar GitHub Desktop

Esto ya incluye Git adentro, así que no tenés que instalarlo aparte.

1. Entrá a **https://desktop.github.com**
2. Botón **Download for Windows**.
3. Abrí el archivo descargado. Se instala solo, no pregunta nada.

---

## PASO 3 — Crear tu cuenta de GitHub

1. Entrá a **https://github.com/signup**
2. Poné tu mail, una contraseña y elegí un nombre de usuario
   (puede ser `berrypop`, `moracelsi`, lo que quieras — se va a ver en la
   dirección del proyecto).
3. Te va a pedir verificar el mail. Hacelo.
4. Cuando te pregunte por planes, elegí el **Free**.

Después abrí **GitHub Desktop** y entrá con esa cuenta
(*File → Options → Accounts → Sign in*).

---

## PASO 4 — Ver la web en tu computadora

Antes de publicar nada, mirá cómo quedó.

1. Abrí PowerShell (tecla Windows → escribí `powershell` → Enter).
2. Copiá y pegá esto, todo junto, y apretá Enter:

```
cd "C:\PROYECTOS IA\BERRYPOP\sitio-web"
npm run dev
```

3. Va a tardar unos segundos y después te va a mostrar algo como
   `ready - started server on http://localhost:3000`
4. Abrí el navegador y entrá a **http://localhost:3000**

Ahí está tu web. Mientras esa ventana de PowerShell esté abierta, la web anda.
Si editás un archivo y guardás, la página se actualiza sola.

**Para apagarlo:** volvé a la ventana de PowerShell y apretá `Ctrl + C`.

> Esto es solo para vos. Nadie más puede ver esa dirección.

---

## PASO 5 — Subir el proyecto a GitHub

Este paso ya está hecho: Claude conectó `sitio-web` al repositorio
`github.com/moracelsi-coder/berrypop` y subió la primera versión completa.
Tu proyecto ya tiene respaldo en la nube.

**De acá en adelante, para guardar cambios nuevos no hace falta que hagas
nada manual:** pedile a Claude en el chat que suba los cambios y lo hace
con comandos directos (te va a avisar si en algún momento necesita que
inicies sesión en GitHub desde una ventana del navegador — eso pasa una
sola vez cada tanto, no en cada subida).

Si en algún momento preferís hacerlo vos misma con botones en vez de
pedírselo a Claude, la alternativa es instalar **GitHub Desktop**
(https://desktop.github.com), abrir `File → Add local repository`,
apuntar a `C:\PROYECTOS IA\BERRYPOP\sitio-web`, y desde ahí usar
**Commit** y **Push** cada vez que quieras guardar una versión nueva.

---

## PASO 6 — Publicar la web con Vercel

1. Entrá a **https://vercel.com/signup**
2. Elegí **Continue with GitHub** y autorizá el acceso.
3. Una vez adentro: **Add New → Project**.
4. Vas a ver tu repositorio `berrypop` en la lista. Apretá **Import**.
5. **No toques ninguna configuración.** Vercel detecta solo que es un proyecto
   Next.js. Apretá **Deploy**.
6. Esperá un minuto.

Cuando termine te va a dar una dirección tipo **`berrypop.vercel.app`**.
Esa es tu web, online, para cualquiera.

> Desde ahora, cada vez que hagas *Commit* + *Push* en GitHub Desktop,
> Vercel republica sola. No tenés que volver a entrar a Vercel nunca.

---

## Cómo cambiar los textos y los links

Abrí el archivo **`site.config.js`** con el Bloc de notas (o con VS Code).
Ahí está todo: el nombre, la frase de la portada, los textos de "Sobre",
y los links de Instagram, Substack y mail.

Cambiá solo lo que está **entre comillas**. Guardá. Listo.

Ejemplo — así se pone tu Instagram:

```js
links: {
  instagram: 'https://instagram.com/berrypopmagazine',
  substack: 'https://berrypop.substack.com',
  tiktok: '',
  email: 'hola@berrypop.com',
},
```

Si dejás algo vacío (`''`), ese botón directamente no aparece en el sitio.
No queda un link roto.

---

## Cómo publicar un artículo nuevo

1. Entrá a la carpeta `C:\PROYECTOS IA\BERRYPOP\sitio-web\content\posts`
2. Copiá un archivo `.md` que ya esté ahí y renombralo.
   El nombre del archivo es lo que va a salir en la dirección web
   (`taylor-swift-derechos.md` → `tusitio.com/articulos/taylor-swift-derechos`).
   **Sin espacios, sin acentos, sin mayúsculas.**
3. Abrilo y editá la parte de arriba, la que está entre las líneas de guiones:

```
---
title: "El título de la nota, como querés que se lea"
date: "2026-08-15"
category: "Ensayo"
author: "Berry Pop"
cover: "/portadas/nombre-de-la-imagen.png"
coverAlt: "Descripción de la foto para quien no puede verla"
excerpt: "La bajada. Dos o tres líneas que enganchen."
---
```

4. Debajo de los guiones, escribí la nota normal. Para poner algo en **negrita**,
   se escribe con dos asteriscos: `**así**`.
5. Para meter una imagen en el medio del texto:
   - copiá la imagen a la carpeta `public/articulos/`
   - escribí en el texto: `![descripción de la imagen](/articulos/nombre.png)`
6. Guardá el archivo y pedile a Claude que suba los cambios a GitHub
   (o hacelo vos con GitHub Desktop: **Commit** y **Push**).

En un minuto está publicada.

---

## Si algo se rompe

- **El comando `npm` no anda:** cerrá PowerShell y abrilo de nuevo.
  Si sigue, reinstalá Node.js.
- **La web local no carga:** fijate que la ventana de PowerShell siga abierta
  con `npm run dev` corriendo.
- **Vercel dice que el deploy falló:** casi siempre es un error de tipeo en un
  archivo `.md` — por ejemplo, faltó una comilla en el `title`. Fijate el último
  archivo que tocaste.

---

## Dónde está cada cosa

```
C:\PROYECTOS IA\BERRYPOP\sitio-web\
│
├── site.config.js        ← textos y links del sitio (TOCÁ ESTE)
│
├── content\posts\        ← tus artículos, uno por archivo .md (TOCÁ ESTE)
│
├── public\
│   ├── portadas\         ← tapas de los artículos
│   ├── articulos\        ← imágenes que van dentro del texto
│   └── logo.png          ← el logo
│
├── pages\                ← el código de cada página del sitio
├── components\           ← piezas visuales reutilizables
└── styles\               ← colores y tipografías
```

Los últimos tres son código. No hace falta que los toques.
Si querés cambiar algo de ahí, pedímelo y lo hago.

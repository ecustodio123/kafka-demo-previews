import fs from 'node:fs/promises'
import path from 'node:path'

import { contactEmail, pages, siteOrigin } from '../src/data/institutional.js'
import { getMockupMeta, mockups } from '../src/data/mockups.js'

// WhatsApp, Facebook y similares no ejecutan JavaScript: leen el HTML tal cual.
// Por eso, al compilar, generamos un HTML por mockup (`/<slug>.html` y `/previews/<slug>.html`)
// con su propio título, descripción e imagen. Cloudflare Pages sirve `/<slug>` desde `<slug>.html`
// y, como no hay 404.html, manda cualquier otra ruta a index.html (modo SPA).
// No agregar un `/* /index.html 200` en _redirects: en Pages las reglas ganan a los archivos
// y taparía estos HTML.

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function toAbsoluteUrl(url, siteUrl) {
  if (!url) return null
  if (/^https?:\/\//.test(url)) return url
  return siteUrl ? new URL(url, siteUrl).href : null
}

function institutionalHtml(html, route) {
  const image = siteOrigin + '/brand/kafka-logo.png'
  return withMeta(html, { ...pages[route], image, url: siteOrigin + route, route })
}

function withMeta(html, { title, description, image, url, route }) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Kafka Tech',
    url: siteOrigin + '/',
    logo: image,
    description,
    email: contactEmail,
  }
  const tags = [
    route ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />',
    route && '<meta property="og:site_name" content="Kafka Tech" />',
    route && '<meta property="og:image:width" content="597" />',
    route && '<meta property="og:image:height" content="418" />',
    route && '<meta property="og:image:alt" content="Kafka" />',
    route && `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    route && `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    route && `<meta name="twitter:image" content="${image}" />`,
    route && '<meta name="twitter:image:alt" content="Kafka" />',
    route === '/' && `<script type="application/ld+json" data-organization>${JSON.stringify(organization).replaceAll('<', '\\u003c')}</script>`,
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="es_PE" />',
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    url && `<meta property="og:url" content="${escapeHtml(url)}" />`,
    image && `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:card" content="${image && !route ? 'summary_large_image' : 'summary'}" />`,
  ].filter(Boolean)

  return html
    .replace(/\s*<script type="application\/ld\+json" data-organization>.*?<\/script>/, '')
    .replace(/\s*<link rel="canonical"[^>]*>/g, '')
    .replace(/\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta\s+(?:name="(?:description|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/g, '')
    .replace(/\s*<\/head>/, `\n    ${tags.join('\n    ')}\n  </head>`)
}

export function previewMetaPlugin({ siteUrl } = {}) {
  let outDir

  return {
    name: 'kafka-preview-meta',
    transformIndexHtml(html, ctx) {
      const pathName = ctx.originalUrl?.split('?')[0].replace(/\/$/, '') || '/'
      return institutionalHtml(html, Object.hasOwn(pages, pathName) ? pathName : '/')
    },
    configResolved(config) {
      if (config.command === 'build') outDir = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      if (!outDir) return
      const indexHtml = await fs.readFile(path.join(outDir, 'index.html'), 'utf8')
      await fs.mkdir(path.join(outDir, 'previews'), { recursive: true })

      for (const route of Object.keys(pages)) {
        if (route !== '/') {
          await fs.writeFile(path.join(outDir, route.slice(1) + '.html'), institutionalHtml(indexHtml, route))
        }
      }

      // Pages combina las reglas coincidentes. No usar /* ni /:slug para la portada y los recursos.
      const headers = mockups.flatMap(({ slug }) => [
        `/${slug}\n  X-Robots-Tag: noindex`,
        `/${slug}/\n  X-Robots-Tag: noindex`,
      ])
      await fs.appendFile(path.join(outDir, '_headers'), `\n${headers.join('\n\n')}\n`)

      // Las tiendas enlazadas desde el showroom comparten HTML, independientemente del ID.
      const storeRoutes = ['kafka-store', 'tiendas-prueba', 'floreria-kafka/stores',
        'accesorios-kafka/stores', 'beauty-kafka/stores', 'regalos-kafka/stores']
      const storeHtml = withMeta(indexHtml, {
        title: 'Kafka Store | Tiendas online',
        description: 'Descubre Kafka Store, nuestra solución de tiendas online personalizadas. Explora productos, categorías, ofertas y una experiencia de compra moderna.',
        image: new URL('/og-image.png', siteUrl || 'https://kafkatech.online').href,
      })
      for (const route of storeRoutes) {
        const file = path.join(outDir, `${route}.html`)
        await fs.mkdir(path.dirname(file), { recursive: true })
        await fs.writeFile(file, storeHtml)
      }

      await Promise.all(
        mockups.flatMap((mockup) => {
          const meta = getMockupMeta(mockup)

          return [mockup.slug, `previews/${mockup.slug}`].map((route) =>
            fs.writeFile(
              path.join(outDir, `${route}.html`),
              withMeta(indexHtml, {
                ...meta,
                image: toAbsoluteUrl(meta.image, siteUrl),
                url: siteUrl ? new URL(route, siteUrl).href : null,
              }),
            ),
          )
        }),
      )
    },
  }
}

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@ecustodio123/kafka-commerce/styles.css'
import './index.css'
import { pages } from './data/institutional'
import App from './App.jsx'

// Pages y Vite pueden entregar index.html para tiendas dinámicas y rutas desconocidas.
// Los HTML propios de las demos y tiendas ya traen sus metadatos.
const homeCanonical = document.head.querySelector('link[rel="canonical"][href="https://kafkatech.online/"]')
const route = window.location.pathname.replace(/\/$/, '') || '/'
if (homeCanonical && route !== '/' && Object.hasOwn(pages, route) && location.pathname !== route) {
  // Si la barra final activó el fallback de la SPA, cargar el HTML propio de la ruta.
  location.replace(route + location.search + location.hash)
} else if (homeCanonical && !Object.hasOwn(pages, route)) {
  document.head.querySelector('script[data-organization]')?.remove()
  homeCanonical.remove()
  document.head.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"]').forEach((tag) => tag.remove())
  const robots = document.createElement('meta')
  robots.name = 'robots'
  robots.content = 'noindex'
  document.head.append(robots)
  document.title = 'Kafka Tech'
  document.head.querySelector('meta[name="description"]')?.setAttribute('content', '')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

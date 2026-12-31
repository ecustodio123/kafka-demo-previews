import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Blocks, CreditCard, Mail,
  Menu, MessageCircle, PanelsTopLeft, Pause, Play, Plus, ShoppingBag, X,
} from 'lucide-react'

import { AnalyticsConsent } from '../components/integrations/AnalyticsConsent'
import { Button } from '../components/ui/primitives'
import { contactEmail } from '../data/institutional'
import { mockups } from '../data/mockups'
import { projects } from '../data/projects'
import './institutional.css'

const links = [
  ['Soluciones', '/soluciones-web'],
  ['Proyectos', '/proyectos'],
  ['Tiendas virtuales', '/tiendas-virtuales'],
  ['Cómo trabajamos', '/#proceso'],
  ['Contacto', '/#contacto'],
]
const email = 'mailto:' + contactEmail + '?subject=Quiero%20una%20web%20con%20Kafka'
const clothesDemo = '/accesorios-kafka/stores?id=12'
const demoLink = '/tiendas-virtuales#demos'

function Logo() {
  return <a href="/" className="kt-logo" aria-label="Kafka Tech, inicio">
    <span><img width="597" height="418" src="/brand/kafka-logo.png" alt="Kafka" /></span>Tech
  </a>
}

function CTA({ href = '/#contacto', children = 'Cuéntanos tu proyecto', light = false }) {
  return <Button asChild className={`kt-button ${light ? 'kt-light' : ''}`}>
    <a href={href}>{children}<ArrowUpRight size={18} aria-hidden="true" /></a>
  </Button>
}

function Label({ children }) {
  return <div className="kt-label">{children}</div>
}

function Navigation({ path }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  return (
    <header className="kt-header" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
    }}>
      <div className="kt-wrap">
        <Logo />
        <button type="button" ref={toggle} className="kt-menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open} aria-controls="kt-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="kt-nav" aria-label="Principal" data-open={open} onClick={() => setOpen(false)}>
          {links.map(([name, href]) => <a href={href} key={href} aria-current={path === href ? 'page' : undefined}>{name}</a>)}
        </nav>
        <CTA />
      </div>
    </header>
  )
}

function Screenshot({ id, alt, eager = false }) {
  const phone = id === 'classicool-mobile'
  return <img src={`/client-work/portfolio/${id}.webp`} alt={alt} width={phone ? 390 : 1080}
    height={phone ? 844 : 720} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

function Hero() {
  return (
    <section className="kt-wrap kt-hero">
      <div>
        <Label>Kafka Tech</Label>
        <h1>Tu negocio,<br /> mejor presentado<br /> y <em>conectado.</em></h1>
        <p>Diseñamos páginas web y tiendas autoadministrables, e integramos herramientas para facilitar consultas, pedidos y pagos según las necesidades de tu proyecto.</p>
        <div className="kt-actions">
          <CTA />
          <a href="#clientes" className="kt-link">Ver proyectos reales <ArrowDown size={17} /></a>
        </div>
      </div>
      <div className="kt-composition">
        <div className="kt-browser kt-business"><Screenshot eager id="suintec" alt="Web empresarial de SUINTEC Perú con equipos industriales" /></div>
        <div className="kt-browser kt-editorial"><Screenshot eager id="cafe" alt="Portada de Café Siniestro con su autor, Carlos Miguel" /></div>
        <div className="kt-phone"><Screenshot eager id="classicool-mobile" alt="Colección de ropa y accesorios de Classicool en celular" /></div>
      </div>
    </section>
  )
}

const clientLogos = [
  ['cenard.png', 'CENARD'],
  ['classicool.webp', 'Classicool'],
  ['suintec.png', 'SUINTEC Perú'],
  ['surevia.jpeg', 'Surevia Group'],
  ['infinitum.webp', 'INFINITUM Industrial'],
  ['aaron.svg', 'Aarón Andía'],
  ['sumaq.svg', 'Sumaq Natura'],
  ['cueva.png', 'Veterinaria Cueva'],
  ['ricardo.svg', 'Ricardo Guerrero Custodio'],
  ['good-machines.webp', 'Good Machines Perú'],
  ['cafe.jpeg', 'Café Siniestro'],
]

function ClientCarousel() {
  const [paused, setPaused] = useState(false)
  const action = paused ? 'Reanudar carrusel de clientes' : 'Pausar carrusel de clientes'
  return (
    <section className="kt-clients" aria-labelledby="client-heading">
      <div className="kt-wrap">
        <div className="kt-client-heading">
          <h2 id="client-heading">Nuestros <em>clientes.</em></h2>
          <button type="button" aria-label={action} title={action} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </div>
        <div className="kt-client-window">
          <div className="kt-client-track" data-paused={paused}>
            {[false, true].map(copy => (
              <ul key={String(copy)} aria-hidden={copy}>
                {clientLogos.map(([file, name]) => (
                  <li key={file}>
                    <span><img src={`/client-work/logos/${file}`} alt={copy ? '' : name} decoding="async" /></span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects({ all = false }) {
  const Heading = all ? 'h1' : 'h2'
  const Name = all ? 'h2' : 'h3'
  return (
    <section className="kt-section kt-projects" id="clientes">
      <div className="kt-wrap">
        <Label>{all ? 'Portafolio' : 'Proyectos seleccionados'}</Label>
        <div className="kt-intro">
          <Heading>{all ? 'Proyectos de Kafka Tech' : <>Proyectos reales, <em>soluciones distintas.</em></>}</Heading>
          <p>Cada proyecto parte de una necesidad concreta: presentar servicios, organizar información, mostrar productos o facilitar el contacto.</p>
        </div>
        <div className="kt-grid">
          {(all ? projects : projects.slice(0, 6)).map(({ id, name, type, sector, description, url }, index) => (
            <article key={id} className="kt-work">
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Ver sitio de ${name} (pestaña nueva)`}>
                <div className="kt-frame"><Screenshot id={id} alt={`Portada de ${name} · ${type}`} eager={all && index < 3} /></div>
                <div className="kt-work-title">
                  <Name>{name}</Name>
                  <span>Ver sitio <ArrowUpRight size={16} /></span>
                </div>
              </a>
              <strong>{sector} · {type}</strong>
              <p>{description}</p>
            </article>
          ))}
        </div>
        {!all && <div className="kt-center"><CTA light href="/proyectos">Explorar todos los proyectos</CTA></div>}
      </div>
    </section>
  )
}

const needs = [
  [PanelsTopLeft, 'Presentar tus servicios', 'Una landing page, una web corporativa o un sitio para tu marca profesional.', '/soluciones-web', 'Ver soluciones web'],
  [ShoppingBag, 'Vender tus productos', 'Una tienda que puedes administrar, con opciones de tallas y colores según tu catálogo.', '/tiendas-virtuales', 'Explorar tiendas'],
  [Blocks, 'Incorporar una función digital', 'Cuéntanos qué tarea quieres simplificar para evaluar la función o integración adecuada.', '/#contacto', 'Consultar una idea'],
]

function Needs() {
  return <section className="kt-section kt-ink" id="servicios">
    <div className="kt-wrap">
      <Label>Soluciones</Label>
      <h2>¿Qué necesita <em>tu negocio?</em></h2>
      <div className="kt-columns">
        {needs.map(([Icon, title, text, href, action]) => <div key={title}>
          <Icon size={32} strokeWidth={1.6} aria-hidden="true" />
          <h3>{title}</h3><p>{text}</p>
          <a className="kt-link" href={href}>{action} <ArrowRight size={18} /></a>
        </div>)}
      </div>
    </div>
  </section>
}

function Shop() {
  return <section className="kt-section kt-wrap kt-shop" id="ecommerce">
    <div>
      <Label>Tiendas virtuales</Label>
      <h2>Una tienda para tus clientes. <em>Un panel para tu negocio.</em></h2>
      <p>Tus clientes exploran y preparan su compra en la tienda. Tú administras el catálogo desde Kafka Core. Las opciones disponibles se adaptan a la configuración de tu negocio.</p>
      <dl>
        <div><dt>Kafka Commerce</dt><dd>Tienda autoadministrable con buscador, favoritos, carrito y pedidos por WhatsApp.</dd></div>
        <div><dt>Kafka Clothes</dt><dd>Para prendas y productos con variantes. Permite elegir combinaciones de talla y color según disponibilidad.</dd></div>
        <div><dt>Kafka Core</dt><dd>Panel del comerciante compartido por Commerce y Clothes. Gestionas el catálogo y la disponibilidad de productos según la configuración acordada.</dd></div>
      </dl>
      <CTA href="/tiendas-virtuales">Conocer las tiendas virtuales</CTA>
      <a className="kt-link kt-examples" href="/tiendas-virtuales#commerce">Ver tiendas con Kafka Commerce <ArrowRight size={17} /></a>
    </div>
    <figure>
      <img src="/brand/commerce-demo.webp" width="1280" height="850" loading="lazy" alt="Catálogo de demostración de Kafka Clothes con buscador, filtros y prendas de vestir" />
      <figcaption>Kafka Clothes <a className="kt-link" href={clothesDemo}>Probar demo <ArrowUpRight size={17} /></a></figcaption>
    </figure>
  </section>
}

function Payments({ full = false }) {
  return <section className="kt-wrap kt-pay">
    <h2>Más posibilidades, <em>según tu proyecto.</em></h2>
    <div><MessageCircle aria-hidden="true" /><h3>Pedido por WhatsApp</h3><p>Recibes el detalle del carrito en una conversación y coordinas el pago con tu cliente.</p></div>
    <div><CreditCard aria-hidden="true" /><h3>Pago digital integrado</h3><p>Kafka Pay Lite permite integrar el pago en la tienda si el alcance lo incluye y el proveedor lo habilita.</p>
      {full && <small>Kafka Pay · En desarrollo</small>}
    </div>
  </section>
}

const steps = [
  ['Definimos el alcance', 'Revisamos tus objetivos, a quién quieres llegar y qué contenido y funciones necesita tu negocio.'],
  ['Diseñamos y desarrollamos', 'Organizamos la información y aplicamos tu identidad visual para que la web funcione en celulares y computadoras.'],
  ['Validamos y entregamos', 'Probamos el recorrido, revisamos los textos y hacemos los ajustes acordados para preparar la publicación.'],
]

function Process() {
  return <section id="proceso" className="kt-section kt-process">
    <div className="kt-wrap">
      <Label>Cómo trabajamos</Label>
      <h2>De la idea a la <em>publicación.</em></h2>
      <div className="kt-columns">
        {steps.map(([title, text], i) => <div key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>)}
      </div>
    </div>
  </section>
}

const commonQuestions = [
  ['¿Qué tipo de web necesita mi negocio?', 'Si quieres promocionar un servicio, una landing page puede bastar. Para explicar varias líneas de trabajo conviene una web corporativa. Si tus clientes necesitan elegir productos y preparar pedidos, considera una tienda virtual.'],
  ['¿Puedo administrar los productos de mi tienda?', 'Sí. Con Kafka Core gestionas el catálogo. Las opciones concretas de administración se definen en la propuesta.'],
  ['¿Qué diferencia hay entre un pedido por WhatsApp y un pago online?', 'El pedido envía la selección del cliente por mensaje. Para que pueda pagar en la tienda se necesita una integración adicional y la habilitación del proveedor.'],
  ['¿Puedo comenzar con una solución sencilla y ampliarla después?', 'Sí. Podemos priorizar lo esencial y evaluar las ampliaciones según la estructura del sitio y los requisitos de cada etapa.'],
  ['¿Cómo definimos qué incluye el proyecto?', 'Conversamos sobre tus objetivos y detallamos en la propuesta las páginas, funciones y entregables. También aclaramos las condiciones de dominio, alojamiento y mantenimiento que correspondan.'],
]
const storeQuestions = [
  ['¿Cuándo conviene Kafka Clothes?', 'Cuando el comprador necesita elegir una combinación de talla y color. Para un catálogo de productos simples, puedes empezar con Kafka Commerce.'],
  commonQuestions[1], commonQuestions[2],
  ['¿Qué necesito para cotizar una tienda?', 'Cuéntanos qué productos vendes, cómo los organizas, qué variantes tienen y cómo quieres recibir pedidos o pagos. Con eso podemos evaluar el alcance.'],
]

function FAQ({ store = false }) {
  return <section className="kt-section kt-wrap kt-faq">
    <div><Label>{store ? 'Sobre la tienda' : 'Antes de comenzar'}</Label><h2>Preguntas <em>frecuentes.</em></h2></div>
    <div>{(store ? storeQuestions : commonQuestions).map(([question, answer]) => (
      <details key={question}>
        <summary>{question}<Plus aria-hidden="true" /></summary>
        <p>{answer}</p>
      </details>
    ))}</div>
  </section>
}

function Contact() {
  return <section className="kt-section kt-contact" id="contacto">
    <div className="kt-wrap">
      <h2>Cuéntanos qué quieres mejorar <em>en tu negocio.</em></h2>
      <div>
        <p>Podemos ayudarte a definir una web, una tienda o una integración que tenga sentido para tu proyecto.</p>
        <a href={email} className="kt-link"><Mail size={20} /> {contactEmail} <ArrowUpRight size={18} /></a>
      </div>
    </div>
  </section>
}

function Footer({ home }) {
  return <footer className="kt-footer">
    <div className="kt-wrap">
      <div className="kt-footer-main">
        <div>
          <Logo />
          <p>En Kafka Tech diseñamos páginas web y tiendas virtuales para pequeños negocios, empresas y profesionales en Perú.</p>
        </div>
        <nav aria-label="Pie de página">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div>
          <a id="mockups" href={demoLink}>Demostraciones por rubro</a>
          <a href={clothesDemo}>Demo de Kafka Clothes</a>
          <a href={email}>{contactEmail}</a>
        </div>
      </div>
      <div className="kt-legal">
        <span>© Kafka Tech</span>
        <AnalyticsConsent home={home} />
      </div>
    </div>
  </footer>
}

const solutions = [
  ['Landing pages', 'Para profesionales y negocios que quieren presentar una oferta concreta. Organizamos el mensaje, los beneficios y la llamada a la acción en un recorrido breve.', 'aaron'],
  ['Sitios corporativos e institucionales', 'Para empresas y organizaciones con varios servicios. Estructuramos las secciones de presentación, áreas de trabajo y recursos para que el visitante encuentre a quién contactar.', 'cenard'],
  ['Marca profesional y contenido', 'Para especialistas que quieren compartir su experiencia. Reunimos perfil, trayectoria y publicaciones en un sitio fácil de recorrer.', 'ricardo'],
  ['Funciones e integraciones', 'Para equipos que reciben consultas sobre servicios o productos. Revisamos el recorrido y definimos qué información debe llegar por formulario o WhatsApp. La viabilidad de cada integración se evalúa por separado.', 'suintec'],
]

function Solutions() {
  return <>
    <section className="kt-section kt-wrap">
      <Label>Soluciones web</Label>
      <h1>Diseño y desarrollo web <em>en Perú.</em></h1>
      <p className="kt-lead">El punto de partida es lo que tu cliente necesita hacer al entrar en tu web. Estos proyectos muestran distintas formas de orientarlo.</p>
      {solutions.map(([title, copy, id]) => {
        const project = projects.find(item => item.id === id)
        return <article key={id} className="kt-solution">
          <Screenshot id={id} alt={`Vista de ${project.name}`} eager={id === 'aaron'} />
          <div><h2>{title}</h2><p>{copy}</p>
            <div className="kt-actions">
              <CTA href={email}>Consultar proyecto</CTA>
              <a className="kt-link" href={project.url} rel="noreferrer" target="_blank">Ver {project.name} <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </article>
      })}
    </section>
    <section className="kt-process kt-section">
      <div className="kt-wrap kt-intro">
        <h2>¿Qué incluye <em>tu web?</em></h2>
        <p>Definimos en la propuesta cómo se adaptará a cada pantalla, qué formularios o mapas necesita y qué tareas de SEO básico y publicación se incluyen. Si quieres recibir pedidos, revisa las <a className="kt-inline" href="/tiendas-virtuales">opciones de tienda virtual</a>.</p>
      </div>
    </section>
  </>
}

function Demos() {
  return <section className="kt-section kt-ink" id="demos">
    <div className="kt-wrap">
      <Label>Demostraciones conceptuales</Label>
      <div className="kt-intro">
        <h2>Ejemplos <em>por rubro.</em></h2>
        <p>Explora estas propuestas de diseño para imaginar tu web. Son demostraciones independientes de los <a className="kt-inline" href="/proyectos">proyectos reales</a>.</p>
      </div>
      <div className="kt-demos">
        {mockups.map(item => (
          <a key={item.slug} href={`/${item.slug}`}>
            <img src={item.shareImage || item.hero.image} width="120" height="96" loading="lazy" alt="" />
            <div><small>{item.industry}</small>
              <h3>{item.clientName}{item.slug.endsWith('-2') && ' · 02'}</h3>
              <span>Ver demo <ArrowUpRight size={15} /></span>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
}

const commerceStores = [
  ['Feli Handmade', 'Tejidos a mano', 'https://feli-handmade.pages.dev/'],
  ['Veterinaria Cueva', 'Mascotas', 'https://veterinariacueva.com/tienda'],
  ['S.Q. Accesorios', 'Accesorios · Demo comercial', 'https://sq-accesorios.pages.dev/tienda/'],
  ['Sumaq Natura', 'Bienestar', 'https://sumaq-natura.pages.dev/tienda'],
  ['Librería Leo', 'Útiles escolares', 'https://libreria-leo.pages.dev/'],
]

function CommerceProjects() {
  return <section id="commerce" className="kt-section kt-wrap kt-shop kt-commerce">
    <div>
      <Label>Kafka Commerce</Label>
      <h2>Del catálogo <em>al pedido.</em></h2>
      <p>Tus clientes pueden buscar por nombre, filtrar ofertas y guardar favoritos en su navegador sin crear una cuenta. Cada producto tiene un enlace que puedes compartir en redes o por mensaje.</p>
      <p>Al terminar, el cliente revisa su carrito y envía por WhatsApp un resumen con los productos, las cantidades y el total estimado. Así pueden coordinar el pago y la entrega con el pedido a la vista.</p>
      <h3>Proyectos con Kafka Commerce</h3>
      <ul>
        {commerceStores.map(([name, sector, url]) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              <strong>{name}</strong><span>{sector}</span><ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
    <figure>
      <img src="/brand/feli-handmade.webp" width="1200" height="800" loading="lazy" alt="Catálogo de Feli Handmade con tejidos, buscador, filtros y favoritos" />
      <figcaption>Feli Handmade <a className="kt-link" href={commerceStores[0][2]} target="_blank" rel="noopener noreferrer">Visitar tienda <ArrowUpRight size={17} /></a></figcaption>
    </figure>
  </section>
}

function ClothesDemo() {
  return <section id="clothes" className="kt-ink kt-section kt-clothes">
    <div className="kt-wrap kt-shop">
      <div>
        <Label>Kafka Clothes · Demo de Kafka Tech</Label>
        <h2>La prenda, el color <em>y la talla.</em></h2>
        <p>Para tiendas de ropa, Kafka Clothes añade opciones de talla y color a la experiencia de Kafka Commerce.</p>
        <dl>
          <div><dt>Fotos por color</dt><dd>Al elegir un color, el cliente puede ver la foto que vinculaste a esa opción.</dd></div>
          <div><dt>Tallas disponibles</dt><dd>Si el cárdigan lila se agotó en M, puedes desactivar solo esa combinación y seguir ofreciendo las demás.</dd></div>
          <div><dt>Pedido detallado</dt><dd>El carrito distingue cada combinación para que sepas qué variante eligió el cliente.</dd></div>
        </dl>
        <CTA href={clothesDemo}>Probar demo de Kafka Clothes</CTA>
      </div>
      <figure>
        <img src="/brand/clothes-detail.webp" width="1200" height="800" loading="lazy" alt="Ficha del cárdigan Lía en la demo de Kafka Clothes con galería, dos colores y cinco tallas" />
      </figure>
    </div>
  </section>
}

function Stores() {
  return <>
    <div className="kt-wrap kt-page-title">
      <Label>Comercio digital</Label>
      <h1>Tiendas virtuales <em>autoadministrables.</em></h1>
      <p className="kt-lead">Organiza tu catálogo y recibe pedidos con Kafka Commerce. Si vendes prendas, Kafka Clothes te permite mostrar las tallas y colores disponibles de cada modelo.</p>
      <div className="kt-actions">
        <CTA href="#commerce">Ver tiendas con Kafka Commerce</CTA>
        <a href="#clothes" className="kt-link">Explorar Kafka Clothes <ArrowDown size={16} /></a>
        <a href="#demos" className="kt-link">Ejemplos por rubro <ArrowDown size={16} /></a>
      </div>
    </div>
    <CommerceProjects />
    <ClothesDemo />
    <section className="kt-wrap kt-section kt-intro kt-core">
      <div>
        <Label>Kafka Core Admin</Label>
        <h2>Actualiza tu tienda <em>desde el panel.</em></h2>
      </div>
      <div>
        <p>En ambas tiendas puedes organizar categorías, cargar fotos, cambiar precios y activar promociones. Marca cada producto como disponible o agotado. Con Clothes también puedes hacerlo por talla y color.</p>
        <p>El panel muestra disponibilidad, sin llevar un conteo de unidades en inventario.</p>
        <a className="kt-link" href="/guias/kafka-commerce-clothes.pdf" target="_blank" rel="noopener noreferrer">
          Ver manual de usuario (PDF, 28 páginas) <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
    <Payments full />
    <Demos />
    <FAQ store />
  </>
}

export function HomePage({ path }) {
  const home = path === '/'
  useEffect(() => {
    // El contenido se monta después de la navegación al cargar la página bajo demanda.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [path])
  return (
    <div className="kt">
      <a className="kt-skip" href="#contenido">Saltar al contenido</a>
      <Navigation path={path} />
      <main id="contenido">
        {home && <><Hero /><ClientCarousel /><Projects /><Needs /><Shop /><Payments /><Process /><FAQ /><Contact /></>}
        {path === '/proyectos' && <><Projects all /><CommerceProjects /></>}
        {path === '/soluciones-web' && <Solutions />}
        {path === '/tiendas-virtuales' && <Stores />}
        {!home && <div className="kt-wrap kt-end"><h2>¿Hablamos de <em>tu proyecto?</em></h2><CTA /></div>}
      </main>
      <Footer home={home} />
    </div>
  )
}

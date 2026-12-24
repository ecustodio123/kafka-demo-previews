import { useEffect, useState } from 'react'

const preferenceKey = 'kafka:analytics:v1'
const measurementId = 'G-5KY3M6MP3C'
const disableKey = `ga-disable-${measurementId}`
const origin = 'https://kafkatech.online'

function readPreference() {
  try {
    const value = localStorage.getItem(preferenceKey)
    return value === 'accepted' || value === 'rejected' ? value : null
  } catch {
    return null
  }
}

function setAnalyticsConsent(choice) {
  if (location.origin !== origin) return
  if (location.pathname !== '/' || choice !== 'accepted') {
    window[disableKey] = true
    if (choice === 'rejected' || window.gtag) {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
      for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
        document.cookie = `${name}=; Max-Age=0; Path=/; Secure`
      }
    }
    return
  }

  window[disableKey] = false
  if (document.querySelector('script[src^="https://www.googletagmanager.com/gtag/js"]')) {
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
    return
  }

  window.dataLayer ??= []
  window.gtag ??= function gtag() {
    window.dataLayer.push(arguments)
  }

  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  window.gtag('config', measurementId, {
    page_location: `${origin}/`,
    page_referrer: '',
    cookie_domain: 'none',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })

  const script = document.createElement('script')
  script.async = true
  script.referrerPolicy = 'no-referrer'
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.append(script)
}

export function AnalyticsConsent() {
  const [choice, setChoice] = useState(readPreference)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    // También sincroniza las pestañas abiertas y la vuelta desde la caché del navegador.
    function sync() {
      const saved = readPreference()
      setChoice(saved)
      setAnalyticsConsent(saved)
    }
    function onStorage(event) {
      if (event.key === preferenceKey || event.key === null) sync()
    }
    function onRestore(event) {
      if (event.persisted) sync()
    }
    function onRouteChange() {
      if (location.pathname !== '/') window[disableKey] = true
    }
    window.addEventListener('popstate', onRouteChange, true)
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', onRestore)
    sync()
    return () => {
      window[disableKey] = true
      window.removeEventListener('popstate', onRouteChange, true)
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', onRestore)
    }
  }, [])

  function choose(value) {
    try {
      localStorage.setItem(preferenceKey, value)
    } catch {
      // Si el navegador bloquea el almacenamiento, la decisión solo dura esta visita.
    }
    setChoice(value)
    setEditing(false)
    setAnalyticsConsent(value)
  }

  const button = 'min-h-11 flex-1 rounded-full border border-neutral-300 bg-white px-3 py-2 font-semibold hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2'

  return (
    <aside aria-label="Cookies de análisis" className="fixed bottom-4 left-4 z-50 max-w-[min(22rem,calc(100vw-7rem))] rounded-2xl border border-neutral-200 bg-white p-2 text-sm text-neutral-950 shadow-lg">
      {choice && !editing ? (
        <button type="button" className="rounded-full px-2 py-1 text-xs font-semibold" onClick={() => setEditing(true)}>
          Configurar cookies
        </button>
      ) : (
        <div className="p-2">
          <p className="font-semibold">Cookies de análisis</p>
          <p className="mt-1 leading-5 text-neutral-600">
            Kafka Tech usa cookies opcionales de Google Analytics para medir las visitas a esta portada.
            Puedes cambiar tu decisión en «Configurar cookies».{' '}
            <a className="underline" href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noreferrer">Cómo usa Google los datos</a>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={button} onClick={() => choose('rejected')}>
              {choice === 'accepted' ? 'Retirar consentimiento' : 'Rechazar'}
            </button>
            <button type="button" className={button} onClick={() => choose('accepted')}>Aceptar</button>
          </div>
        </div>
      )}
    </aside>
  )
}

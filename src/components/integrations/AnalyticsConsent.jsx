import { useEffect, useRef, useState } from 'react'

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
    if (choice === 'rejected' || (location.pathname === '/' && window.gtag)) {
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

export function AnalyticsConsent({ home }) {
  const [choice, setChoice] = useState(readPreference)
  const [editing, setEditing] = useState(false)
  const settings = useRef(null)
  const notice = useRef(null)

  useEffect(() => {
    if (editing) notice.current?.focus({ preventScroll: true })
  }, [editing])

  function closeSettings() {
    setEditing(false)
    settings.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!home) return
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
  }, [home])

  function choose(value) {
    try {
      localStorage.setItem(preferenceKey, value)
    } catch {
      // Si el navegador bloquea el almacenamiento, la decisión solo dura esta visita.
    }
    setChoice(value)
    if (editing) closeSettings()
    setAnalyticsConsent(value)
  }

  const open = editing || (home && !choice)
  return (
    <>
      <button type="button" ref={settings} aria-expanded={open} onClick={() => {
        setChoice(readPreference())
        setEditing(true)
      }}>
        Privacidad y configuración de cookies
      </button>
      {open && (
        <aside className="kt-cookies" ref={notice} tabIndex={-1} aria-label="Cookies de análisis" onKeyDown={(event) => {
          if (event.key === 'Escape' && editing) closeSettings()
        }}>
          <p>
            Kafka Tech usa cookies opcionales de Google Analytics para medir las visitas a la portada.
            Puedes cambiar tu decisión al pie de la página.{' '}
            <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noreferrer">Privacidad de Google</a>
          </p>
          <div>
            <button type="button" onClick={() => choose('rejected')}>
              {choice === 'accepted' ? 'Retirar consentimiento' : 'Rechazar'}
            </button>
            <button type="button" onClick={() => choose('accepted')}>Aceptar</button>
          </div>
          {editing && (!home || choice) && <button type="button" className="kt-close" onClick={closeSettings}>Cerrar sin cambios</button>}
        </aside>
      )}
    </>
  )
}

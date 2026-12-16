import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getCookieConsent } from './CookieConsent'

const GA_MEASUREMENT_ID = 'G-J7W349SBP7'
const CLARITY_PROJECT_ID = 'wz10zywese'

declare global {
  interface Window {
    dataLayer?: any[]
    gtag?: (...args: any[]) => void
    clarity?: ((...args: any[]) => void) & {
      q?: any[]
    }
  }
}

let analyticsInitialized = false
let lastTrackedPath = ''
let clarityInitialized = false

function getServiceName(pathname: string): string {
  return pathname.match(/^\/services\/([^/]+)\/?$/)?.[1] ?? ''
}

function getPageType(pathname: string): string {
  pathname = pathname.replace(/\/$/, '') || '/'
  const service = getServiceName(pathname)
  if (service) return `service_${service.replaceAll('-', '_')}`
  if (pathname === '/privacy') return 'privacy'
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/blog')) return 'blog'
  if (pathname === '/services') return 'services'
  if (pathname === '/case-studies') return 'case_studies'
  if (pathname === '/contact') return 'contact'
  if (pathname === '/about') return 'about'
  if (pathname === '/proof') return 'case_studies'
  return 'other'
}

export function trackContactClick(
  event: 'line_click' | 'phone_click' | 'email_click' | 'contact_click',
  source: string,
) {
  if (typeof window === 'undefined') return

  try {
    if (getCookieConsent() !== 'accepted') return
    const { pathname, search, hash } = window.location
    window.gtag?.('event', event, {
      event_category: 'engagement',
      page_path: `${pathname}${search}${hash}`,
      page_type: getPageType(pathname),
      service_name: getServiceName(pathname),
      source,
      cta_position: source,
    })
    window.clarity?.('event', event)
  } catch {
    // Tracking must never block navigation.
  }
}

export function trackLineClick(source: string) {
  trackContactClick('line_click', source)
}

function initGA4() {
  if (analyticsInitialized) return

  window.dataLayer = window.dataLayer ?? []
  window.gtag =
    window.gtag ||
    function gtag() {
      // gtag.js reads queued commands as arguments objects.
      window.dataLayer?.push(arguments)
    }

  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false })

  const scriptId = 'ga4-gtag-script'
  if (!document.getElementById(scriptId)) {
    const script = document.createElement('script')
    script.id = scriptId
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
    document.head.appendChild(script)
  }

  analyticsInitialized = true
}

function initClarity() {
  if (clarityInitialized) return

  window.clarity =
    window.clarity ||
    function clarity(...args: any[]) {
      window.clarity?.q?.push(args)
    }
  window.clarity.q = window.clarity.q ?? []

  if (!document.getElementById('clarity-script')) {
    const script = document.createElement('script')
    script.id = 'clarity-script'
    script.async = true
    script.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`
    document.head.appendChild(script)
  }

  clarityInitialized = true
}

export default function Analytics() {
  const location = useLocation()

  useEffect(() => {
    if (getCookieConsent() === 'accepted') {
      initGA4()
      initClarity()
    }

    function handleConsent() {
      initGA4()
      initClarity()
    }

    window.addEventListener('cookie_consent_accepted', handleConsent)
    return () => window.removeEventListener('cookie_consent_accepted', handleConsent)
  }, [])

  useEffect(() => {
    const pagePath = `${location.pathname}${location.search}${location.hash}`

    if (!analyticsInitialized || lastTrackedPath === pagePath) {
      return
    }

    lastTrackedPath = pagePath

    window.gtag?.('event', 'page_view', {
      page_path: pagePath,
      page_type: getPageType(location.pathname),
      service_name: getServiceName(location.pathname),
      page_location: window.location.href,
      page_title: document.title,
    })

    window.clarity?.('set', 'page_path', pagePath)
    window.clarity?.('set', 'page_title', document.title)
    window.clarity?.('event', 'page_view')
  }, [location.pathname, location.search, location.hash])

  return null
}

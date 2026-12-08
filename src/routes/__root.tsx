import { HeadContent, Scripts, createRootRoute, Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { SiteHeader } from '../components/SiteHeader'
import { SiteFooter } from '../components/SiteFooter'
import appCss from '../styles.css?url'
import katexCss from 'katex/dist/katex.min.css?url'
export const Route = createRootRoute({
  head: () => ({
    meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }, { name: 'theme-color', content: '#0b1423' }],
    links: [{ rel: 'stylesheet', href: appCss }, { rel: 'stylesheet', href: katexCss }, { rel: 'icon', href: '/brand/favicon.svg', type: 'image/svg+xml' }, { rel: 'preload', href: '/fonts/Poppins-Regular.ttf', as: 'font', type: 'font/ttf', crossOrigin: 'anonymous' }, { rel: 'preload', href: '/fonts/Poppins-SemiBold.ttf', as: 'font', type: 'font/ttf', crossOrigin: 'anonymous' }],
  }),
  notFoundComponent: () => <main id="contenido" className="container error-page"><p className="eyebrow">Página no encontrada</p><h1>Aquí todavía no hay una respuesta.</h1><p>La página que buscas no existe o cambió de dirección.</p><Link className="button button-primary" to="/">Volver al inicio</Link></main>,
  errorComponent: () => <main id="contenido" className="container error-page"><h1>No pudimos cargar esta página.</h1><p>Intenta de nuevo en unos momentos o escríbenos si el problema continúa.</p><a className="button button-primary" href="/">Volver al inicio</a></main>,
  shellComponent: RootDocument,
})
function RootDocument({ children }: { children: ReactNode }) {
  return <html lang="es"><head><HeadContent /></head><body><a className="skip-link" href="#contenido">Saltar al contenido</a><SiteHeader />{children}<SiteFooter /><Scripts /></body></html>
}

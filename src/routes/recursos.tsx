import { createFileRoute } from '@tanstack/react-router'
import { LibraryBig } from 'lucide-react'
import { PageIntro } from '../components/PageIntro'
import { pageHead } from '../lib/seo'
import { MathFormula } from '../components/Math'
import { socials } from '../config/academy'
export const Route = createFileRoute('/recursos')({ head: () => pageHead('Recursos gratuitos', 'La futura biblioteca de recursos educativos de matemáticas y física de InfiMath.', '/recursos'), component: () => <main id="contenido" className="container interior-page"><PageIntro label="Para seguir explorando" title="El conocimiento se comparte."><p>Este será el lugar de los recursos educativos gratuitos de InfiMath.</p></PageIntro><section className="empty-state resource-state"><LibraryBig size={35} strokeWidth={1.3} aria-hidden="true" /><span className="quiet-tag">Próximamente</span><h2>Una biblioteca por construir.</h2><p>Todavía no hay materiales publicados. Aquí encontrarás los nuevos recursos cuando estén listos.</p><a href={socials[0].href} target="_blank" rel="noopener noreferrer" className="button button-outline">Visita nuestro canal de YouTube</a><MathFormula className="resource-equation" tex="\sum_{n=1}^{\infty}\frac{1}{n^2}=\frac{\pi^2}{6}" /></section></main> })

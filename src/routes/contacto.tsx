import { createFileRoute } from '@tanstack/react-router'
import { MessageCircle } from 'lucide-react'
import { PageIntro } from '../components/PageIntro'
import { SocialLinks } from '../components/SocialLinks'
import { academy } from '../config/academy'
import { pageHead } from '../lib/seo'
export const Route = createFileRoute('/contacto')({ head: () => pageHead('Contacto', 'Contacta con InfiMath por WhatsApp o encuentra nuestras redes sociales oficiales.', '/contacto'), component: () => <main id="contenido" className="container interior-page"><PageIntro label="Hablemos" title="Toda buena idea empieza conversando."><p>Si tienes una pregunta sobre la academia o quieres seguir las novedades, aquí nos encuentras.</p></PageIntro><section className="contact-feature"><div><MessageCircle size={32} strokeWidth={1.3} aria-hidden="true" /><h2>Escríbenos directamente.</h2><p>WhatsApp · +502 4403 1756</p></div><a href={academy.whatsapp} className="button button-primary" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a></section><section className="contact-social"><p className="eyebrow">La comunidad InfiMath</p><h2>Nos vemos en las redes.</h2><SocialLinks /></section></main> })

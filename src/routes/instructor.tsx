import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../lib/seo'
import { PageIntro } from '../components/PageIntro'
import { Instructor } from '../components/Instructor'
export const Route = createFileRoute('/instructor')({ head: () => pageHead('Tu instructor', 'Conoce a Ricardo Escobar, licenciado en Física Aplicada, investigador en física de partículas y apasionado por la enseñanza.', '/instructor'), component: () => <main id="contenido" className="container interior-page"><PageIntro label="Conoce a tu instructor" title="Ciencia, curiosidad y enseñanza."><p>La experiencia de investigar y resolver problemas, al servicio de aprender juntos.</p></PageIntro><Instructor full /></main> })

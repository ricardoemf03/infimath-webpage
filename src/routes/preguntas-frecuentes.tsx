import { createFileRoute } from '@tanstack/react-router'
import { FAQ } from '../components/FAQ'
import { PageIntro } from '../components/PageIntro'
import { pageHead } from '../lib/seo'
export const Route = createFileRoute('/preguntas-frecuentes')({ head: () => pageHead('Preguntas frecuentes', 'Resuelve tus dudas sobre InfiMath, los cursos, el acceso de alumnos y el contacto.', '/preguntas-frecuentes'), component: () => <main id="contenido" className="container interior-page narrow"><PageIntro label="Preguntas frecuentes" title="Un poco más de claridad."><p>Las respuestas a las dudas más comunes sobre la academia.</p></PageIntro><FAQ /></main> })

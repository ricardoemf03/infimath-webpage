import { createFileRoute, Link } from '@tanstack/react-router'
import { BookOpen } from 'lucide-react'
import { pageHead } from '../lib/seo'
import { readCatalog } from '../lib/catalog.functions'
import { PageIntro } from '../components/PageIntro'
import { MathFormula } from '../components/Math'
export const Route = createFileRoute('/cursos/')({
  head: () => pageHead('Catálogo de cursos', 'Explora el catálogo de prueba de InfiMath. Dos productos de demostración con los datos y precios actuales de Whop, sin compras habilitadas.', '/cursos'),
  loader: () => readCatalog(),
  component: Courses,
})
function Courses() {
  const catalog = Route.useLoaderData()
  return <main id="contenido" className="container interior-page"><PageIntro label="Catálogo de cursos" title="Tu próxima gran idea empieza aquí."><p>Matemáticas y física para seguir preguntando, comprendiendo y descubriendo.</p></PageIntro><div className="catalog-notice" role="note"><strong>Catálogo de prueba</strong><p>Estos productos son una demostración de la academia. Los precios son los configurados en Whop; las inscripciones y los pagos están desactivados en este sitio.</p></div>
    {catalog.courses.length ? <div className="course-grid">{catalog.courses.map((course) => <article className="course-card" key={course.id}><span className="quiet-tag">Producto de prueba</span>{course.image && <img className="course-image" src={course.image} alt={course.title} loading="lazy" width="640" height="360" />}<h2>{course.title}</h2><p>{course.headline}</p>{course.price && <span className="course-price">{course.price} · {course.billing}</span>}<Link to="/cursos/$cursoId" params={{ cursoId: course.id }} className="button button-outline">Ver el curso</Link></article>)}</div> : <div className="catalog-empty"><section className="empty-state"><BookOpen size={34} strokeWidth={1.3} aria-hidden="true" /><span className="quiet-tag">{catalog.state === 'unavailable' ? 'Consulta no disponible' : 'Próximamente'}</span><h2>{catalog.state === 'unavailable' ? 'No pudimos cargar los cursos.' : 'Estamos construyendo el siguiente paso.'}</h2><p>{catalog.state === 'unavailable' ? 'Inténtalo de nuevo más tarde. Si necesitas ayuda, puedes escribirnos directamente.' : 'La oferta académica todavía no está disponible. Cuando publiquemos los cursos, aquí podrás conocer su descripción, temario y precio.'}</p><Link to="/contacto" className="button button-outline">Contactar a InfiMath</Link></section><aside className="catalog-aside"><MathFormula tex="\frac{d}{dx}x^n=nx^{n-1}" /><p>Aprender empieza por querer entender.</p></aside></div>}
  </main>
}

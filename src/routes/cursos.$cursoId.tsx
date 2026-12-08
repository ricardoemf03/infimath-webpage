import { createFileRoute, notFound, Link } from '@tanstack/react-router'
import { readCatalog } from '../lib/catalog.functions'
import { pageHead } from '../lib/seo'
import { PageIntro } from '../components/PageIntro'
export const Route = createFileRoute('/cursos/$cursoId')({
  loader: async ({ params }) => {
    const catalog = await readCatalog()
    const course = catalog.courses.find((item) => item.id === params.cursoId)
    if (!course) throw notFound()
    return course
  },
  head: ({ loaderData }) => loaderData ? pageHead(loaderData.title, loaderData.headline ?? 'Curso de InfiMath', '/cursos/' + loaderData.id) : pageHead('Curso no disponible', 'Este curso todavía no está disponible.', '/cursos'),
  component: CourseDetail,
})
function CourseDetail() {
  const course = Route.useLoaderData()
  return <main id="contenido" className="container interior-page"><PageIntro label="Producto de prueba" title={course.title}><p>{course.headline}</p></PageIntro><div className="course-detail"><div><section><h2>Descripción en Whop</h2><p className="course-description">{course.description ?? 'La descripción de este curso se publicará próximamente.'}</p></section><section className="course-curriculum"><h2>Temario</h2>{course.curriculum.length ? <ol>{course.curriculum.map((item) => <li key={item}>{item}</li>)}</ol> : <p className="course-description">El temario detallado todavía no ha sido publicado.</p>}</section></div><aside className="course-buy"><span className="quiet-tag">Solo demostración</span><h2>Producto de prueba</h2><p>Precio configurado en Whop:</p>{course.price && <span className="course-price">{course.price}</span>}<p>{course.billing}</p><p>Este producto forma parte de una prueba. Las inscripciones y los pagos están desactivados en este sitio.</p><Link to="/contacto" className="button button-outline">Consultar a InfiMath</Link></aside></div></main>
}

import { createFileRoute, Link } from '@tanstack/react-router'
import { BookOpen, MessageCircle } from 'lucide-react'
import { pageHead } from '../lib/seo'
import { academy } from '../config/academy'
import { MathFormula } from '../components/Math'
import { LogoMotion } from '../components/LogoMotion'
import { Instructor } from '../components/Instructor'
import { FAQ } from '../components/FAQ'
export const Route = createFileRoute('/')({
  head: () => pageHead('Academia de matemáticas y física', 'InfiMath: un espacio para comprender las matemáticas y la física. Con Ricardo Escobar, licenciado en Física Aplicada.'),
  component: Home,
})
function Home() {
  return <main id="contenido">
    <section className="container hero">
      <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" />¡Academia de matemáticas!</p>
        <h1>Entiende las ideas.<br />Descubre lo <span>extraordinario.</span></h1>
        <p className="hero-description">Las matemáticas y la física tienen mucho que contarte. Un espacio para ir más allá de las fórmulas y descubrir el porqué de cada respuesta.</p>
        <div className="hero-actions"><Link to="/cursos" className="button button-primary">Explorar la academia</Link><Link to="/instructor" className="text-link">Conoce a tu instructor</Link></div>
        <p className="hero-note">De las primeras preguntas a los grandes desafíos.</p>
      </div>
      <LogoMotion />
    </section>
    <div className="subject-band"><div className="container"><span>Matemáticas</span><MathFormula tex="x^2+y^2=r^2" /><span>Física</span><MathFormula tex="F=ma" /><span>Curiosidad sin límites</span><MathFormula tex="\infty" /></div></div>
    <section className="container section academy-section"><div><p className="eyebrow">Nuestra forma de aprender</p><h2>Todo empieza<br />con un <span className="accent">porqué.</span></h2><p className="section-description">Una ecuación tiene más sentido cuando puedes ver la idea que la sostiene. Esa es la mirada que queremos compartir en InfiMath.</p><div className="equation-note"><MathFormula tex="\int_a^b f'(x)\,dx=f(b)-f(a)" /><span>Conectar ideas. Encontrar sentido.</span></div></div>
      <div className="principles"><article><span className="principle-symbol" aria-hidden="true">∴</span><div><h3>Comprender para avanzar</h3><p>Partir de las bases, hacer preguntas y construir el razonamiento detrás de cada concepto.</p></div></article><article><span className="principle-symbol" aria-hidden="true">ƒ</span><div><h3>Conectar con el mundo</h3><p>Explorar cómo las matemáticas describen fenómenos y cómo la física nos ayuda a entenderlos.</p></div></article><article><span className="principle-symbol" aria-hidden="true">∞</span><div><h3>Mantener la curiosidad</h3><p>Dar espacio a la exploración, a los distintos caminos y a la satisfacción de encontrar una respuesta.</p></div></article></div>
    </section>
    <section className="surface section"><div className="container upcoming-layout"><div><p className="eyebrow">El siguiente capítulo</p><h2>Estamos preparando<br />lo que viene.</h2><p className="section-description">Explora dos productos de prueba y conoce cómo será la academia. El catálogo es una demostración; las inscripciones aún no están abiertas.</p><Link className="button button-outline" to="/cursos">Conocer el catálogo</Link></div><div className="upcoming-visual"><MathFormula tex="\lim_{x\to 0}\frac{\sin x}{x}=1" /><div><span className="quiet-tag">Catálogo de prueba</span><h3>Un vistazo a lo que viene.</h3><p>Los productos de demostración muestran sus datos actuales de Whop. Las compras están desactivadas en este sitio.</p><a className="text-link" href="https://www.instagram.com/infimathh/" target="_blank" rel="noopener noreferrer">Sigue las novedades en Instagram</a></div></div></div></section>
    <section className="container section"><Instructor /></section>
    <section className="student-band"><div className="container student-band-inner"><div className="student-band-title"><BookOpen size={27} strokeWidth={1.4} aria-hidden="true" /><div><h2>Tu aprendizaje, en un solo lugar.</h2><p>¿Ya eres alumno? Accede a los cursos que compraste en Whop.</p></div></div><Link to="/alumnos" className="button button-primary">Ir a mis cursos</Link></div></section>
    <section className="container section faq-section"><div><p className="eyebrow">Antes de empezar</p><h2>Resolvamos<br />tus dudas.</h2><Link to="/preguntas-frecuentes" className="text-link">Todas las preguntas frecuentes</Link></div><FAQ limit={4} /></section>
    <section className="container final-contact"><div><p className="eyebrow">Sigamos la conversación</p><h2>Una pregunta puede<br />ser un gran comienzo.</h2></div><a href={academy.whatsapp} className="button button-primary" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />Escríbenos por WhatsApp</a></section>
  </main>
}

import { academy } from '../config/academy'
import { MathFormula } from './Math'
export function Instructor({ full = false }: { full?: boolean }) {
  return <div className="instructor-layout"><div className="instructor-art" aria-hidden="true">
    <span className="instructor-art-label">De la ciencia al aula</span>
    <svg viewBox="0 0 400 320" fill="none"><circle cx="200" cy="160" r="107" /><circle cx="200" cy="160" r="77" strokeDasharray="4 7" /><path d="M44 160h312M200 22v276M122 258 278 62M103 84l194 152M160 45l80 230" /><circle cx="200" cy="160" r="7" className="collision-point" /><path className="particle-path" d="M200 160c30-52 68-26 79-77M200 160c-42 20-42 63-97 76M200 160c42 43 101 25 119 85" /></svg>
    <MathFormula tex="i\hbar\frac{\partial}{\partial t}\Psi=\hat{H}\Psi" />
    <span className="instructor-art-note">La curiosidad es el punto de partida.</span>
  </div><div className="instructor-copy"><p className="eyebrow">Tu instructor</p><h2>Ricardo Escobar<span>{academy.instructor.degree}</span></h2><p>{academy.instructor.bio}</p>
    <div className="instructor-fields"><span>Física de partículas · CERN</span><span>Física médica · Guatemala</span><span>Enseñanza · Matemáticas y física</span></div>
    {full && <p>En InfiMath quiero compartir esa forma de mirar los problemas: empezar por las preguntas, construir las ideas y encontrar las conexiones que les dan sentido.</p>}
  </div></div>
}

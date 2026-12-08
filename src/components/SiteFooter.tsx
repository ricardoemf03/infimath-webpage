import { Link } from '@tanstack/react-router'
import { SocialLinks } from './SocialLinks'
export function SiteFooter() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-main"><div><Link to="/" className="brand"><img src="/brand/logo.svg" alt="" width="25" height="33" /><span>InfiMath</span></Link><p>¡Academia de matemáticas!<br />Una idea. Infinitas posibilidades.</p></div>
    <nav aria-label="Enlaces del pie de página"><Link to="/cursos">Cursos</Link><Link to="/instructor">Tu instructor</Link><Link to="/recursos">Recursos gratuitos</Link><Link to="/preguntas-frecuentes">Preguntas frecuentes</Link><Link to="/contacto">Contacto</Link><Link to="/alumnos">Mis cursos</Link></nav>
    <div><p className="footer-label">Sigamos aprendiendo</p><SocialLinks compact /></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} InfiMath. Todos los derechos reservados.</span><span>Desde Guatemala, para aprender sin fronteras.</span></div>
  </div></footer>
}

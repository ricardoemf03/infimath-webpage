import { Link, useLocation } from '@tanstack/react-router'
import { Menu, X, BookOpen } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
const nav = [
  { to: '/cursos', label: 'Cursos' },
  { to: '/instructor', label: 'Tu instructor' },
  { to: '/recursos', label: 'Recursos' },
  { to: '/contacto', label: 'Contacto' },
] as const
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const path = useLocation({ select: (l) => l.pathname })
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    function escape(e: KeyboardEvent) { if (e.key === 'Escape' && open) { setOpen(false); menu.current?.focus() } }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [open])
  return <header className="site-header">
    <div className="container header-inner">
      <Link to="/" className="brand" aria-label="InfiMath, inicio"><img src="/brand/logo.svg" width="27" height="35" alt="" /><span>InfiMath<span className="brand-subtitle">Academia de matemáticas</span></span></Link>
      <nav className={'main-nav ' + (open ? 'is-open' : '')} id="main-navigation" aria-label="Navegación principal">
        {nav.map((item) => <Link key={item.to} to={item.to} activeProps={{ className: 'active', 'aria-current': 'page' }}>{item.label}</Link>)}
        <Link to="/alumnos" className="button nav-student"><BookOpen size={16} aria-hidden="true" />Mis cursos</Link>
      </nav>
      <button ref={menu} className="menu-toggle" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
  </header>
}

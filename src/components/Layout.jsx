import { useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { HORAIRES } from '../data'
import { immediat } from '../immediat'
import { useApparition } from '../useApparition'
import { usePrechargement } from '../usePrechargement'

export default function Layout() {
  useApparition(useLocation().pathname)
  usePrechargement()
  const [ouvert, setOuvert] = useState(false)
  const fermer = () => setOuvert(false)
  return (
    <>
      <ScrollRestoration />
      <a className="skip" href="#contenu">Aller au contenu</a>
      <header className="header">
        <div className="wrap header-in">
          <Link to="/" className="logo" onClick={fermer}>Fleur de Sel</Link>
          <button className="burger" aria-expanded={ouvert} aria-controls="nav" aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} {...immediat(() => setOuvert((o) => !o))}>
            {ouvert ? <X /> : <Menu />}
          </button>
          <nav id="nav" className={ouvert ? 'nav open' : 'nav'}>
            <NavLink to="/carte" onClick={fermer}>La carte</NavLink>
            <Link to="/#venir" onClick={fermer}>Venir</Link>
            <Link to="/reservation" className="btn" onClick={fermer}>Réserver</Link>
          </nav>
        </div>
      </header>
      <main id="contenu"><Outlet /></main>
      <footer className="footer">
        <div className="wrap footer-in">
          <p className="footer-mot">Prenez soin de vous.<br />À très vite.</p>
          <dl className="hours">
            {HORAIRES.map(([j, h]) => <div key={j}><dt>{j}</dt><dd>{h}</dd></div>)}
          </dl>
        </div>
        <div className="wrap footer-legal">
          <span>Site fictif, réalisé pour un portfolio. Le café, les prix et les coordonnées sont inventés.</span>
          <Link to="/mentions-legales">Mentions légales</Link>
          <a href="https://pedro-akpaoka.vercel.app">Voir le portfolio</a>
        </div>
      </footer>
    </>
  )
}

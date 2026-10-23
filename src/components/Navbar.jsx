import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Notre philosophie', href: '/#philosophie' },
  { label: 'La carte', href: '/carte' },
  { label: 'Galerie', href: '/#galerie' },
  { label: 'Nous trouver', href: '/#nous-trouver' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ferme le menu mobile lors du changement de route
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleAnchorClick = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const id = href.replace('/#', '');
      if (location.pathname !== '/') {
        window.location.href = href;
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      setMenuOpen(false);
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(245, 240, 232, 0.97)' : 'rgba(245, 240, 232, 0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 12px rgba(44, 36, 32, 0.06)' : 'none',
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          aria-label="Fleur de Sel - Accueil"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="opacity-60">
            <path
              d="M12 2C8 2 4 5 4 9c0 5 8 13 8 13s8-8 8-13c0-4-4-7-8-7z"
              stroke="var(--color-sage)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M12 6c0 0-3 2-3 5s3 5 3 5"
              stroke="var(--color-sage)"
              strokeWidth="1.2"
              fill="none"
            />
          </svg>
          <span
            className="text-xl tracking-wide"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500,
              color: 'var(--color-text)',
            }}
          >
            Fleur de Sel
          </span>
        </Link>

        {/* Liens desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              {link.href.startsWith('/#') ? (
                <a
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="text-sm tracking-wide transition-colors duration-200 hover:opacity-100"
                  style={{
                    color: 'var(--color-text-muted)',
                    fontWeight: 300,
                    letterSpacing: '0.02em',
                  }}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  to={link.href}
                  className="text-sm tracking-wide transition-colors duration-200 hover:opacity-100"
                  style={{
                    color:
                      location.pathname === link.href
                        ? 'var(--color-text)'
                        : 'var(--color-text-muted)',
                    fontWeight: location.pathname === link.href ? 400 : 300,
                    letterSpacing: '0.02em',
                  }}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <div className="hidden md:block">
          <a
            href="/#reservation"
            onClick={(e) => handleAnchorClick(e, '/#reservation')}
            className="px-5 py-2 rounded-full text-sm font-normal transition-all duration-200 hover:opacity-90"
            style={{
              backgroundColor: 'var(--color-sage)',
              color: '#fff',
              fontFamily: "'Jost', sans-serif",
              fontWeight: 400,
              letterSpacing: '0.03em',
            }}
          >
            Réserver une table
          </a>
        </div>

        {/* Burger mobile */}
        <button
          className="md:hidden p-2 rounded-lg transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          style={{ color: 'var(--color-text)' }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? '420px' : '0',
          backgroundColor: 'rgba(245, 240, 232, 0.98)',
          borderTop: menuOpen ? '1px solid var(--color-border)' : 'none',
        }}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              {link.href.startsWith('/#') ? (
                <a
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="block text-base py-1 transition-colors"
                  style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  to={link.href}
                  className="block text-base py-1"
                  style={{ color: 'var(--color-text)', fontWeight: 300 }}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
          <li className="pt-2">
            <a
              href="/#reservation"
              onClick={(e) => handleAnchorClick(e, '/#reservation')}
              className="inline-block px-5 py-2.5 rounded-full text-sm transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--color-sage)',
                color: '#fff',
                fontWeight: 400,
              }}
            >
              Réserver une table
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

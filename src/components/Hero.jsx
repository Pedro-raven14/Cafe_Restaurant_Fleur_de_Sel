import { Link } from 'react-router-dom';
import { Sun } from 'lucide-react';
import heroImg from '../assets/hero.jpg';

export default function Hero() {
  const handleReserverClick = (e) => {
    e.preventDefault();
    const el = document.getElementById('reservation');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ backgroundColor: 'var(--color-cream)' }}>
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center pt-24 pb-12 md:pt-16">

        {/* Contenu gauche */}
        <div className="order-2 md:order-1 flex flex-col gap-6">

          {/* Indicateur ville */}
          <div className="flex items-center gap-3">
            <Sun size={18} strokeWidth={1.5} style={{ color: 'var(--color-sand)' }} />
            <span
              className="text-xs tracking-[0.18em] uppercase"
              style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}
            >
              Annecy &nbsp;·&nbsp; Depuis 2019
            </span>
          </div>

          {/* Titre principal */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl leading-tight"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              color: 'var(--color-text)',
            }}
          >
            Un moment
            <br />
            <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--color-brown)' }}>
              pour soi
            </em>
          </h1>

          {/* Sous-titre descriptif */}
          <div className="flex flex-col gap-2">
            <p
              className="text-sm tracking-wide"
              style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
            >
              Café &nbsp;•&nbsp; Brunch &nbsp;•&nbsp; Cuisine végétale de saison &mdash; Annecy
            </p>
            <p
              className="text-lg italic"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                color: 'var(--color-text)',
              }}
            >
              Prenez le temps. Ici, tout est fait avec douceur.
            </p>
          </div>

          {/* Boutons CTA */}
          <div className="flex flex-wrap gap-3 mt-2">
            <Link
              to="/carte"
              className="px-6 py-3 rounded-full text-sm font-normal transition-all duration-200 hover:opacity-90"
              style={{
                backgroundColor: 'var(--color-sage)',
                color: '#fff',
                fontFamily: "'Jost', sans-serif",
                fontWeight: 400,
              }}
            >
              Voir la carte
            </Link>
            <a
              href="#reservation"
              onClick={handleReserverClick}
              className="px-6 py-3 rounded-full text-sm transition-all duration-200 hover:bg-opacity-80"
              style={{
                border: '1px solid var(--color-text)',
                color: 'var(--color-text)',
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                backgroundColor: 'transparent',
              }}
            >
              Réserver
            </a>
          </div>
        </div>

        {/* Image droite */}
        <div className="order-1 md:order-2 relative">
          <div
            className="relative overflow-hidden"
            style={{ borderRadius: '2px 80px 2px 80px' }}
          >
            <img
              src={heroImg}
              alt="Brunch végétal fait maison au café Fleur de Sel à Annecy"
              className="w-full object-cover"
              style={{ height: '480px', maxHeight: '60vh' }}
            />
            {/* Overlay léger */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, rgba(245,240,232,0.15) 0%, transparent 60%)' }}
            />
          </div>
        </div>
      </div>

      {/* Fond décoratif */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--color-cream) 0%, transparent 100%)' }}
      />
    </section>
  );
}

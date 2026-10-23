import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function MentionsLegales() {
  return (
    <div
      className="min-h-screen pt-24 pb-16"
      style={{ backgroundColor: 'var(--color-cream)' }}
    >
      <div className="max-w-2xl mx-auto px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm mb-10 transition-opacity hover:opacity-70"
          style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          Retour à l'accueil
        </Link>

        <h1
          className="text-4xl md:text-5xl mb-10"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 400,
            color: 'var(--color-text)',
          }}
        >
          Mentions légales
        </h1>

        <div
          className="flex flex-col gap-8 text-sm leading-relaxed"
          style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
        >
          <section>
            <h2
              className="text-lg mb-3"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                color: 'var(--color-text)',
              }}
            >
              Éditeur du site
            </h2>
            <p>Café Fleur de Sel</p>
            <p>8 rue Sainte-Claire, 74000 Annecy</p>
            <p>Forme juridique : Entreprise individuelle (fictive)</p>
            <p>SIRET : 000 000 000 00000 (fictif)</p>
          </section>

          <section>
            <h2
              className="text-lg mb-3"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                color: 'var(--color-text)',
              }}
            >
              Hébergement
            </h2>
            <p>Ce site est hébergé par un prestataire tiers. Les coordonnées de l'hébergeur sont disponibles sur demande.</p>
          </section>

          <section>
            <h2
              className="text-lg mb-3"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                color: 'var(--color-text)',
              }}
            >
              Propriété intellectuelle
            </h2>
            <p>
              L'ensemble des contenus présents sur ce site (textes, images, logos, design) sont la propriété exclusive de Café Fleur de Sel ou de leurs auteurs respectifs. Toute reproduction, même partielle, est interdite sans autorisation préalable.
            </p>
          </section>

          <section>
            <h2
              className="text-lg mb-3"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                color: 'var(--color-text)',
              }}
            >
              Responsabilité
            </h2>
            <p>
              Ce site est un projet fictif réalisé à des fins de démonstration. Les informations présentées (adresse, horaires, menu) sont fictives et ne constituent pas une offre commerciale réelle.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

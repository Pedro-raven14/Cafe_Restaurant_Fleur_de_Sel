import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Confidentialite() {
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
          Politique de confidentialité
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
              Données collectées
            </h2>
            <p>
              Dans le cadre des formulaires de réservation et de newsletter, nous collectons uniquement les données nécessaires : nom, adresse email, numéro de téléphone et préférences de réservation.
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
              Utilisation des données
            </h2>
            <p>
              Les données collectées sont utilisées uniquement pour traiter vos réservations et vous envoyer nos actualités si vous y avez consenti. Elles ne sont jamais revendues à des tiers.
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
              Vos droits (RGPD)
            </h2>
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour toute demande, contactez-nous à l'adresse de l'établissement.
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
              Cookies
            </h2>
            <p>
              Ce site n'utilise pas de cookies de traçage ou publicitaires. Les seuls cookies présents sont techniques et nécessaires au bon fonctionnement du site.
            </p>
          </section>

          <p className="text-xs italic" style={{ opacity: 0.7 }}>
            Ce site est un projet fictif réalisé à des fins de démonstration.
          </p>
        </div>
      </div>
    </div>
  );
}

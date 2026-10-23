import { MapPin, Clock } from 'lucide-react';

const horaires = [
  { jours: 'Mardi – Vendredi', heures: '8h – 17h' },
  { jours: 'Samedi – Dimanche', heures: '9h – 18h' },
  { jours: 'Lundi', heures: 'Fermé' },
];

export default function NousTrouver() {
  return (
    <section
      id="nous-trouver"
      className="py-24 md:py-32"
      style={{ backgroundColor: 'var(--color-cream)' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Label */}
        <p
          className="text-xs tracking-[0.2em] uppercase mb-4"
          style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}
        >
          Nous trouver
        </p>

        {/* Layout 2 colonnes */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">

          {/* Colonne gauche : infos */}
          <div className="flex flex-col gap-8">
            <h2
              className="text-4xl md:text-5xl leading-tight"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                color: 'var(--color-text)',
              }}
            >
              Venez vous poser
            </h2>

            {/* Adresse */}
            <div className="flex items-start gap-3">
              <MapPin
                size={18}
                strokeWidth={1.5}
                style={{ color: 'var(--color-sage)', marginTop: '3px', flexShrink: 0 }}
              />
              <p
                className="text-base"
                style={{ color: 'var(--color-text)', fontWeight: 300 }}
              >
                8 rue Sainte-Claire, 74000 Annecy
              </p>
            </div>

            {/* Horaires */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 mb-1">
                <Clock
                  size={16}
                  strokeWidth={1.5}
                  style={{ color: 'var(--color-text-muted)' }}
                />
                <span
                  className="text-sm"
                  style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}
                >
                  Horaires
                </span>
              </div>
              {horaires.map(({ jours, heures }) => (
                <div
                  key={jours}
                  className="flex justify-between items-center py-3"
                  style={{ borderBottom: '1px solid var(--color-border)' }}
                >
                  <span
                    className="text-sm"
                    style={{ color: 'var(--color-text)', fontWeight: 300 }}
                  >
                    {jours}
                  </span>
                  <span
                    className="text-sm"
                    style={{
                      color: heures === 'Fermé' ? 'var(--color-text-muted)' : 'var(--color-text)',
                      fontWeight: heures === 'Fermé' ? 300 : 400,
                      fontStyle: heures === 'Fermé' ? 'italic' : 'normal',
                    }}
                  >
                    {heures}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Colonne droite : carte OpenStreetMap via iframe */}
          <div
            className="overflow-hidden"
            style={{
              borderRadius: '16px',
              border: '1px solid var(--color-border)',
              height: '380px',
            }}
          >
            <iframe
              title="Carte Fleur de Sel Annecy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=6.117,45.898,6.127,45.905&layer=mapnik&marker=45.9012,6.1219"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Plan d'accès au restaurant Fleur de Sel, 8 rue Sainte-Claire, Annecy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

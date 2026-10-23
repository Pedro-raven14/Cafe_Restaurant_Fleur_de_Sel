import { Leaf, Heart, Sparkles } from 'lucide-react';

const valeurs = [
  { icon: Leaf, label: 'Végétal' },
  { icon: Heart, label: 'Fait maison' },
  { icon: Sparkles, label: 'De saison' },
];

export default function Philosophie() {
  return (
    <section
      id="philosophie"
      className="py-24 md:py-32"
      style={{ backgroundColor: 'var(--color-cream)' }}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">

        {/* Icône décorative */}
        <div className="flex justify-center mb-8">
          <Leaf
            size={28}
            strokeWidth={1.2}
            style={{ color: 'var(--color-sand)' }}
          />
        </div>

        {/* Titre */}
        <h2
          className="text-4xl md:text-5xl lg:text-6xl mb-8"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 400,
            color: 'var(--color-text)',
          }}
        >
          Manger simplement,{' '}
          <em
            style={{
              fontStyle: 'italic',
              fontWeight: 300,
              color: 'var(--color-brown)',
            }}
          >
            avec amour
          </em>
        </h2>

        {/* Texte */}
        <p
          className="text-base md:text-lg leading-relaxed mb-12"
          style={{ color: 'var(--color-text-muted)', fontWeight: 300, lineHeight: 1.9 }}
        >
          Chez Fleur de Sel, nous croyons aux choses simples. Aux produits de saison, aux
          recettes de famille, aux longues pauses. Chaque matin, nous préparons nos
          pâtisseries, nos pains et nos plats avec des produits locaux et de saison. Rien de
          compliqué &mdash; juste du bon, du frais, et beaucoup de douceur.
        </p>

        {/* Tags valeurs */}
        <div className="flex flex-wrap justify-center gap-3">
          {valeurs.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full"
              style={{
                backgroundColor: 'var(--color-cream-dark)',
                border: '1px solid var(--color-border)',
              }}
            >
              <Icon size={15} strokeWidth={1.5} style={{ color: 'var(--color-sage)' }} />
              <span
                className="text-sm"
                style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

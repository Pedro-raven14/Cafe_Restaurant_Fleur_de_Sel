import g1 from '../assets/g1.jpg';
import g2 from '../assets/g2.jpg';
import g3 from '../assets/g3.jpg';
import g4 from '../assets/g4.jpg';
import g5 from '../assets/g5.jpg';
import g6 from '../assets/g6.jpg';

const images = [
  { src: g1, alt: "Intérieur lumineux du café Fleur de Sel" },
  { src: g2, alt: "Matcha latte dans une tasse en céramique avec un croissant" },
  { src: g3, alt: "Assortiment de pâtisseries maison aux fruits" },
  { src: g4, alt: "Salle du restaurant avec tables en bois naturel" },
  { src: g5, alt: "Bowl végétal coloré avec légumes de saison" },
  { src: g6, alt: "Décoration végétale et vases en céramique" },
];

export default function Galerie() {
  return (
    <section
      id="galerie"
      className="py-24 md:py-32"
      style={{ backgroundColor: 'var(--color-cream)' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-12">
          <p
            className="text-xs tracking-[0.2em] uppercase mb-3"
            style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}
          >
            Galerie
          </p>
          <h2
            className="text-4xl md:text-5xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              color: 'var(--color-text)',
            }}
          >
            La lumière du matin
          </h2>
        </div>

        {/* Grille d'images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className="overflow-hidden group"
              style={{ borderRadius: '16px', aspectRatio: '4/3' }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

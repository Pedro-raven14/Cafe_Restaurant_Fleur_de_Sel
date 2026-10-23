import { ArrowRight, Camera } from 'lucide-react';
import g2 from '../assets/g2.jpg';
import g3 from '../assets/g3.jpg';
import g4 from '../assets/g4.jpg';
import g5 from '../assets/g5.jpg';

const moments = [
  { src: g2, alt: "Moment café du matin" },
  { src: g3, alt: "Pâtisseries du jour" },
  { src: g5, alt: "Brunch du week-end" },
  { src: g4, alt: "Notre espace végétal" },
];

export default function InstagramSection() {
  return (
    <section
      className="py-24 md:py-32"
      style={{ backgroundColor: 'var(--color-cream)' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <p
            className="text-sm mb-2"
            style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
          >
            @fleurdesel.annecy
          </p>
          <h2
            className="text-4xl md:text-5xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              color: 'var(--color-text)',
            }}
          >
            Petits moments
          </h2>
        </div>

        {/* Photos en cercles */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          {moments.map((img, i) => (
            <div
              key={i}
              className="overflow-hidden flex-shrink-0"
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                border: '3px solid var(--color-cream-dark)',
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Lien Instagram */}
        <div className="flex justify-center">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
            style={{
              color: 'var(--color-text-muted)',
              fontWeight: 300,
              fontFamily: "'Jost', sans-serif",
            }}
          >
            <Camera size={16} strokeWidth={1.5} />
            Nous suivre sur Instagram
            <ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}

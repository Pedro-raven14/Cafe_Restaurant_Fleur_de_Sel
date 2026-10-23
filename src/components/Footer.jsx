import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Music, Mail } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [inscrit, setInscrit] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email) setInscrit(true);
  };

  return (
    <footer
      className="py-16 md:py-20"
      style={{
        backgroundColor: 'var(--color-cream)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="max-w-2xl mx-auto px-6 text-center">

        {/* Logo */}
        <div className="flex flex-col items-center gap-2 mb-6">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="opacity-50">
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
            className="text-2xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500,
              color: 'var(--color-text)',
            }}
          >
            Fleur de Sel
          </span>
        </div>

        {/* Slogan */}
        <p
          className="text-base italic mb-10"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            color: 'var(--color-text-muted)',
          }}
        >
          Prenez soin de vous. À très vite.
        </p>

        {/* Newsletter */}
        <div className="mb-10">
          <p
            className="text-sm mb-4"
            style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
          >
            Nos nouveautés de saison
          </p>
          {inscrit ? (
            <p
              className="text-sm italic"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: 'var(--color-sage)',
                fontWeight: 400,
              }}
            >
              Merci, vous êtes bien inscrit.
            </p>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto"
            >
              <div className="flex-1 relative">
                <Mail
                  size={15}
                  strokeWidth={1.5}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-text-muted)' }}
                />
                <input
                  type="email"
                  placeholder="Votre email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm"
                  style={{
                    border: '1px solid var(--color-border)',
                    backgroundColor: '#fff',
                    color: 'var(--color-text)',
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 300,
                    outline: 'none',
                  }}
                  aria-label="Votre adresse email pour la newsletter"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--color-sage)',
                  color: '#fff',
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 400,
                }}
              >
                S'inscrire
              </button>
            </form>
          )}
        </div>

        {/* Réseaux sociaux */}
        <div className="flex justify-center gap-4 mb-10">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
            style={{
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
            aria-label="Instagram"
          >
            <Camera size={16} strokeWidth={1.5} />
          </a>
          <a
            href="https://www.tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
            style={{
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
            aria-label="TikTok"
          >
            <Music size={16} strokeWidth={1.5} />
          </a>
        </div>

        {/* Liens légaux */}
        <div className="flex flex-wrap justify-center gap-6 mb-6">
          <Link
            to="/mentions-legales"
            className="text-xs transition-opacity hover:opacity-70"
            style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
          >
            Mentions légales
          </Link>
          <Link
            to="/confidentialite"
            className="text-xs transition-opacity hover:opacity-70"
            style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
          >
            Confidentialité
          </Link>
        </div>

        {/* Copyright */}
        <p
          className="text-xs"
          style={{ color: 'var(--color-text-muted)', fontWeight: 300, opacity: 0.7 }}
        >
          &copy; 2025 Fleur de Sel &nbsp;&middot;&nbsp; Fait avec douceur à Annecy
        </p>
      </div>
    </footer>
  );
}

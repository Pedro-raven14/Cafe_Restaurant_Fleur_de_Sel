import { useState } from 'react';
import { Bell } from 'lucide-react';

const initialForm = {
  nom: '',
  email: '',
  telephone: '',
  personnes: '2',
  date: '',
  heure: '',
  message: '',
};

export default function Reservation() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nom || !form.email || !form.date || !form.heure) {
      setError('Merci de renseigner tous les champs obligatoires.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const inputStyle = {
    backgroundColor: '#fff',
    border: '1px solid var(--color-border)',
    borderRadius: '999px',
    padding: '12px 20px',
    fontSize: '0.875rem',
    color: 'var(--color-text)',
    fontFamily: "'Jost', sans-serif",
    fontWeight: 300,
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  const labelStyle = {
    fontSize: '0.8rem',
    color: 'var(--color-brown-light)',
    fontWeight: 400,
    marginBottom: '6px',
    display: 'block',
    letterSpacing: '0.02em',
  };

  return (
    <section
      id="reservation"
      className="py-24 md:py-32"
      style={{ backgroundColor: 'var(--color-cream-dark)' }}
    >
      <div className="max-w-2xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-5xl mb-3"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              color: 'var(--color-text)',
            }}
          >
            Réservez votre table
          </h2>
          <p
            className="text-base italic"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'var(--color-text-muted)',
              fontWeight: 300,
            }}
          >
            Un petit message, et on s'occupe du reste.
          </p>
        </div>

        {/* Formulaire */}
        <div
          className="p-8 md:p-10"
          style={{
            backgroundColor: 'rgba(255,255,255,0.7)',
            borderRadius: '24px',
            border: '1px solid var(--color-border)',
            backdropFilter: 'blur(4px)',
          }}
        >
          {submitted ? (
            <div className="text-center py-8">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ backgroundColor: 'rgba(122,140,110,0.15)' }}
              >
                <Bell size={24} strokeWidth={1.5} style={{ color: 'var(--color-sage)' }} />
              </div>
              <h3
                className="text-2xl mb-3"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400,
                  color: 'var(--color-text)',
                }}
              >
                Demande envoyée
              </h3>
              <p
                className="text-sm"
                style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
              >
                Nous vous confirmons par email sous 24h. À très vite !
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm underline"
                style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
              >
                Faire une autre réservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Nom + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="nom" style={labelStyle}>Nom *</label>
                  <input
                    id="nom"
                    name="nom"
                    type="text"
                    placeholder="Votre nom"
                    value={form.nom}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="email" style={labelStyle}>Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="vous@exemple.fr"
                    value={form.email}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Téléphone + Personnes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="telephone" style={labelStyle}>Téléphone</label>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    placeholder="06 00 00 00 00"
                    value={form.telephone}
                    onChange={handleChange}
                    style={inputStyle}
                    autoComplete="tel"
                  />
                </div>
                <div>
                  <label htmlFor="personnes" style={labelStyle}>Nombre de personnes</label>
                  <input
                    id="personnes"
                    name="personnes"
                    type="number"
                    min="1"
                    max="20"
                    placeholder="2"
                    value={form.personnes}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Date + Heure */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="date" style={labelStyle}>Date *</label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="heure" style={labelStyle}>Heure *</label>
                  <input
                    id="heure"
                    name="heure"
                    type="time"
                    value={form.heure}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                  />
                </div>
              </div>

              {/* Message d'erreur */}
              {error && (
                <p
                  className="text-sm mb-4 text-center"
                  style={{ color: '#c0392b', fontWeight: 300 }}
                  role="alert"
                >
                  {error}
                </p>
              )}

              {/* Bouton submit */}
              <div className="flex flex-col items-center gap-3">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-full text-sm transition-all duration-200 hover:opacity-90 w-full sm:w-auto"
                  style={{
                    backgroundColor: 'var(--color-sage)',
                    color: '#fff',
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 400,
                  }}
                >
                  Envoyer ma demande
                </button>
                <p
                  className="text-xs flex items-center gap-1.5"
                  style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
                >
                  <Bell size={13} strokeWidth={1.5} />
                  Nous vous confirmons par email sous 24h
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

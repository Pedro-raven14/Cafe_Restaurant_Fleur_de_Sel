import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, ArrowRight } from 'lucide-react';

const menu = {
  Brunch: [
    { nom: 'Tartine avocat & radis', description: 'Pain au levain, graines torréfiées', prix: '9€' },
    { nom: 'Pancakes moelleux', description: "Sirop d'érable, fruits rouges", prix: '11€' },
    { nom: 'Granola maison', description: 'Yaourt végétal, compotée de saison', prix: '8€' },
    { nom: 'Café latte', description: "Lait d'avoine, cannelle", prix: '4,50€' },
  ],
  Déjeuner: [
    { nom: 'Bowl végétal du moment', description: 'Quinoa, légumes rôtis, sauce tahini', prix: '14€' },
    { nom: 'Soupe du jour', description: 'Légumes de saison, pain maison', prix: '9€' },
    { nom: 'Tartine forestière', description: 'Champignons sautés, œuf poché, roquette', prix: '12€' },
    { nom: 'Matcha latte', description: "Lait d'avoine, miel de thym", prix: '5€' },
  ],
  Pâtisseries: [
    { nom: 'Tarte aux fruits de saison', description: 'Pâte sablée maison, crème d\'amande', prix: '5,50€' },
    { nom: 'Croissant au beurre', description: 'Feuilletage traditionnel', prix: '3€' },
    { nom: 'Cake citron-pavot', description: 'Glaçage citron, graines de pavot', prix: '4€' },
    { nom: 'Cookie sésame noir', description: 'Chocolat, fleur de sel', prix: '3,50€' },
  ],
};

export default function Carte() {
  const [activeTab, setActiveTab] = useState('Brunch');
  const tabs = Object.keys(menu);

  return (
    <section
      id="carte"
      className="py-24 md:py-32"
      style={{ backgroundColor: 'var(--color-cream)' }}
    >
      <div className="max-w-3xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <Coffee
            size={26}
            strokeWidth={1.2}
            className="mx-auto mb-6"
            style={{ color: 'var(--color-sand)' }}
          />
          <h2
            className="text-4xl md:text-5xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              color: 'var(--color-text)',
            }}
          >
            La carte du moment
          </h2>
        </div>

        {/* Onglets */}
        <div className="flex justify-center mb-10">
          <div
            className="flex rounded-full p-1"
            style={{
              backgroundColor: 'var(--color-cream-dark)',
              border: '1px solid var(--color-border)',
            }}
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-5 py-2 rounded-full text-sm transition-all duration-200"
                style={{
                  backgroundColor: activeTab === tab ? '#fff' : 'transparent',
                  color: activeTab === tab ? 'var(--color-text)' : 'var(--color-text-muted)',
                  fontWeight: activeTab === tab ? 400 : 300,
                  fontFamily: "'Jost', sans-serif",
                  boxShadow: activeTab === tab ? '0 1px 4px rgba(44,36,32,0.1)' : 'none',
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Liste des plats */}
        <div className="flex flex-col">
          {menu[activeTab].map((item, i) => (
            <div
              key={item.nom}
              className="py-5 flex items-start justify-between gap-4"
              style={{
                borderBottom: i < menu[activeTab].length - 1 ? '1px solid var(--color-border)' : 'none',
              }}
            >
              <div className="flex flex-col gap-1 flex-1">
                <span
                  className="text-lg md:text-xl"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 400,
                    color: 'var(--color-text)',
                  }}
                >
                  {item.nom}
                </span>
                <span
                  className="text-sm"
                  style={{ color: 'var(--color-sage)', fontWeight: 300 }}
                >
                  {item.description}
                </span>
              </div>
              <span
                className="text-base whitespace-nowrap mt-1"
                style={{ color: 'var(--color-text)', fontWeight: 300 }}
              >
                {item.prix}
              </span>
            </div>
          ))}
        </div>

        {/* Promo brunch */}
        {activeTab === 'Brunch' && (
          <div className="mt-8 flex justify-center">
            <div
              className="inline-block px-6 py-2.5 rounded-full text-sm"
              style={{
                backgroundColor: 'rgba(122, 140, 110, 0.12)',
                border: '1px solid rgba(122, 140, 110, 0.3)',
                color: 'var(--color-sage-dark)',
                fontWeight: 300,
              }}
            >
              Brunch complet le week-end &mdash; 24€
            </div>
          </div>
        )}

        {/* Lien vers la carte complète */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/carte"
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm transition-all duration-200 hover:opacity-80"
            style={{
              border: '1px solid var(--color-border)',
              color: 'var(--color-text)',
              fontWeight: 300,
              fontFamily: "'Jost', sans-serif",
            }}
          >
            Voir la carte complète
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}

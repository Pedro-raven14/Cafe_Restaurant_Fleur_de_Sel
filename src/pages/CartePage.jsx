import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Leaf, ArrowLeft } from 'lucide-react';

const menuComplet = {
  Brunch: {
    icon: Coffee,
    items: [
      { nom: 'Tartine avocat & radis', description: 'Pain au levain, graines torréfiées, huile d\'olive', prix: '9€' },
      { nom: 'Pancakes moelleux', description: "Sirop d'érable, fruits rouges, crème fraîche végétale", prix: '11€' },
      { nom: 'Granola maison', description: 'Yaourt végétal, compotée de saison, miel', prix: '8€' },
      { nom: 'Café latte', description: "Lait d'avoine, cannelle", prix: '4,50€' },
      { nom: 'Jus frais du moment', description: 'Selon arrivage', prix: '5€' },
      { nom: 'Brunch complet', description: 'Tartine + Pancakes ou Granola + boisson chaude + jus', prix: '24€', badge: 'Week-end' },
    ],
  },
  Déjeuner: {
    icon: Leaf,
    items: [
      { nom: 'Bowl végétal du moment', description: 'Quinoa, légumes rôtis, sauce tahini', prix: '14€' },
      { nom: 'Soupe du jour', description: 'Légumes de saison, pain maison', prix: '9€' },
      { nom: 'Tartine forestière', description: 'Champignons sautés, œuf poché, roquette', prix: '12€' },
      { nom: 'Salade tiède de lentilles', description: 'Vinaigrette miso, herbes fraîches', prix: '11€' },
      { nom: 'Matcha latte', description: "Lait d'avoine, miel de thym", prix: '5€' },
      { nom: 'Eau infusée', description: 'Concombre, menthe, citron', prix: '3€' },
    ],
  },
  Pâtisseries: {
    icon: Coffee,
    items: [
      { nom: 'Tarte aux fruits de saison', description: "Pâte sablée maison, crème d'amande", prix: '5,50€' },
      { nom: 'Croissant au beurre', description: 'Feuilletage traditionnel', prix: '3€' },
      { nom: 'Cake citron-pavot', description: 'Glaçage citron, graines de pavot', prix: '4€' },
      { nom: 'Cookie sésame noir', description: 'Chocolat, fleur de sel', prix: '3,50€' },
      { nom: 'Muffin myrtille-amande', description: 'Sans gluten disponible', prix: '4€' },
      { nom: 'Financier pistache', description: 'Beurre noisette, éclats de pistache', prix: '3,50€' },
    ],
  },
};

export default function CartePage() {
  const [activeTab, setActiveTab] = useState('Brunch');
  const tabs = Object.keys(menuComplet);
  const current = menuComplet[activeTab];

  return (
    <div
      className="min-h-screen pt-24 pb-16"
      style={{ backgroundColor: 'var(--color-cream)' }}
    >
      <div className="max-w-3xl mx-auto px-6">

        {/* Retour */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm mb-10 transition-opacity hover:opacity-70"
          style={{ color: 'var(--color-text-muted)', fontWeight: 300 }}
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          Retour à l'accueil
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <Coffee
            size={26}
            strokeWidth={1.2}
            className="mx-auto mb-6"
            style={{ color: 'var(--color-sand)' }}
          />
          <h1
            className="text-4xl md:text-5xl mb-3"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              color: 'var(--color-text)',
            }}
          >
            Notre carte complète
          </h1>
          <p
            className="text-sm italic"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'var(--color-text-muted)',
              fontWeight: 300,
            }}
          >
            Produits locaux, recettes maison, cuisson douce
          </p>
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

        {/* Liste */}
        <div className="flex flex-col">
          {current.items.map((item, i) => (
            <div
              key={item.nom}
              className="py-5 flex items-start justify-between gap-4"
              style={{
                borderBottom:
                  i < current.items.length - 1 ? '1px solid var(--color-border)' : 'none',
              }}
            >
              <div className="flex flex-col gap-1 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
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
                  {item.badge && (
                    <span
                      className="text-xs px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: 'rgba(122, 140, 110, 0.15)',
                        color: 'var(--color-sage-dark)',
                        border: '1px solid rgba(122, 140, 110, 0.3)',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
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

        {/* CTA réservation */}
        <div className="mt-14 text-center">
          <Link
            to="/#reservation"
            onClick={() => {
              setTimeout(() => {
                const el = document.getElementById('reservation');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="inline-block px-8 py-3 rounded-full text-sm transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--color-sage)',
              color: '#fff',
              fontFamily: "'Jost', sans-serif",
              fontWeight: 400,
            }}
          >
            Réserver une table
          </Link>
        </div>
      </div>
    </div>
  );
}

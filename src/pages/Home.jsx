import { useState } from 'react'
import { Link } from 'react-router-dom'
import Plats from '../components/Plats'
import { CARTE, HORAIRES, statut } from '../data'
import hero from '../assets/hero.jpg'
import matcha from '../assets/g1.jpg'
import salle from '../assets/g2.jpg'
import patisseries from '../assets/g3.jpg'
import plantes from '../assets/g4.jpg'
import bowl from '../assets/g5.jpg'
import tasse from '../assets/g6.jpg'

const JOURNEE = [
  { h: '8 h', t: 'Le premier café', d: 'Le pain sort du four, la salle est encore calme.', img: tasse, alt: 'Deux mains autour d’une tasse rose', c: 'rose' },
  { h: '10 h', t: 'Le brunch s’étire', d: 'Tartines, pancakes, et personne ne regarde l’heure.', img: matcha, alt: 'Matcha latte et croissant sur une nappe en lin', c: 'beurre' },
  { h: '12 h', t: 'Le bol de midi', d: 'Ce que le marché a donné ce matin, rôti ou cru.', img: bowl, alt: 'Bowl de quinoa et légumes rôtis', c: 'sauge' },
  { h: '16 h', t: 'La dernière part', d: 'Tarte, cake ou financier. Premier arrivé, premier servi.', img: patisseries, alt: 'Assiette de pâtisseries aux fruits', c: 'rose' },
]

export default function Home() {
  const [onglet, setOnglet] = useState(CARTE[0].id)
  const rubrique = CARTE.find((c) => c.id === onglet)

  return (
    <>
      <section className="hero">
        <div className="hero-txt">
          <h1>Un moment pour soi</h1>
          <p>Café, brunch et cuisine végétale de saison, au cœur d’Annecy.</p>
          <div className="actions">
            <Link to="/reservation" className="btn btn-clair">Réserver une table</Link>
            <Link to="/carte" className="lien">Voir la carte</Link>
          </div>
          <p className="statut">{statut()}</p>
        </div>
        <img src={hero} alt="Tartine à l’avocat, pancakes et café latte dans la lumière du matin" fetchPriority="high" />
      </section>

      <section className="wrap bloc">
        <h2 className="large">Le pain, les gâteaux et les plats sont faits ici, chaque matin. Rien de compliqué, juste du bon.</h2>
        <ol className="journee">
          {JOURNEE.map((m) => (
            <li key={m.h} className={m.c}>
              <img src={m.img} alt={m.alt} loading="lazy" />
              <div>
                <time>{m.h}</time>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="beurre bloc-plein">
        <div className="wrap duo">
          <div>
            <h2>La carte du moment</h2>
            <div className="onglets" role="group" aria-label="Choisir une rubrique">
              {CARTE.map((c) => (
                <button key={c.id} aria-pressed={c.id === onglet} onClick={() => setOnglet(c.id)}>{c.titre}</button>
              ))}
            </div>
            <p>{rubrique.note}</p>
            <Link to="/carte" className="lien">Toute la carte</Link>
          </div>
          <Plats plats={rubrique.plats} />
        </div>
      </section>

      <section id="venir" className="venir">
        <img src={salle} alt="La salle du café, tables en bois clair et plantes suspendues" loading="lazy" />
        <div className="venir-txt sauge">
          <h2>Venez vous poser</h2>
          <address>8 rue Sainte-Claire<br />74000 Annecy</address>
          <dl className="hours">
            {HORAIRES.map(([j, h]) => <div key={j}><dt>{j}</dt><dd>{h}</dd></div>)}
          </dl>
          <a className="lien" href="https://www.openstreetmap.org/search?query=rue%20Sainte-Claire%20Annecy" target="_blank" rel="noreferrer">Ouvrir le plan</a>
        </div>
        <img src={plantes} alt="Plantes et vases en céramique sur une étagère" loading="lazy" />
      </section>

      <section className="appel">
        <div className="wrap">
          <h2>On vous garde une table&nbsp;?</h2>
          <Link to="/reservation" className="btn">Réserver</Link>
        </div>
      </section>
    </>
  )
}

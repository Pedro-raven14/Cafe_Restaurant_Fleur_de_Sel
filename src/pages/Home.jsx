import { useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import Plats from '../components/Plats'
import { CARTE, HORAIRES, statut } from '../data'
import { immediat } from '../immediat'

const JOURNEE = [
  { h: '8 h', t: 'Le premier café', d: 'Le pain sort du four, la salle est encore calme.', img: 'g6', alt: 'Deux mains autour d’une tasse rose', c: 'rose' },
  { h: '10 h', t: 'Le brunch s’étire', d: 'Tartines, pancakes, et personne ne regarde l’heure.', img: 'g1', alt: 'Matcha latte et croissant sur une nappe en lin', c: 'beurre' },
  { h: '12 h', t: 'Le bol de midi', d: 'Ce que le marché a donné ce matin, rôti ou cru.', img: 'g5', alt: 'Bowl de quinoa et légumes rôtis', c: 'sauge' },
  { h: '16 h', t: 'La dernière part', d: 'Tarte, cake ou financier. Premier arrivé, premier servi.', img: 'g3', alt: 'Assiette de pâtisseries aux fruits', c: 'rose' },
]

export default function Home() {
  const [onglet, setOnglet] = useState(CARTE[0].id)
  const etat = statut()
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
          <p className={etat.startsWith('Ouvert') ? 'statut ouvert' : 'statut'}>{etat}</p>
        </div>
        <Photo nom="hero" alt="Tartine à l’avocat, pancakes et café latte dans la lumière du matin" sizes="(min-width: 761px) 56vw, 100vw" prioritaire />
      </section>

      <section className="wrap bloc">
        <h2 className="large">Le pain, les gâteaux et les plats sont faits ici, chaque matin. Rien de compliqué, juste du bon.</h2>
        <ol className="journee" data-anim>
          {JOURNEE.map((m) => (
            <li key={m.h}>
              <div className={`tuile ${m.c}`}>
                <Photo nom={m.img} alt={m.alt} sizes="(min-width: 961px) 19rem, (min-width: 561px) 50vw, 40vw" />
                <div>
                  <time>{m.h}</time>
                  <h3>{m.t}</h3>
                  <p>{m.d}</p>
                </div>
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
                <button key={c.id} aria-pressed={c.id === onglet} {...immediat(() => setOnglet(c.id), { tactile: false })}>{c.titre}</button>
              ))}
            </div>
            <p>{rubrique.note}</p>
            <Link to="/carte" className="lien">Toute la carte</Link>
          </div>
          <Plats key={onglet} plats={rubrique.plats} />
        </div>
      </section>

      <section id="venir" className="venir">
        <Photo nom="g2" alt="La salle du café, tables en bois clair et plantes suspendues" sizes="(min-width: 961px) 41vw, (min-width: 761px) 50vw, 100vw" />
        <div className="venir-txt sauge">
          <h2>Venez vous poser</h2>
          <address>8 rue Sainte-Claire<br />74000 Annecy</address>
          <dl className="hours">
            {HORAIRES.map(([j, h]) => <div key={j}><dt>{j}</dt><dd>{h}</dd></div>)}
          </dl>
          <a className="lien" href="https://www.openstreetmap.org/search?query=rue%20Sainte-Claire%20Annecy" target="_blank" rel="noreferrer">Ouvrir le plan</a>
        </div>
        <Photo nom="g4" alt="Plantes et vases en céramique sur une étagère" sizes="25vw" />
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

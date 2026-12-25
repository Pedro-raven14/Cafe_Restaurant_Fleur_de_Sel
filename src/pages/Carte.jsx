import { Link } from 'react-router-dom'
import Plats from '../components/Plats'
import { CARTE } from '../data'

const FONDS = ['beurre', 'sauge', 'rose']

export default function Carte() {
  return (
    <>
      <title>La carte, Fleur de Sel</title>
      <div className="wrap page-tete">
        <h1>La carte</h1>
        <p>Produits locaux, recettes maison, cuissons douces.</p>
      </div>
      {CARTE.map((c, i) => (
        <section key={c.id} id={c.id} className={`${FONDS[i]} bloc-plein`}>
          <div className="wrap duo">
            <div><h2>{c.titre}</h2><p>{c.note}</p></div>
            <Plats plats={c.plats} />
          </div>
        </section>
      ))}
      <section className="appel">
        <div className="wrap">
          <h2>Une envie&nbsp;?</h2>
          <Link to="/reservation" className="btn">Réserver une table</Link>
        </div>
      </section>
    </>
  )
}

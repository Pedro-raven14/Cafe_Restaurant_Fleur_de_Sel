import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap texte">
      <title>Page introuvable, Fleur de Sel</title>
      <h1>Cette page n’est pas au menu</h1>
      <p>Elle n’existe pas ou n’existe plus.</p>
      <Link to="/" className="btn">Retour à l’accueil</Link>
    </div>
  )
}

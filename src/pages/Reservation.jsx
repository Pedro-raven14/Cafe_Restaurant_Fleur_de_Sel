import { useState } from 'react'
import Photo from '../components/Photo'
import { plageDuJour } from '../data'
import { SIZES } from '../sizes'

const isoLocal = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)

/* Un créneau par demi-heure, le dernier une heure avant la fermeture */
function creneaux([debut, fin]) {
  const res = []
  for (let m = debut * 60; m <= (fin - 1) * 60; m += 30) {
    res.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${m % 60 ? '30' : '00'}`)
  }
  return res
}

export default function Reservation() {
  const [date, setDate] = useState('')
  const [recap, setRecap] = useState(null)
  const [envoye, setEnvoye] = useState(false)
  const plage = date ? plageDuJour(new Date(`${date}T12:00`).getDay()) : [9, 17]

  const envoyer = (e) => {
    e.preventDefault()
    if (!plage) return
    setRecap(Object.fromEntries(new FormData(e.currentTarget)))
    setEnvoye(true)
  }

  return (
    <div className="resa">
      <title>Réserver, Fleur de Sel</title>
      <Photo nom="g6" alt="" sizes={SIZES.reservation} prioritaire />
      <div className="resa-txt">
        <h1>Réservez votre table</h1>
        {envoye ? (
          <div role="status" className="recap">
            <h2>À très vite, {recap.nom}</h2>
            <p>
              Table pour {recap.personnes}, le{' '}
              {new Date(`${recap.date}T12:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} à {recap.heure}.
            </p>
            <p className="note">Site de démonstration : aucune donnée n’a été envoyée.</p>
            <button className="btn" onClick={() => setEnvoye(false)}>Modifier ma demande</button>
          </div>
        ) : (
          <form onSubmit={envoyer} className="form">
            <label className="plein">Date
              <input type="date" name="date" required min={isoLocal(new Date())} value={date} onChange={(e) => setDate(e.target.value)} aria-describedby="ferme" />
            </label>
            <p id="ferme" className="erreur plein" role="alert">{!plage && 'Le café est fermé le lundi. Choisissez un autre jour.'}</p>
            <label>Heure
              <select name="heure" required defaultValue={recap?.heure}>{creneaux(plage ?? [9, 17]).map((h) => <option key={h}>{h}</option>)}</select>
            </label>
            <label>Personnes
              <select name="personnes" defaultValue={recap?.personnes ?? '2'}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}</select>
            </label>
            <label className="plein">Nom<input name="nom" required defaultValue={recap?.nom} autoComplete="name" /></label>
            <label className="plein">E-mail<input type="email" name="email" required defaultValue={recap?.email} autoComplete="email" /></label>
            <label className="plein">Allergies, poussette, anniversaire (facultatif)<textarea name="message" rows="3" defaultValue={recap?.message} /></label>
            <button className="btn plein">Réserver</button>
          </form>
        )}
      </div>
    </div>
  )
}

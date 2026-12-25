export default function Plats({ plats }) {
  return (
    <ul className="plats">
      {plats.map(([nom, desc, prix]) => (
        <li key={nom}>
          <div><h3>{nom}</h3><p>{desc}</p></div>
          <span>{prix}</span>
        </li>
      ))}
    </ul>
  )
}

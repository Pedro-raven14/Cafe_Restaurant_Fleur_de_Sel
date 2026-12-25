export const CARTE = [
  {
    id: 'brunch',
    titre: 'Brunch',
    note: 'Le brunch complet est servi le samedi et le dimanche.',
    plats: [
      ['Tartine avocat et radis', 'Pain au levain, graines torréfiées, huile d’olive', '9 €'],
      ['Pancakes moelleux', 'Sirop d’érable, fruits rouges, crème végétale', '11 €'],
      ['Granola maison', 'Yaourt végétal, compotée de saison, miel', '8 €'],
      ['Café latte', 'Lait d’avoine, cannelle', '4,50 €'],
      ['Jus frais du moment', 'Selon l’arrivage', '5 €'],
      ['Brunch complet', 'Tartine, pancakes ou granola, boisson chaude et jus', '24 €'],
    ],
  },
  {
    id: 'dejeuner',
    titre: 'Déjeuner',
    note: 'Tout est végétal ou végétarien, et change avec le marché.',
    plats: [
      ['Bowl végétal du moment', 'Quinoa, légumes rôtis, sauce tahini', '14 €'],
      ['Soupe du jour', 'Légumes de saison, pain maison', '9 €'],
      ['Tartine forestière', 'Champignons sautés, œuf poché, roquette', '12 €'],
      ['Salade tiède de lentilles', 'Vinaigrette miso, herbes fraîches', '11 €'],
      ['Matcha latte', 'Lait d’avoine, miel de thym', '5 €'],
      ['Eau infusée', 'Concombre, menthe, citron', '3 €'],
    ],
  },
  {
    id: 'patisseries',
    titre: 'Pâtisseries',
    note: 'Sorties du four chaque matin, jusqu’à épuisement.',
    plats: [
      ['Tarte aux fruits de saison', 'Pâte sablée, crème d’amande', '5,50 €'],
      ['Croissant au beurre', 'Feuilletage traditionnel', '3 €'],
      ['Cake citron-pavot', 'Glaçage citron, graines de pavot', '4 €'],
      ['Cookie sésame noir', 'Chocolat, fleur de sel', '3,50 €'],
      ['Muffin myrtille-amande', 'Sans gluten sur demande', '4 €'],
      ['Financier pistache', 'Beurre noisette, éclats de pistache', '3,50 €'],
    ],
  },
]

export const HORAIRES = [
  ['Mardi au vendredi', '8 h à 17 h'],
  ['Samedi et dimanche', '9 h à 18 h'],
  ['Lundi', 'Fermé'],
]

/* Ouverture et fermeture par jour, dimanche = 0 */
const PLAGES = { 0: [9, 18], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 17], 6: [9, 18] }

export const plageDuJour = (jour) => PLAGES[jour] ?? null

/* Statut calculé à l’heure d’Annecy, quel que soit le fuseau du visiteur */
export function statut(maintenant = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', hourCycle: 'h23' })
      .formatToParts(maintenant)
      .map((x) => [x.type, x.value]),
  )
  const jour = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday)
  const h = Number(p.hour)
  const plage = plageDuJour(jour)
  if (plage && h >= plage[0] && h < plage[1]) return `Ouvert en ce moment, jusqu’à ${plage[1]} h`
  if (plage && h < plage[0]) return `Ouvre aujourd’hui à ${plage[0]} h`
  const demain = plageDuJour((jour + 1) % 7)
  return demain ? `Fermé, ouvre demain à ${demain[0]} h` : 'Fermé, ouvre mardi à 8 h'
}

import Hero from '../components/Hero';
import Philosophie from '../components/Philosophie';
import Carte from '../components/Carte';
import Galerie from '../components/Galerie';
import InstagramSection from '../components/Instagram';
import NousTrouver from '../components/NousTrouver';
import Reservation from '../components/Reservation';

export default function Home() {
  return (
    <main>
      <Hero />
      <Philosophie />
      <Carte />
      <Galerie />
      <InstagramSection />
      <NousTrouver />
      <Reservation />
    </main>
  );
}

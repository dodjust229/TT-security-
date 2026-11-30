import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero, Entreprise } from '@/sections/Hero';
import { Vitrine } from '@/sections/Vitrine';
import { Services } from '@/sections/Services';
import { Gouvernance } from '@/sections/Gouvernance';
import { References } from '@/sections/References';
import { Contact } from '@/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-nuit-950">
      <Header />
      <main>
        <Hero />
        <Vitrine />
        <Entreprise />
        <Services />
        <Gouvernance />
        <References />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero, Entreprise } from '@/sections/Hero';
import { Vitrine } from '@/sections/Vitrine';
import { Services } from '@/sections/Services';
import { Carrieres } from '@/sections/Carrieres';
import { References } from '@/sections/References';
import { Localisation } from '@/sections/Localisation';
import { Contact } from '@/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-nuit-950">
      <Header />
      <main id="contenu">
        <Hero />
        <Vitrine />
        <Entreprise />
        <Services />
        <Carrieres />
        <References />
        <Localisation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

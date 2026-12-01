import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero, Entreprise } from '@/sections/Hero';
import { Services } from '@/sections/Services';
import { Carrieres } from '@/sections/Carrieres';
import { References } from '@/sections/References';
import { Direction } from '@/sections/Direction';
import { Devis } from '@/sections/Devis';
import { Contact } from '@/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-paper-50">
      <Header />
      <main id="contenu">
        <Hero />
        <Entreprise />
        <Services />
        <Direction />
        <References />
        <Devis />
        <Carrieres />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

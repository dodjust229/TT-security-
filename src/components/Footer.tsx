import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { telephone1, telephone2 } from '@/data/institutionnel';
import { Logo } from '@/components/Header';

export function Footer() {
  return (
    <footer className="border-t border-paper-200 bg-paper-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 lg:grid-cols-3 lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-600">
            TT SECURITY SARL — Sécurité Tout Territoire.
          </p>
        </div>
        <nav aria-label="Pied de page">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-electric-700">Navigation</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-700">
            <li><a href="#entreprise" className="transition-colors hover:text-electric-700">À propos</a></li>
            <li><a href="#services" className="transition-colors hover:text-electric-700">Expertises</a></li>
            <li><a href="#domaines" className="transition-colors hover:text-electric-700">Domaines d’intervention</a></li>
            <li><a href="#pourquoi" className="transition-colors hover:text-electric-700">Pourquoi TT SECURITY</a></li>
            <li><a href="#moyens" className="transition-colors hover:text-electric-700">Moyens opérationnels</a></li>
            <li><a href="#direction" className="transition-colors hover:text-electric-700">Gouvernance</a></li>
            <li><a href="#references" className="transition-colors hover:text-electric-700">Références</a></li>
            <li><a href="#devis" className="transition-colors hover:text-electric-700">Devis</a></li>
            <li><a href="#carrieres" className="transition-colors hover:text-electric-700">Carrières</a></li>
            <li><a href="#localisation" className="transition-colors hover:text-electric-700">Localisation</a></li>
            <li><a href="#contact" className="transition-colors hover:text-electric-700">Contact</a></li>
          </ul>
        </nav>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-electric-700">Contact direct</p>
          <div className="mt-4 space-y-2 text-sm">
            <a href={telephone1.tel} className="flex items-center gap-2 text-ink-900 transition-colors hover:text-electric-700">
              <Phone className="h-4 w-4 text-electric-600" aria-hidden="true" />
              {telephone1.affichage}
            </a>
            <a href={telephone2.tel} className="flex items-center gap-2 text-ink-900 transition-colors hover:text-electric-700">
              <Phone className="h-4 w-4 text-electric-600" aria-hidden="true" />
              {telephone2.affichage}
            </a>
            <a
              href={telephone1.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-ink-900 transition-colors hover:text-electric-700"
            >
              <MessageCircle className="h-4 w-4 text-electric-600" aria-hidden="true" />
              WhatsApp : {telephone1.affichage}
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-paper-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-ink-500 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} TT SECURITY SARL. Tous droits réservés.</p>
          <a href="#accueil" className="flex items-center gap-1 transition-colors hover:text-electric-700">
            Retour en haut <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

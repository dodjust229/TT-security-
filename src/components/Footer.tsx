import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { telephone1, telephone2 } from '@/data/institutionnel';
import { Logo } from '@/components/Header';
import { useSitePreferences } from '@/context/SitePreferences';

export function Footer() {
  const { copy } = useSitePreferences();
  return (
    <footer className="border-t border-paper-200 bg-paper-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 lg:grid-cols-3 lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-600">
            {copy.footer.tagline}
          </p>
        </div>
        <nav aria-label={copy.preferences.footerNav}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-electric-700">{copy.preferences.footerNav}</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-700">
            {[
              ['#entreprise', copy.nav[0]],
              ['#services', copy.nav[1]],
              ['#domaines', copy.nav[2]],
              ['#pourquoi', copy.institutional.whyEyebrow],
              ['#moyens', copy.means.eyebrow],
              ['#direction', copy.leadership.eyebrow],
              ['#references', copy.references.eyebrow],
              ['#devis', copy.common.quote],
              ['#carrieres', copy.careers.eyebrow],
              ['#localisation', copy.contact.location],
              ['#contact', copy.contact.eyebrow],
            ].map(([href, label]) => (
              <li key={href}><a href={href} className="transition-colors hover:text-electric-700">{label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-electric-700">{copy.common.directContact}</p>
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
              href={`https://wa.me/${telephone1.international.replace(/\D/g, '')}?text=${encodeURIComponent(copy.contact.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-ink-900 transition-colors hover:text-electric-700"
            >
              <MessageCircle className="h-4 w-4 text-electric-600" aria-hidden="true" />
              {copy.common.whatsapp} : {telephone1.affichage}
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-paper-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-ink-500 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} TT SECURITY SARL. {copy.common.rights}</p>
          <a href="#accueil" className="flex items-center gap-1 transition-colors hover:text-electric-700">
            {copy.common.backToTop} <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

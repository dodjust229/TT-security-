import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { telephone1, telephone2 } from '@/data/institutionnel';

const liens = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#entreprise', label: 'À propos' },
  { href: '#services', label: 'Services' },
  { href: '#carrieres', label: 'Carrières' },
  { href: '#references', label: 'Références' },
  { href: '#contact', label: 'Contact' },
];

export function Logo({ varianteFoncee = false }: { varianteFoncee?: boolean }) {
  return (
    <a href="#accueil" className="flex items-center gap-3" aria-label="TT SECURITY, accueil">
      <span className="leading-tight">
        <strong className="block font-display text-lg font-extrabold tracking-wide text-white">
          <span className="text-vert-400">TT</span> SECURITY
        </strong>
        <small
          className={`block text-[10px] uppercase tracking-[0.18em] ${
            varianteFoncee ? 'text-nuit-300' : 'text-white/60'
          }`}
        >
          Sécurité privée
        </small>
      </span>
    </a>
  );
}

export function Header() {
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);

  useEffect(() => {
    if (!ouvert) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOuvert(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [ouvert]);

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only fixed left-4 top-4 z-[60] rounded bg-white px-4 py-3 font-semibold text-nuit-950 focus:not-sr-only"
      >
        Aller au contenu
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          defile || ouvert ? 'bg-nuit-950/95 shadow-lg shadow-black/30 backdrop-blur' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Navigation principale">
            {liens.map((lien) => (
              <a
                key={lien.href}
                href={lien.href}
                className="text-sm font-medium text-white/75 transition hover:text-vert-400"
              >
                {lien.label}
              </a>
            ))}
            <a
              href={telephone1.tel}
              className="flex items-center gap-2 rounded-lg bg-vert-500 px-4 py-2 text-sm font-semibold text-nuit-950 transition hover:bg-vert-400"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {telephone1.affichage}
            </a>
          </nav>
          <button
            type="button"
            className="rounded-lg border border-white/15 p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vert-400 lg:hidden"
            aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={ouvert}
            aria-controls="navigation-mobile"
            onClick={() => setOuvert((v) => !v)}
          >
            {ouvert ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        <nav
          id="navigation-mobile"
          className="border-t border-white/10 bg-nuit-950/98 px-5 pb-6 pt-2 backdrop-blur lg:hidden"
          aria-label="Menu mobile"
          hidden={!ouvert}
        >
          {liens.map((lien) => (
            <a
              key={lien.href}
              href={lien.href}
              onClick={() => setOuvert(false)}
              className="block border-b border-white/5 py-3 text-base text-white/85 transition hover:text-vert-400"
            >
              {lien.label}
            </a>
          ))}
          <div className="mt-4 space-y-2">
            <a
              href={telephone1.tel}
              className="flex items-center justify-center gap-2 rounded-lg bg-vert-500 px-4 py-3 font-semibold text-nuit-950"
              onClick={() => setOuvert(false)}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Appeler le {telephone1.affichage}
            </a>
            <a
              href={telephone2.tel}
              className="flex items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-3 font-semibold text-white"
              onClick={() => setOuvert(false)}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Appeler le {telephone2.affichage}
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}

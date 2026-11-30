import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { telephone1, telephone2 } from '@/data/institutionnel';

const liens = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#vitrine', label: 'Vitrine' },
  { href: '#entreprise', label: 'À propos' },
  { href: '#services', label: 'Services' },
  { href: '#references', label: 'Références' },
  { href: '#contact', label: 'Contact' },
];

export function LogoMark({ className = '' }: { className?: string }) {
  return <img src="/tt-security-mark.svg" alt="" aria-hidden="true" className={className} />;
}

export function Logo({ varianteFoncee = false }: { varianteFoncee?: boolean }) {
  return (
    <a href="#accueil" className="flex items-center gap-3" aria-label="TT SECURITY, accueil">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-sm">
        <LogoMark className="h-full w-full" />
      </span>
      <span className="leading-tight">
        <strong className="block font-display text-base font-extrabold tracking-wide text-white">
          <span className="text-vert-400">TT</span> SECURITY
        </strong>
        <small
          className={`block text-[10px] uppercase tracking-[0.18em] ${
            varianteFoncee ? 'text-nuit-300' : 'text-white/60'
          }`}
        >
          Protection · Surveillance · Sécurité
        </small>
      </span>
    </a>
  );
}

export function Header() {
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        defile || ouvert ? 'bg-nuit-950/95 shadow-lg shadow-black/30 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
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
            className="flex items-center gap-2 rounded-lg bg-vert-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-vert-400"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            01 97 60 32 90
          </a>
        </nav>
        <button
          type="button"
          className="rounded-lg border border-white/15 p-2 text-white lg:hidden"
          aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={ouvert}
          onClick={() => setOuvert((v) => !v)}
        >
          {ouvert ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {ouvert && (
        <nav
          className="border-t border-white/10 bg-nuit-950/98 px-5 pb-6 pt-2 backdrop-blur lg:hidden"
          aria-label="Menu mobile"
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
              className="flex items-center justify-center gap-2 rounded-lg bg-vert-500 px-4 py-3 font-semibold text-white"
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
      )}
    </header>
  );
}

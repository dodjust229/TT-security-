import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, Phone, Moon, Sun } from 'lucide-react';
import { telephone1, telephone2 } from '@/data/institutionnel';
import { useSitePreferences } from '@/context/SitePreferences';

const liens = [
  '#entreprise',
  '#services',
  '#domaines',
  '#pourquoi',
  '#moyens',
  '#direction',
  '#references',
  '#devis',
  '#carrieres',
  '#contact',
];

export function Logo({ onNavigate }: { onNavigate?: () => void } = {}) {
  const { copy } = useSitePreferences();
  return (
    <a
      href="#accueil"
      onClick={onNavigate}
      className="inline-flex h-10 w-14 items-center justify-center transition-transform duration-300 hover:scale-[1.02]"
      aria-label={copy.preferences.logo}
    >
      <img
        src="/tt-security-logo.png"
        alt=""
        width={837}
        height={640}
        className="h-full w-full object-contain"
        decoding="async"
      />
    </a>
  );
}

export function Header() {
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);
  const { language, setLanguage, theme, toggleTheme, copy } = useSitePreferences();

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
        onClick={() => setOuvert(false)}
        className="sr-only fixed left-4 top-4 z-[60] rounded bg-white px-4 py-3 font-semibold text-ink-950 focus:not-sr-only"
      >
        {copy.preferences.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-paper-200/80 bg-paper-50/90 backdrop-blur-xl transition-shadow duration-300 ${
          defile || ouvert ? 'shadow-lg shadow-ink-950/5' : 'shadow-none'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 xl:px-8">
          <Logo onNavigate={() => setOuvert(false)} />
          <nav className="hidden items-center gap-3 2xl:flex" aria-label={copy.preferences.mainNav}>
            {liens.map((href, index) => (
              <a
                key={href}
                href={href}
                className="whitespace-nowrap text-xs font-semibold text-ink-700 transition-colors hover:text-electric-600"
              >
                {copy.nav[index]}
              </a>
            ))}
            <a
              href="#devis"
              className="inline-flex items-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-electric-600/15 transition hover:-translate-y-0.5 hover:bg-electric-700"
            >
              {copy.common.quote}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
          <div className="ml-auto flex items-center gap-2 2xl:ml-0">
            <div className="flex items-center rounded-xl border border-paper-300 p-1" role="group" aria-label={copy.preferences.language}>
              {(['fr', 'en', 'de'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-pressed={language === code}
                  aria-label={code === 'fr' ? 'Français' : code === 'en' ? 'English' : 'Deutsch'}
                  onClick={() => setLanguage(code)}
                  className={`min-h-9 min-w-9 rounded-lg px-2 text-xs font-bold uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-electric-500 ${
                    language === code ? 'bg-electric-600 text-white' : 'text-ink-700 hover:bg-paper-100'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-paper-300 text-ink-700 transition-colors hover:border-electric-400 hover:text-electric-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-500"
              aria-label={theme === 'dark' ? copy.preferences.useLight : copy.preferences.useDark}
              title={copy.preferences.appearance}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="rounded-xl border border-paper-300 p-2.5 text-ink-900 transition-colors hover:border-electric-400 hover:text-electric-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-500 2xl:hidden"
              aria-label={ouvert ? copy.preferences.closeMenu : copy.preferences.openMenu}
              aria-expanded={ouvert}
              aria-controls="navigation-mobile"
              onClick={() => setOuvert((v) => !v)}
            >
              {ouvert ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <nav
          id="navigation-mobile"
          className="max-h-[calc(100svh-4.5rem)] overflow-y-auto overscroll-contain border-t border-paper-200 bg-white/98 px-5 pb-6 pt-2 backdrop-blur 2xl:hidden"
          aria-label={copy.preferences.mobileNav}
          hidden={!ouvert}
        >
          {liens.map((href, index) => (
            <a
              key={href}
              href={href}
              onClick={() => setOuvert(false)}
              className="block border-b border-paper-200 py-3 text-base font-medium text-ink-900 transition-colors hover:text-electric-600"
            >
              {copy.nav[index]}
            </a>
          ))}
          <a
            href="#devis"
            onClick={() => setOuvert(false)}
            className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-3 font-bold text-white transition-colors hover:bg-electric-700"
          >
            {copy.common.quote}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <a
              href={telephone1.tel}
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-paper-300 px-4 py-3 font-semibold text-ink-900 transition-colors hover:border-electric-400 hover:text-electric-700"
              onClick={() => setOuvert(false)}
            >
              <Phone className="h-4 w-4 text-electric-600" aria-hidden="true" />
              {copy.common.call} {telephone1.affichage}
            </a>
            <a
              href={telephone2.tel}
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-paper-300 px-4 py-3 font-semibold text-ink-900 transition-colors hover:border-electric-400 hover:text-electric-700"
              onClick={() => setOuvert(false)}
            >
              <Phone className="h-4 w-4 text-electric-600" aria-hidden="true" />
              {copy.common.call} {telephone2.affichage}
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}

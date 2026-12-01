import { ArrowDown } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export function Vitrine() {
  return (
    <section
      id="vitrine"
      aria-label="Identité TT SECURITY"
      className="grain relative isolate overflow-hidden border-y border-white/10 bg-nuit-950 py-20 sm:py-28"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(23,163,74,.14),transparent_42%)]" />
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[48%] border-l border-white/[0.06] lg:block" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-vert-400">TT SECURITY SARL</p>
          <h2 className="mt-5 max-w-xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
            La sécurité au service des personnes et des biens.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-nuit-100">
            Une présentation claire des domaines d’intervention communiqués par l’entreprise.
          </p>
          <a
            href="#services"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-vert-500 px-5 py-3 font-semibold text-nuit-950 transition hover:-translate-y-0.5 hover:bg-vert-400"
          >
            Voir les services <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-nuit-900/70 p-8 sm:min-h-80 sm:p-12">
          <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:32px_32px]" />
          <div aria-hidden="true" className="absolute h-40 w-40 rounded-full border border-vert-400/30 shadow-[0_0_90px_rgba(23,163,74,0.12)] sm:h-56 sm:w-56" />
          <div aria-hidden="true" className="absolute h-28 w-28 rounded-full border border-vert-400/20 sm:h-40 sm:w-40" />
          <div className="relative text-center">
            <p className="font-display text-[clamp(1.75rem,8vw,4.5rem)] font-extrabold tracking-[-0.09em] text-white">
              <span className="text-vert-400">TT</span> SECURITY
            </p>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-nuit-300 sm:text-xs">
              Protection · Surveillance · Sécurité
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

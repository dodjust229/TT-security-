import { Reveal } from '@/components/Reveal';

export function References() {
  return (
    <section id="references" className="grain relative isolate overflow-hidden bg-nuit-950 py-24 lg:py-32">
      <img
        aria-hidden="true"
        src="/tt-security-logo.png"
        alt=""
        className="pointer-events-none absolute -right-20 top-0 w-[min(52vw,38rem)] opacity-[0.035] mix-blend-screen"
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            04 — Références
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            La confiance se construit dans <span className="text-vert-400">la durée.</span>
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-nuit-100">
            TT SECURITY accompagne des organisations publiques et privées. La discrétion
            professionnelle guide la communication autour de chaque organisation et de chaque
            mission.
          </p>
        </Reveal>
        <Reveal delay={90} className="relative">
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-nuit-900/70 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vert-400">
                Secteur public
              </p>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                Surveillance et protection des matériels
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-nuit-100">
                Une attention portée aux biens et équipements des organisations publiques.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-nuit-900/70 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vert-400">
                Secteur privé
              </p>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                Gardiennage et sûreté des biens
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-nuit-100">
                La protection des biens meubles et immeubles au cœur des activités de TT SECURITY.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

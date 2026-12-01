import { Reveal } from '@/components/Reveal';

export function References() {
  return (
    <section id="references" className="bg-paper-100 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
            Références
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl">
            Une expérience auprès d’organisations publiques et privées.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">
            Au fil de son parcours, TT SECURITY SARL a développé son expérience auprès
            d’organisations publiques et privées, dans différents environnements professionnels.
          </p>
        </Reveal>
        <Reveal delay={90}>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-paper-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-700">
                Secteur public
              </p>
              <ul className="mt-4 space-y-3">
                <li className="font-display text-base font-extrabold leading-snug text-ink-950 sm:text-lg">
                  MINISTÈRE DE L’AGRICULTURE, DE L’ÉLEVAGE ET DE LA PÊCHE (MAEP)
                </li>
                <li className="font-display text-base font-extrabold leading-snug text-ink-950 sm:text-lg">
                  LOTERIE NATIONALE DU BÉNIN
                </li>
                <li className="font-display text-base font-extrabold leading-snug text-ink-950 sm:text-lg">
                  PORT AUTONOME DE COTONOU
                </li>
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                Une expérience auprès d’acteurs institutionnels et d’organisations du secteur public.
              </p>
            </article>
            <article className="rounded-2xl border border-paper-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-700">
                Secteur privé
              </p>
              <ul className="mt-4 space-y-3">
                <li className="font-display text-base font-extrabold leading-snug text-ink-950 sm:text-lg">
                  SOBEBRA
                </li>
                <li className="font-display text-base font-extrabold leading-snug text-ink-950 sm:text-lg">
                  SOCIÉTÉ NYM
                </li>
                <li className="font-display text-base font-extrabold leading-snug text-ink-950 sm:text-lg">
                  SOCIÉTÉ DIFEZI
                </li>
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                Une expérience auprès d’entreprises et d’organisations du secteur privé.
              </p>
            </article>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-ink-500">
            Ces organisations sont citées parmi les références communiquées par TT SECURITY SARL.
            Cette présentation n’implique aucune information relative à une relation contractuelle
            ou partenariale actuellement active.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

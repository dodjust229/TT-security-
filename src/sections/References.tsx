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
            La discrétion professionnelle guide la présentation des organisations accompagnées et
            des missions réalisées.
          </p>
        </Reveal>
        <Reveal delay={90}>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-paper-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-700">
                Secteur public
              </p>
              <h3 className="mt-4 font-display text-xl font-extrabold text-ink-950">
                Organisations et acteurs institutionnels
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Une présence auprès d’organisations du secteur public, dans le respect de la
                confidentialité des missions.
              </p>
            </article>
            <article className="rounded-2xl border border-paper-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-700">
                Secteur privé
              </p>
              <h3 className="mt-4 font-display text-xl font-extrabold text-ink-950">
                Entreprises et organisations privées
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Des missions conduites auprès d’acteurs privés, dans le respect des engagements et
                de la discrétion professionnelle.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { dirigeants } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Gouvernance() {
  return (
    <section id="gouvernance" className="grain relative overflow-hidden bg-nuit-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            03 — Gouvernance
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Des responsables <span className="text-vert-400">identifiés et joignables.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {dirigeants.map((d, i) => (
            <Reveal key={d.nom} delay={i * 90}>
              <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-nuit-950/70 p-7 transition hover:border-vert-500/40">
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-vert-500/40 bg-vert-500/10 font-display text-base font-extrabold text-vert-400"
                    aria-hidden="true"
                  >
                    {d.initiales}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-white">{d.nom}</h3>
                    <p className="text-xs uppercase tracking-wide text-vert-400">{d.fonction}</p>
                  </div>
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-nuit-100">{d.bio}</p>
                {d.note && (
                  <p className="mt-4 rounded-lg border border-white/10 bg-nuit-900/60 px-3 py-2 text-xs italic text-nuit-300">
                    {d.note}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

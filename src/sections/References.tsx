import { Building2, CheckCircle2 } from 'lucide-react';
import { references } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function References() {
  return (
    <section id="references" className="grain relative overflow-hidden bg-nuit-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            04 — Références
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Des organisations nous ont <span className="text-vert-400">fait confiance.</span>
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-nuit-100">
            Les références ci-dessous ont été communiquées par la société. Leur citation publique
            reste soumise à l’autorisation de la direction et des organisations concernées : cette
            page est présentée sous réserve de confirmation finale.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {references.map((ref, i) => (
            <Reveal key={ref.nom} delay={i * 60}>
              <div className="flex h-full items-start gap-4 rounded-xl border border-white/10 bg-nuit-900/70 p-6 transition hover:border-vert-500/40">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-vert-400" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-bold leading-snug text-white">
                    {ref.nom}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-vert-400">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {ref.statut}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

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
            La confiance commence par <span className="text-vert-400">des informations vérifiables.</span>
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-nuit-100">
            Les références communiquées par l’entreprise ne sont pas affichées tant que leur
            exactitude et l’autorisation de citation ne sont pas confirmées.
          </p>
        </Reveal>
        <Reveal delay={90}>
          <div className="mt-10 flex max-w-2xl items-start gap-4 rounded-xl border border-white/10 bg-nuit-900/70 p-6">
            <span aria-hidden="true" className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-vert-400" />
            <p className="text-sm leading-relaxed text-nuit-100">
              Les noms de clients, logos et détails de missions seront ajoutés uniquement après
              validation par TT SECURITY et autorisation des organisations concernées.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

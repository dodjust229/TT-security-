import { Building2, Landmark, ShieldCheck, UserRound } from 'lucide-react';
import { domaines, engagements } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

const icones = [Landmark, Building2, ShieldCheck, UserRound] as const;

export function Domaines() {
  return (
    <section id="domaines" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
            Domaines d’intervention
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl">
            Une réponse adaptée aux environnements à sécuriser.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">
            Chaque mission est étudiée selon la nature du site, des biens concernés et des besoins
            de protection communiqués par l’organisation.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {domaines.map((domaine, index) => {
            const Icon = icones[index];
            return (
              <Reveal key={domaine.numero} delay={index * 70}>
                <article className="flex h-full items-start gap-5 rounded-2xl border border-paper-200 bg-paper-50 p-6 sm:p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-electric-500/10 text-electric-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-xs font-extrabold tracking-[0.14em] text-electric-600">
                      {domaine.numero}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-ink-950">
                      {domaine.titre}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-600">
                      {domaine.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Pourquoi() {
  return (
    <section id="pourquoi" className="bg-ink-950 py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
            Pourquoi TT SECURITY
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            Une société fondée sur l’expérience et la rigueur.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {engagements.map((engagement, index) => (
            <Reveal key={engagement.titre} delay={index * 80}>
              <article className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
                <p className="text-xs font-bold tracking-[0.14em] text-cyan-300">
                  0{index + 1}
                </p>
                <h3 className="mt-5 font-display text-xl font-extrabold text-white">
                  {engagement.titre}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {engagement.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

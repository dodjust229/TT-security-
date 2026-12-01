import { ShieldCheck, Users } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export function Moyens() {
  return (
    <section id="moyens" className="bg-paper-100 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
            Moyens opérationnels
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl">
            Une organisation présentée avec ses moyens réels.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">
            Cette rubrique présente l’organisation humaine et les moyens documentés de TT SECURITY
            sans inventer d’effectifs, de matériels ou de capacités.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <figure className="overflow-hidden rounded-2xl border border-paper-200 bg-white">
              <img
                src="/tt-security-premises-hero.png"
                alt="Locaux et véhicule de service TT SECURITY"
                width={1365}
                height={910}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="p-5 text-sm leading-relaxed text-ink-600">
                Locaux et véhicule de service présentés comme moyens identifiés de l’entreprise.
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal delay={80}>
              <article className="rounded-2xl border border-paper-200 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-500/10 text-electric-700">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold text-ink-950">
                  Organisation humaine
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  Une direction générale, une direction financière et une coordination des activités
                  structurent les interventions et les relations contractuelles.
                </p>
              </article>
            </Reveal>
            <Reveal delay={140}>
              <figure className="overflow-hidden rounded-2xl border border-paper-200 bg-white">
                <img
                  src="/equipements-detection.webp"
                  alt="Détecteur de métaux et équipements de contrôle documentés"
                  width={1365}
                  height={910}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="p-5">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-electric-700">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Équipement documenté
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    Présentation d’un détecteur de métaux et d’équipements associés communiqués par
                    TT SECURITY SARL.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

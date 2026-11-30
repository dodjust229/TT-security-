import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Services() {
  return (
    <section id="services" className="grain relative overflow-hidden bg-nuit-950 py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 select-none font-display text-[26vw] font-extrabold leading-none text-white/[0.025]"
      >
        TT
      </div>
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            02 — Nos services
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Quatre domaines d’intervention, <span className="text-vert-400">une seule exigence.</span>
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-nuit-100">
            Nos prestations se concentrent sur quatre domaines précis. Chaque mission démarre par
            l’écoute de votre besoin et la compréhension de votre environnement.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.numero} delay={i * 90}>
              <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-nuit-900/80 p-7 transition duration-300 hover:-translate-y-1 hover:border-vert-500/50 hover:shadow-xl hover:shadow-vert-500/5 lg:p-9">
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm font-bold text-vert-400">
                    {service.numero}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-white/20 transition group-hover:text-vert-400"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 font-display text-xl font-extrabold leading-snug text-white lg:text-2xl">
                  {service.titre}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-nuit-100">{service.description}</p>
                <ul className="mt-5 space-y-2 border-t border-white/5 pt-5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-white/75">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-vert-500" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

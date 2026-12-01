import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Services() {
  return (
    <section id="services" className="grain relative overflow-hidden bg-nuit-950 py-24 lg:py-32">
      <img
        aria-hidden="true"
        src="/tt-security-logo.png"
        alt=""
        className="pointer-events-none absolute -right-16 top-10 w-[28vw] max-w-[26rem] opacity-[0.04] mix-blend-screen"
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            02 — Nos services
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Quatre domaines d’intervention, <span className="text-vert-400">une seule exigence.</span>
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-nuit-100">
            Surveillance, gardiennage, sûreté des biens et garde rapprochée : quatre expertises au
            service des besoins de sécurité des acteurs publics et privés.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.numero} delay={i * 90}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-nuit-900/95 to-nuit-950 p-7 transition duration-300 hover:-translate-y-1 hover:border-vert-500/50 hover:shadow-xl hover:shadow-vert-500/5 lg:p-9">
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-2 font-display text-[8rem] font-extrabold leading-none text-white/[0.025] transition duration-500 group-hover:text-vert-400/[0.08]">
                  {service.numero}
                </span>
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
                <a
                  href="#contact"
                  className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-vert-300 transition hover:text-white"
                >
                  Échanger sur ce besoin <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

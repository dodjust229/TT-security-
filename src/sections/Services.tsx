import { ArrowUpRight, Building2, Eye, ShieldCheck, UserRound } from 'lucide-react';
import { prestationsComplementaires, services } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

const icones = [Eye, ShieldCheck, Building2, UserRound] as const;

export function Services() {
  return (
    <section id="services" className="bg-paper-100 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
            Nos expertises
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl">
            Des expertises organisées autour de vos enjeux.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">
            Les domaines d’intervention de TT SECURITY SARL, réunis dans une présentation claire.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.numero} delay={i * 90}>
              <article className="group flex h-full flex-col rounded-2xl border border-paper-200 bg-white p-6 shadow-sm shadow-ink-950/[0.03] transition duration-300 hover:-translate-y-1 hover:border-electric-300 hover:shadow-xl hover:shadow-electric-600/10 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-electric-500/10 text-electric-700 transition-colors group-hover:bg-electric-600 group-hover:text-white">
                    {(() => {
                      const Icon = icones[i];
                      return <Icon className="h-5 w-5" aria-hidden="true" />;
                    })()}
                  </span>
                  <span className="font-display text-sm font-bold tracking-[0.12em] text-ink-300">
                    {service.numero}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-extrabold leading-snug text-ink-950 lg:text-2xl">
                  {service.titre}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{service.description}</p>
                <a
                  href="#devis"
                  className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-sm font-bold text-electric-700 transition-colors hover:text-electric-500"
                >
                  Demander un devis
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-12 border-t border-paper-300 pt-8">
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-ink-700">
              Prestations complémentaires
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {prestationsComplementaires.map((prestation) => (
                <li
                  key={prestation}
                  className="rounded-full border border-paper-300 bg-white px-4 py-2 text-sm font-medium text-ink-700"
                >
                  {prestation}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

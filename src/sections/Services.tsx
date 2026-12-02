import { ArrowUpRight, Building2, Eye, ShieldCheck, UserRound } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useSitePreferences } from '@/context/SitePreferences';

const icones = [Eye, UserRound, ShieldCheck, Building2] as const;

export function Services() {
  const { copy } = useSitePreferences();
  return (
    <section id="services" className="bg-paper-100 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
            {copy.services.eyebrow}
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl">
            {copy.services.title}
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">
            {copy.services.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {copy.services.groups.map((group, groupIndex) => {
            const Icon = icones[groupIndex];
            return (
              <Reveal key={group.title} delay={groupIndex * 80}>
                <article className="security-card group flex h-full flex-col rounded-2xl border border-paper-200 bg-white p-6 shadow-sm shadow-ink-950/[0.03] transition duration-300 hover:-translate-y-1 hover:border-electric-300 hover:shadow-xl hover:shadow-electric-600/10 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-electric-500/10 text-electric-700 transition-colors group-hover:bg-electric-600 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-extrabold leading-snug text-ink-950 lg:text-2xl">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-6 space-y-5 border-t border-paper-200 pt-5">
                    {group.items.map((service) => (
                      <li key={service.title}>
                        <h4 className="font-bold text-ink-900">{service.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-ink-600">
                          {service.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#devis"
                    className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-sm font-bold text-electric-700 transition-colors hover:text-electric-500"
                  >
                    {copy.common.quote}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useSitePreferences } from '@/context/SitePreferences';

export function References() {
  const { copy } = useSitePreferences();
  return (
    <section id="references" className="bg-paper-100 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
            {copy.references.eyebrow}
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl">
            {copy.references.title}
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">
            {copy.references.intro}
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ...copy.references.publicItems.map((item) => ({ ...item, sector: copy.references.public })),
            ...copy.references.privateItems.map((item) => ({ ...item, sector: copy.references.private })),
          ].map((item, index) => {
            const content = (
              <>
                {item.logo && (
                  <div className="flex h-14 w-32 items-center justify-center">
                    <img
                      src={item.logo}
                      alt=""
                      width={128}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        if (item.logoFallback && event.currentTarget.src !== item.logoFallback) {
                          event.currentTarget.src = item.logoFallback;
                        } else {
                          event.currentTarget.style.visibility = 'hidden';
                        }
                      }}
                      className={`h-14 w-32 max-w-full object-contain transition-transform duration-300 group-hover:scale-105 ${item.name.startsWith('MAEP') ? 'object-cover' : ''}`}
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-electric-700">
                    {item.sector}
                  </p>
                  {item.href && (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-ink-950">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{item.description}</p>
              </>
            );

            return (
              <Reveal key={item.name} delay={index * 70} className="h-full">
                <article
                  className="security-card group h-full rounded-2xl border border-paper-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-electric-300 hover:shadow-lg sm:p-7"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full rounded-lg focus-visible:outline-none"
                      aria-label={`${item.name} — ${copy.references.officialSite}`}
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

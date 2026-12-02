import { Reveal } from '@/components/Reveal';
import { UserRound } from 'lucide-react';
import { direction } from '@/data/institutionnel';
import { useSitePreferences } from '@/context/SitePreferences';

export function Direction() {
  const { copy } = useSitePreferences();
  return (
    <section id="direction" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
            {copy.leadership.eyebrow}
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl">
            {copy.leadership.title}
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">
            {copy.leadership.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {direction.map((responsable, index) => (
            <Reveal key={responsable.numero} delay={index * 80}>
              <article className="security-card h-full rounded-2xl border border-paper-200 bg-paper-50 p-6 sm:p-7">
                <p className="font-display text-sm font-extrabold tracking-[0.18em] text-electric-600">
                  {responsable.numero}
                </p>
                {responsable.photo ? (
                  <figure className="my-6 aspect-[4/3] overflow-hidden rounded-xl border border-paper-200 bg-white">
                    <img
                      src={responsable.photo}
                      alt={`${copy.leadership.portraitAlt} ${responsable.nom}`}
                      width={768}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: responsable.photoPosition }}
                    />
                  </figure>
                ) : (
                  <div className="my-6 flex aspect-[4/3] items-center justify-center rounded-xl border border-paper-200 bg-white">
                    <UserRound className="h-12 w-12 text-ink-300" aria-hidden="true" />
                  </div>
                )}
                <div className="my-6 h-px w-full bg-gradient-to-r from-electric-500/50 via-cyan-400/40 to-transparent" />
                <h3 className="font-display text-xl font-extrabold text-ink-950">
                  {responsable.nom}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  {copy.leadership.roles[index]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  {copy.leadership.summaries[index]}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

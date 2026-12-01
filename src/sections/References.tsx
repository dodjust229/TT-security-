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
        <Reveal delay={90}>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-paper-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-700">
                {copy.references.public}
              </p>
              <ul className="mt-4 space-y-3">
                {copy.references.publicNames.map((name) => (
                  <li key={name} className="font-display text-base font-extrabold leading-snug text-ink-950 sm:text-lg">
                    {name}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                {copy.references.publicSummary}
              </p>
            </article>
            <article className="rounded-2xl border border-paper-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-700">
                {copy.references.private}
              </p>
              <ul className="mt-4 space-y-3">
                {copy.references.privateNames.map((name) => (
                  <li key={name} className="font-display text-base font-extrabold leading-snug text-ink-950 sm:text-lg">
                    {name}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                {copy.references.privateSummary}
              </p>
            </article>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-ink-500">
            {copy.references.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import { MessageCircle, Phone } from 'lucide-react';
import { telephone1 } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';
import { useSitePreferences } from '@/context/SitePreferences';

export function Carrieres() {
  const { copy } = useSitePreferences();
  const lienCandidature = `https://wa.me/${telephone1.international.replace(/\D/g, '')}?text=${encodeURIComponent(
    copy.careers.applyMessage
  )}`;

  return (
    <section id="carrieres" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="rounded-[1.75rem] border border-paper-200 bg-paper-50 p-6 sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
                {copy.careers.eyebrow}
              </p>
              <h2 className="mt-3 max-w-2xl font-display text-2xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-3xl">
                {copy.careers.title}
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">
                {copy.careers.intro}
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 lg:mt-0 lg:items-end">
              <a
                href={lienCandidature}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-xl bg-electric-600 px-5 py-3 font-bold text-white transition-colors hover:bg-electric-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {copy.careers.apply}
              </a>
              <a
                href={telephone1.tel}
                className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-xl border border-paper-300 bg-white px-5 py-3 font-bold text-ink-900 transition-colors hover:border-electric-400 hover:text-electric-700"
              >
                <Phone className="h-4 w-4 text-electric-600" aria-hidden="true" />
                {copy.common.call} {telephone1.affichage}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

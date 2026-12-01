import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { localisation, telephone1, telephone2 } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';
import { useSitePreferences } from '@/context/SitePreferences';

export function Contact() {
  const { copy, language } = useSitePreferences();
  return (
    <section id="contact" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
              {copy.contact.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl">
              {copy.contact.title}
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink-600">
              {copy.contact.intro}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-paper-200 bg-paper-50 p-6 shadow-xl shadow-ink-950/[0.04] sm:p-7 lg:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-electric-700">
                {copy.common.directContact}
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={telephone1.tel}
                  className="flex min-h-[5.25rem] items-center gap-4 rounded-xl border border-paper-200 bg-white px-4 py-4 transition-colors hover:border-electric-300"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-electric-500/10">
                    <Phone className="h-4 w-4 text-electric-600" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-extrabold text-ink-950">
                      {telephone1.affichage}
                    </span>
                    <span className="block text-xs text-ink-500">{copy.common.phone}</span>
                  </span>
                </a>
                <a
                  href={telephone2.tel}
                  className="flex min-h-[5.25rem] items-center gap-4 rounded-xl border border-paper-200 bg-white px-4 py-4 transition-colors hover:border-electric-300"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-electric-500/10">
                    <Phone className="h-4 w-4 text-electric-600" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-extrabold text-ink-950">
                      {telephone2.affichage}
                    </span>
                    <span className="block text-xs text-ink-500">{copy.common.phone}</span>
                  </span>
                </a>
                <a
                  href={`https://wa.me/${telephone1.international.replace(/\D/g, '')}?text=${encodeURIComponent(copy.contact.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[5.25rem] items-center gap-4 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-4 transition-colors hover:border-cyan-500 sm:col-span-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-400/15">
                    <MessageCircle className="h-4 w-4 text-electric-700" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-extrabold text-ink-950">
                      {copy.common.whatsapp} — {telephone1.affichage}
                    </span>
                    <span className="block text-xs text-ink-600">{copy.contact.writeWhatsapp}</span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div
            id="localisation"
            className="mt-16 scroll-mt-24 border-t border-paper-200 pt-12 lg:mt-20 lg:pt-14"
          >
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-12">
              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-electric-700">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {copy.contact.location}
                </p>
                <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-3xl">
                  {copy.contact.locationTitle}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-ink-600">
                  <strong className="font-semibold text-ink-900">{localisation.adresse}</strong>
                  <span className="mt-2 block">
                    {copy.contact.mapDirections}
                  </span>
                </p>
                <a
                  href={localisation.itineraire}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-electric-600 px-5 py-3 font-bold text-white shadow-lg shadow-electric-600/15 transition duration-300 hover:-translate-y-0.5 hover:bg-electric-700"
                >
                  {copy.contact.directions}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-paper-200 bg-paper-100 p-1.5 shadow-xl shadow-ink-950/10 sm:aspect-video">
                <iframe
                  src={localisation.mapsEmbed.replace('!1sfr!2sus', `!1s${language}!2sus`)}
                  title={copy.contact.mapTitle}
                  width="400"
                  height="300"
                  className="absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)] rounded-[0.85rem] border-0"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  style={{ border: 0 }}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

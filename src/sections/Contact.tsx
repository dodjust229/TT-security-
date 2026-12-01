import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { localisation, telephone1, telephone2 } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Contact() {
  return (
    <section id="contact" className="grain relative overflow-hidden bg-nuit-900 py-24 lg:py-32">
      <img
        aria-hidden="true"
        src="/tt-security-logo.png"
        alt=""
        className="pointer-events-none absolute -bottom-24 -left-16 hidden w-[min(42vw,32rem)] opacity-[0.035] mix-blend-screen lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
              05 — Contact
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Parlons de <span className="text-vert-400">votre sécurité.</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-nuit-100">
              Présentez votre besoin à TT SECURITY SARL et échangez directement avec notre équipe.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-white/10 bg-nuit-950/80 p-6 shadow-2xl shadow-black/30 sm:p-7 lg:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vert-400">
                Contact direct
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={telephone1.tel}
                  className="flex min-h-[5.25rem] items-center gap-4 rounded-xl border border-white/10 bg-nuit-900/60 px-4 py-4 transition hover:border-vert-500/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vert-500/15">
                    <Phone className="h-4 w-4 text-vert-400" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-extrabold text-white">
                      {telephone1.affichage}
                    </span>
                    <span className="block text-xs text-nuit-300">Téléphone</span>
                  </span>
                </a>
                <a
                  href={telephone2.tel}
                  className="flex min-h-[5.25rem] items-center gap-4 rounded-xl border border-white/10 bg-nuit-900/60 px-4 py-4 transition hover:border-vert-500/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vert-500/15">
                    <Phone className="h-4 w-4 text-vert-400" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-extrabold text-white">
                      {telephone2.affichage}
                    </span>
                    <span className="block text-xs text-nuit-300">Téléphone</span>
                  </span>
                </a>
                <a
                  href={telephone1.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[5.25rem] items-center gap-4 rounded-xl border border-vert-500/30 bg-vert-500/10 px-4 py-4 transition hover:border-vert-400 sm:col-span-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vert-500/20">
                    <MessageCircle className="h-4 w-4 text-vert-400" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-extrabold text-white">
                      WhatsApp — {telephone1.affichage}
                    </span>
                    <span className="block text-xs text-nuit-300">Écrire à TT SECURITY</span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div
            id="localisation"
            className="mt-16 scroll-mt-24 border-t border-white/10 pt-12 lg:mt-20 lg:pt-14"
          >
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-12">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-vert-400">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Localisation
                </p>
                <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  TT SECURITY à <span className="text-vert-400">Cotonou.</span>
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-nuit-100">
                  Retrouvez TT SECURITY SARL sur sa carte Google Maps et obtenez votre itinéraire
                  depuis votre position.
                </p>
                <a
                  href={localisation.itineraire}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-vert-500 px-5 py-3 font-semibold text-nuit-950 shadow-lg shadow-vert-500/15 transition hover:-translate-y-0.5 hover:bg-vert-400"
                >
                  Obtenir l’itinéraire
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-nuit-950 p-1.5 shadow-2xl shadow-black/30 sm:aspect-video">
                <iframe
                  src={localisation.mapsEmbed}
                  title="Carte Google Maps officielle de TT SECURITY SARL à Cotonou"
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

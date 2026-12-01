import { ArrowUpRight, MapPin, ShieldAlert } from 'lucide-react';
import { localisation } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Localisation() {
  return (
    <section
      id="localisation"
      className="grain relative isolate overflow-hidden border-y border-white/10 bg-nuit-900 py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-vert-500/[0.07] blur-[120px]"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            05 — Localisation
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Un repère à <span className="text-vert-400">Cotonou.</span>
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-nuit-100">
            Une ancienne fiche Pages Jaunes indique l’adresse ci-dessous. Elle est publiée ici à
            titre indicatif et reste à confirmer directement auprès de TT SECURITY SARL.
          </p>

          <div className="mt-7 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-vert-300" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-vert-300">
                  Adresse indicative
                </p>
                <address className="mt-3 not-italic leading-relaxed text-white">
                  {localisation.adresse}
                </address>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-nuit-100">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
              <p>
                Source : {localisation.source}. L’emplacement, le repère sur la carte et l’accès
                exact ne sont pas encore vérifiés par l’entreprise.
              </p>
            </div>
          </div>

          <a
            href={localisation.itineraire}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-vert-500 px-5 py-3 font-semibold text-nuit-950 shadow-lg shadow-vert-500/15 transition hover:-translate-y-0.5 hover:bg-vert-400 focus-visible:ring-offset-nuit-900"
          >
            Ouvrir l’itinéraire Google Maps
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <p className="mt-4 max-w-md text-xs leading-relaxed text-nuit-300">
            Google Maps peut afficher un résultat approximatif à partir de cette adresse. Vérifiez
            le lieu avec TT SECURITY avant tout déplacement.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-nuit-950 p-2 shadow-2xl shadow-black/30">
            <div className="pointer-events-none absolute inset-x-2 top-2 z-10 h-16 rounded-t-xl bg-gradient-to-b from-nuit-950/40 to-transparent" />
            <iframe
              src={localisation.mapsEmbed}
              title="Carte Google Maps basée sur l’adresse indicative de TT SECURITY SARL à Cotonou"
              className="h-[22rem] w-full rounded-xl border-0 sm:h-[27rem]"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

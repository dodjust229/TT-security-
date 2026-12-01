import { Phone } from 'lucide-react';
import { telephone1 } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Carrieres() {
  return (
    <section id="carrieres" className="grain relative overflow-hidden bg-nuit-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            03 — Carrières
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Vous souhaitez en savoir plus sur <span className="text-vert-400">les opportunités ?</span>
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-nuit-100">
            Ce site ne publie pas d’offres d’emploi et ne collecte pas de CV. Pour vous renseigner,
            contactez TT SECURITY directement par téléphone.
          </p>
          <a
            href={telephone1.tel}
            className="mt-7 inline-flex items-center gap-2 rounded-lg border border-vert-400/50 px-5 py-3 font-semibold text-white transition hover:bg-vert-500 hover:text-nuit-950"
          >
            <Phone className="h-4 w-4 text-vert-300" aria-hidden="true" />
            Appeler le {telephone1.affichage}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

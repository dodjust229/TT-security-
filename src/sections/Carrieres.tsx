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
            Faites connaître votre <span className="text-vert-400">parcours.</span>
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-nuit-100">
            Les personnes intéressées par les métiers de la surveillance, du gardiennage, de la
            sûreté ou de la garde rapprochée peuvent présenter leur parcours directement à
            TT SECURITY.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-nuit-100">
            Lors de votre appel, précisez votre expérience et le domaine qui vous intéresse afin
            d’orienter votre démarche.
          </p>
          <a
            href={telephone1.tel}
            className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg border border-vert-400/50 px-5 py-3 font-semibold text-white transition hover:bg-vert-500 hover:text-nuit-950"
          >
            <Phone className="h-4 w-4 text-vert-300" aria-hidden="true" />
            <span>
              <span className="block">Appeler le {telephone1.affichage}</span>
              <span className="block text-xs font-normal text-nuit-300">
                Pour présenter votre candidature
              </span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

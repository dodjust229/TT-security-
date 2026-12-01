import { Phone, MessageCircle } from 'lucide-react';
import { telephone1, telephone2 } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Contact() {
  return (
    <section id="contact" className="grain relative overflow-hidden bg-nuit-900 py-24 lg:py-32">
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            06 — Contact
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Parlons de <span className="text-vert-400">votre sécurité.</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-nuit-100">
            Pour un premier échange, appelez l’un des numéros ci-dessous ou écrivez sur WhatsApp.
            Aucun formulaire de collecte n’est proposé sur ce site.
          </p>
          <p className="mt-6 max-w-md border-l-2 border-vert-500 pl-4 text-sm leading-relaxed text-nuit-300">
            Pour votre sécurité, ne transmettez pas de plans de site, codes d’accès, consignes
            détaillées ni autres informations opérationnelles sensibles.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-white/10 bg-nuit-950/80 p-7 shadow-2xl shadow-black/30 lg:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vert-400">
              Contact direct
            </p>
            <div className="mt-6 space-y-3">
              <a
                href={telephone1.tel}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-nuit-900/60 px-5 py-4 transition hover:border-vert-500/50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-vert-500/15">
                  <Phone className="h-4 w-4 text-vert-400" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-lg font-extrabold text-white">
                    {telephone1.affichage}
                  </span>
                  <span className="block text-xs text-nuit-300">Appeler le premier numéro</span>
                </span>
              </a>
              <a
                href={telephone2.tel}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-nuit-900/60 px-5 py-4 transition hover:border-vert-500/50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-vert-500/15">
                  <Phone className="h-4 w-4 text-vert-400" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-lg font-extrabold text-white">
                    {telephone2.affichage}
                  </span>
                  <span className="block text-xs text-nuit-300">Appeler le second numéro</span>
                </span>
              </a>
              <a
                href={telephone1.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-vert-500/30 bg-vert-500/10 px-5 py-4 transition hover:border-vert-400"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-vert-500/20">
                  <MessageCircle className="h-4 w-4 text-vert-400" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-lg font-extrabold text-white">
                    WhatsApp — {telephone1.affichage}
                  </span>
                  <span className="block text-xs text-nuit-300">Ouvrir une conversation</span>
                </span>
              </a>
            </div>
            <p className="mt-6 rounded-lg border border-white/10 bg-nuit-900/60 px-4 py-3 text-xs leading-relaxed text-nuit-300">
              Un formulaire de devis ne sera proposé qu’après validation du dispositif de
              confidentialité et de traitement des demandes.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

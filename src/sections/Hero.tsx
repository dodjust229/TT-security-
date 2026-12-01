import { Shield, Phone, MessageCircle, ArrowDown } from 'lucide-react';
import { telephone1, telephone2 } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Hero() {
  return (
    <section id="accueil" className="grain relative flex min-h-screen items-center overflow-hidden bg-nuit-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 flex items-center overflow-hidden"
      >
        <span className="translate-x-[15%] select-none font-display text-[32vw] font-extrabold leading-none tracking-[-0.12em] text-white/[0.035]">
          TT
        </span>
      </div>
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-vert-500/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-nuit-600/30 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-36 lg:px-8 lg:pt-40">
        <div className="max-w-3xl">
          <p
            className="animate-hero flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-vert-400"
            style={{ animationDelay: '0ms' }}
          >
            <Shield className="h-4 w-4" aria-hidden="true" />
            La sécurité, avec exigence
          </p>
          <h1
            className="animate-hero mt-6 font-display text-[clamp(1.875rem,8vw,3rem)] font-extrabold leading-[1.15] text-white sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '120ms' }}
          >
            Protéger vos biens.
            <br />
            Préserver <span className="text-vert-400">l’essentiel.</span>
          </h1>
          <p
            className="animate-hero mt-6 max-w-xl text-base leading-relaxed text-nuit-100 sm:text-lg"
            style={{ animationDelay: '240ms' }}
          >
            TT SECURITY SARL intervient dans la surveillance des matériels privés et publics, le
            gardiennage, la sûreté des biens meubles et immeubles et la garde rapprochée.
          </p>
          <div
            className="animate-hero mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '360ms' }}
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-vert-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-vert-500/25 transition hover:-translate-y-0.5 hover:bg-vert-400"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Contacter TT SECURITY
            </a>
            <a
              href={telephone1.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-vert-400 hover:text-vert-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Écrire sur WhatsApp
            </a>
          </div>
          <p
            className="animate-hero mt-6 text-sm text-nuit-300"
            style={{ animationDelay: '480ms' }}
          >
            Contact direct :{' '}
            <a href={telephone1.tel} className="font-semibold text-white hover:text-vert-400">
              {telephone1.affichage}
            </a>{' '}
            ·{' '}
            <a href={telephone2.tel} className="font-semibold text-white hover:text-vert-400">
              {telephone2.affichage}
            </a>
          </p>
        </div>
      </div>

      <a
        href="#entreprise"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-nuit-300 transition hover:text-vert-400 sm:flex"
        aria-label="Descendre vers la présentation de l'entreprise"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Découvrir</span>
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}

export function Entreprise() {
  return (
    <section id="entreprise" className="grain relative overflow-hidden bg-nuit-900 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            01 — L’entreprise
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Une présentation fidèle, <span className="text-vert-400">sans approximation.</span>
          </h2>
          <p className="mt-6 leading-relaxed text-nuit-100">
            Le texte intégral « À propos » demandé n’est pas disponible dans les documents du
            projet. Pour ne pas le reconstituer ni en publier une version abrégée, cette présentation
            détaillée attend le contenu source validé par TT SECURITY.
          </p>
          <a
            href="#services"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-vert-300 transition hover:text-white"
          >
            Voir les domaines d’intervention communiqués
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-nuit-950/70 p-7 sm:p-9">
            <span aria-hidden="true" className="absolute -right-4 -top-10 font-display text-8xl font-extrabold tracking-tighter text-white/[0.04] sm:text-9xl">TT</span>
            <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-vert-400">
              Texte institutionnel intégral
            </p>
            <p className="relative mt-6 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
              Source à fournir et à valider avant publication.
            </p>
            <p className="relative mt-4 text-sm leading-relaxed text-nuit-300">
              En attendant, seuls les services communiqués et les moyens de contact confirmés sont
              présentés sur ce site.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { Shield, Phone, MessageCircle, ArrowDown } from 'lucide-react';
import { telephone1, telephone2, services } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Hero() {
  return (
    <section id="accueil" className="grain relative isolate flex min-h-screen items-center overflow-hidden bg-nuit-950">
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-vert-500/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-nuit-600/30 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-24 pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pt-40">
        <div className="min-w-0 max-w-3xl">
          <p
            className="animate-hero flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-vert-400"
            style={{ animationDelay: '0ms' }}
          >
            <Shield className="h-4 w-4" aria-hidden="true" />
            La sécurité, avec exigence
          </p>
          <h1
            className="animate-hero mt-6 font-display text-[clamp(1.875rem,8vw,3rem)] font-extrabold leading-[1.15] text-white sm:text-5xl lg:text-5xl"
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

        <div
          aria-hidden="true"
          className="animate-hero relative hidden lg:block"
          style={{ animationDelay: '520ms' }}
        >
          <div className="hero-orbit relative mx-auto max-w-[31rem]">
            <div className="absolute -inset-8 rounded-full bg-vert-500/[0.08] blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-nuit-700/60 via-nuit-900 to-nuit-950 p-4 shadow-2xl shadow-black/40">
              <div className="absolute inset-4 rounded-[1.5rem] border border-white/[0.07]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(23,163,74,.15),transparent_58%)]" />
              <div className="relative flex min-h-[26rem] flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/5 bg-nuit-950/55 px-8 py-10">
                <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:28px_28px]" />
                <div className="absolute h-72 w-72 rounded-full border border-vert-400/20 shadow-[0_0_100px_rgba(23,163,74,0.12)]" />
                <div className="absolute h-56 w-56 rounded-full border border-white/[0.08]" />
                <div className="relative z-10 rounded-2xl border border-white/70 bg-white p-3 shadow-2xl shadow-black/40">
                  <img
                    src="/tt-security-logo.png"
                    alt=""
                    width={837}
                    height={640}
                    className="poster-mark block w-[min(100%,21rem)] object-contain"
                    decoding="async"
                  />
                </div>
                <p className="relative z-10 mt-7 text-center text-xs font-semibold uppercase tracking-[0.22em] text-vert-300">
                  Surveillance · Gardiennage · Sûreté
                </p>
                <p className="relative z-10 mt-2 text-center text-xs tracking-[0.12em] text-nuit-300">
                  Garde rapprochée
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/10 bg-nuit-950/90 px-4 py-3 shadow-xl shadow-black/30">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-vert-400">
                TT SECURITY SARL
              </span>
              <span className="mt-1 block text-xs text-white/85">Au service des personnes et des biens</span>
            </div>
          </div>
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
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vert-400">
            01 — L’entreprise
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            TT SECURITY SARL,{' '}
            <span className="text-vert-400">au service des personnes et des biens.</span>
          </h2>
          <p className="mt-6 leading-relaxed text-nuit-100">
            TT SECURITY SARL est une société exerçant dans les domaines de la surveillance des
            matériels privés et publics, du gardiennage, de la sûreté des biens meubles et immeubles
            ainsi que de la garde rapprochée.
          </p>
          <p className="mt-4 leading-relaxed text-nuit-100">
            Présente depuis plusieurs années dans le secteur de la sécurité, la société a accompagné
            différentes organisations publiques et privées dans leurs besoins de surveillance et de
            protection.
          </p>
          <a
            href="#services"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-vert-300 transition hover:text-white"
          >
            Découvrir les domaines d’intervention
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-nuit-950/70 p-7 sm:p-9">
            <img
              aria-hidden="true"
              src="/tt-security-logo.png"
              alt=""
              className="pointer-events-none absolute -right-8 -top-7 w-44 opacity-[0.08] mix-blend-multiply"
            />
            <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-vert-400">
              Domaines d’intervention
            </p>
            <ul className="relative mt-6 space-y-3">
              {services.map((service) => (
                <li key={service.numero} className="flex gap-3 text-sm leading-relaxed text-nuit-100">
                  <span className="font-display font-bold text-vert-400">{service.numero}</span>
                  <span>{service.titre}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

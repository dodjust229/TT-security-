import { ArrowDown, ArrowUpRight, Shield } from 'lucide-react';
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
            Sécurité Tout Territoire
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
            TT SECURITY SARL accompagne les acteurs publics et privés dans la protection de leurs
            personnes, de leurs matériels et de leurs biens.
          </p>
          <div
            className="animate-hero mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '360ms' }}
          >
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-vert-500 px-6 py-3.5 font-semibold text-nuit-950 shadow-lg shadow-vert-500/25 transition hover:-translate-y-0.5 hover:bg-vert-400"
            >
              Découvrir nos expertises
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-vert-400 hover:text-vert-400"
            >
              Contacter TT SECURITY
            </a>
          </div>
        </div>

        <div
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
                <div className="relative z-10 w-full max-w-[25rem]">
                  <span
                    aria-hidden="true"
                    className="logo-backdrop absolute inset-[-2rem] rounded-full"
                  />
                  <img
                    src="/tt-security-logo.png"
                    alt="Logo TT SECURITY"
                    width={837}
                    height={640}
                    className="poster-mark relative block w-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.2)]"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#vitrine"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-nuit-300 transition hover:text-vert-400 sm:flex"
        aria-label="Découvrir l’identité de TT SECURITY"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Tout Territoire</span>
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
            Plus de 15 ans d’expérience au service de{' '}
            <span className="text-vert-400">la sécurité.</span>
          </h2>
          <p className="mt-6 leading-relaxed text-nuit-100">
            TT SECURITY SARL accompagne les acteurs publics et privés dans leurs besoins de
            surveillance et de protection. Son expérience s’exprime à travers quatre domaines :
            surveillance des matériels privés et publics, gardiennage, sûreté des biens meubles et
            immeubles et garde rapprochée.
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
          <div className="relative isolate flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-nuit-800/80 via-nuit-950 to-nuit-950 p-7 sm:p-9">
            <img
              aria-hidden="true"
              src="/tt-security-logo.png"
              alt=""
              className="pointer-events-none absolute -right-8 -top-7 w-56 opacity-[0.08] mix-blend-screen"
            />
            <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-vert-400">
              L’expérience TT SECURITY
            </p>
            <div className="relative mt-10 flex items-end gap-4">
              <span className="font-display text-8xl font-extrabold leading-none tracking-tight text-white sm:text-9xl">
                15<span className="text-vert-400">+</span>
              </span>
              <span className="mb-3 max-w-24 text-sm font-medium leading-snug text-nuit-100">
                années d’expérience
              </span>
            </div>
            <p className="relative mt-7 max-w-sm border-t border-white/10 pt-5 text-sm leading-relaxed text-nuit-100">
              Une expérience mise au service des personnes, des matériels et des biens.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

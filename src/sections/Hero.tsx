import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export function Hero() {
  return (
    <section id="accueil" className="relative isolate overflow-hidden bg-paper-50 pt-14 lg:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_83%_18%,rgba(75,210,245,0.2),transparent_34%),radial-gradient(ellipse_at_5%_92%,rgba(59,103,245,0.1),transparent_32%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(17,28,54,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(17,28,54,.035)_1px,transparent_1px)] [background-size:48px_48px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 py-8 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-20">
        <div className="min-w-0 max-w-3xl">
          <p
            className="animate-hero flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-electric-700 sm:text-sm"
            style={{ animationDelay: '0ms' }}
          >
            <span
              className="h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_0_5px_rgba(23,184,229,.13)]"
              aria-hidden="true"
            />
            Sécurité Tout Territoire
          </p>
          <h1
            className="animate-hero mt-6 max-w-3xl font-display text-[clamp(2.6rem,6.1vw,5.25rem)] font-extrabold leading-[1.04] tracking-tight text-ink-950"
            style={{ animationDelay: '80ms' }}
          >
            Protéger vos biens.
            <br />
            Préserver <span className="text-electric-600">l’essentiel.</span>
          </h1>
          <p
            className="animate-hero mt-6 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            TT SECURITY SARL met son expérience au service de la surveillance des matériels, du
            gardiennage, de la sûreté des biens et de la protection rapprochée des personnes.
          </p>
          <div
            className="animate-hero mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#devis"
              className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-xl bg-electric-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-electric-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-electric-700"
            >
              Demander un devis
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-xl border border-paper-300 bg-white/70 px-6 py-3.5 font-bold text-ink-900 transition duration-300 hover:-translate-y-0.5 hover:border-electric-400 hover:text-electric-700"
            >
              Découvrir nos expertises
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="animate-hero relative" style={{ animationDelay: '180ms' }}>
          <figure className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] border border-paper-200 bg-ink-950 shadow-2xl shadow-ink-950/15 sm:aspect-[5/4] lg:aspect-[0.92]">
            <img
              src="/tt-security-premises-hero.png"
              alt="Entrée des locaux TT SECURITY avec véhicule de service"
              width={1365}
              height={910}
              className="h-full w-full object-cover"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-950/70 to-transparent" />
            <figcaption className="absolute bottom-5 left-5 rounded-xl border border-white/20 bg-ink-950/75 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
              Présence professionnelle
            </figcaption>
          </figure>
        </div>
      </div>

      <a
        href="#entreprise"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-ink-500 transition-colors hover:text-electric-700 lg:flex"
        aria-label="Découvrir TT SECURITY"
      >
        <span>Découvrir</span>
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}

export function Entreprise() {
  return (
    <section id="entreprise" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
            À propos de TT SECURITY
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-4xl">
            Une entreprise de sécurité, ancrée dans la durée.
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-ink-600">
            Depuis plus de 15 ans, TT SECURITY SARL évolue dans le domaine de la sécurité privée au
            Bénin. Son expérience s’appuie sur quatre domaines d’intervention : la surveillance des
            matériels privés et publics, le gardiennage, la sûreté des biens meubles et immeubles
            ainsi que la garde rapprochée.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">
            À travers ces activités, l’entreprise répond aux besoins de protection des organisations,
            de leurs installations, de leurs équipements et des personnes.
          </p>
          <a
            href="#services"
            className="mt-7 inline-flex min-h-11 items-center gap-2 font-bold text-electric-700 transition-colors hover:text-electric-500"
          >
            Découvrir les expertises
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative isolate flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-ink-950 p-7 text-white shadow-xl shadow-ink-950/10 sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-16 h-64 w-64 rounded-full border border-cyan-300/15"
            />
            <div
              aria-hidden="true"
              className="absolute -right-1 -top-7 h-48 w-48 rounded-full border border-electric-300/15"
            />
            <p className="relative text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
              L’expérience TT SECURITY
            </p>
            <div className="relative mt-10 flex items-end gap-4">
              <span className="font-display text-8xl font-extrabold leading-none tracking-tight text-white sm:text-9xl">
                15<span className="text-cyan-300">+</span>
              </span>
              <span className="mb-3 max-w-24 text-sm font-medium leading-snug text-white/75">
                années d’expérience
              </span>
            </div>
            <p className="relative mt-7 max-w-sm border-t border-white/15 pt-5 text-sm leading-relaxed text-white/75">
              Une expérience construite dans le domaine de la surveillance et de la protection des
              personnes et des biens.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

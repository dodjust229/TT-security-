import { useEffect, useRef, useState } from 'react';
import { ArrowDown, CarFront, Home, ShieldCheck } from 'lucide-react';
import { LogoMark } from '@/components/Header';
import { Reveal } from '@/components/Reveal';

const domaines = [
  { label: 'Surveillance', icon: ShieldCheck },
  { label: 'Gardiennage', icon: Home },
  { label: 'Garde rapprochée', icon: CarFront },
];

export function Vitrine() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mouvement, setMouvement] = useState(0);

  useEffect(() => {
    let frame = 0;
    const updateMovement = () => {
      const section = sectionRef.current;
      if (section) {
        const center = section.getBoundingClientRect().top + section.offsetHeight / 2;
        const distance = window.innerHeight / 2 - center;
        setMouvement(Math.max(-28, Math.min(28, distance * 0.08)));
      }
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateMovement);
    };
    updateMovement();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vitrine"
      className="grain relative isolate overflow-hidden bg-[#bdeaf1] py-24 lg:min-h-[90vh] lg:py-32"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.72),transparent_32%),linear-gradient(120deg,#bdeaf1_0%,#d8f3f4_48%,#9bdde7_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(7,26,45,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(7,26,45,.12)_1px,transparent_1px)] [background-size:36px_36px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-nuit-800">Vitrine TT SECURITY</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-extrabold leading-[1.08] text-nuit-950 sm:text-5xl">
            Une identité qui se reconnaît au premier regard.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-nuit-800">
            Le symbole de l’affiche devient un repère vivant du site : il se détache, respire et
            accompagne le mouvement de la page comme un petit cœur visuel.
          </p>
          <a
            href="#services"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-nuit-950 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-nuit-800"
          >
            Découvrir nos domaines <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="relative flex min-h-[560px] items-center justify-center [perspective:1200px] sm:min-h-[640px]">
          <div
            aria-hidden="true"
            className="absolute h-[420px] w-[420px] rounded-full bg-vert-500/25 blur-[85px] sm:h-[520px] sm:w-[520px]"
          />
          <div
            className="poster-card relative w-full max-w-[420px] rounded-[28px] border border-white/80 bg-white p-4 shadow-2xl shadow-nuit-900/25 sm:p-5"
            style={{ transform: `translate3d(0, ${mouvement}px, 0) rotateX(${mouvement * -0.05}deg) rotateY(${mouvement * 0.035}deg)` }}
          >
            <div className="rounded-[20px] border-[5px] border-nuit-700 bg-white p-4 sm:p-5">
              <div className="flex items-center gap-3 border-b-2 border-vert-500 pb-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-vert-500/30">
                  <LogoMark className="h-full w-full poster-mark" />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold leading-none text-vert-600 sm:text-2xl">TT <span className="text-nuit-700">SECURITY</span></p>
                  <p className="mt-1 text-[9px] font-bold uppercase leading-tight tracking-[0.08em] text-nuit-700">Sécurité · Garde rapprochée · Gardiennage</p>
                  <p className="text-[9px] font-bold uppercase leading-tight tracking-[0.08em] text-nuit-700">Surveillance des biens et des personnes</p>
                </div>
              </div>
              <div className="mt-5 border-y-4 border-vert-600 py-4 text-center">
                <p className="font-display text-xl font-extrabold uppercase leading-tight text-nuit-800 sm:text-2xl">La sécurité au service</p>
                <p className="font-display text-xl font-extrabold uppercase leading-tight text-vert-600 sm:text-2xl">des personnes et des biens.</p>
              </div>
              <div className="mt-5 grid gap-3">
                {domaines.map(({ label, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3 rounded-lg bg-nuit-800 px-4 py-3 text-white">
                    <Icon className="h-5 w-5 text-vert-300" aria-hidden="true" />
                    <span className="font-display text-sm font-bold uppercase tracking-wide">{label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 bg-vert-600 px-4 py-3 text-center text-sm font-extrabold uppercase tracking-wide text-white">
                TT SECURITY — BÉNIN
              </div>
              <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-nuit-700">06 BP 2076 Cotonou · République du Bénin</p>
            </div>
          </div>
          <div aria-hidden="true" className="absolute -bottom-2 -left-1 hidden h-28 w-28 rounded-2xl border border-white/50 bg-white/30 backdrop-blur sm:block" style={{ transform: `translateY(${mouvement * -0.7}px) rotate(-12deg)` }} />
          <div aria-hidden="true" className="absolute -right-3 top-8 hidden h-20 w-20 rounded-full border-4 border-vert-500/40 sm:block" style={{ transform: `translateY(${mouvement * 0.8}px)` }} />
        </div>
      </div>
    </section>
  );
}

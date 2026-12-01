import { ArrowUpRight, Check } from 'lucide-react';
import { telephone1 } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

const messageDevis = encodeURIComponent(
  [
    'Bonjour TT SECURITY, je souhaite demander un devis professionnel.',
    '',
    'Organisation :',
    'Nom du contact :',
    'Téléphone ou e-mail :',
    'Prestation souhaitée :',
    'Ville et localisation du site :',
    'Période ou durée :',
    'Description du besoin :',
  ].join('\n')
);

const lienDevis = `https://wa.me/${telephone1.international.replace(/\D/g, '')}?text=${messageDevis}`;

const elementsDevis = [
  'La prestation recherchée',
  'La localisation et les caractéristiques du site',
  'La période et la durée souhaitées',
] as const;

export function Devis() {
  return (
    <section id="devis" className="bg-ink-950 py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
            Demande de devis
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            Parlons de votre projet de sécurité.
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-white/75">
            Chaque besoin de sécurité dépend de l’environnement, des biens à protéger et des
            exigences de l’organisation. Présentez votre projet à TT SECURITY SARL afin d’engager un
            échange adapté à votre situation.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-white">
              Pour préparer votre demande
            </h3>
            <ul className="mt-5 space-y-3">
              {elementsDevis.map((element) => (
                <li key={element} className="flex items-start gap-3 text-sm leading-relaxed text-white/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-300/15 text-cyan-300">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {element}
                </li>
              ))}
            </ul>
            <a
              href={lienDevis}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 font-bold text-ink-950 transition duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              Préparer ma demande sur WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              Un message prérempli s’ouvrira dans WhatsApp. Vous pourrez le vérifier et l’envoyer.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

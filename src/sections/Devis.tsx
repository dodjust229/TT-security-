import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { telephone1 } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';

export function Devis() {
  const [organisation, setOrganisation] = useState('');
  const [contact, setContact] = useState('');
  const [telephone, setTelephone] = useState('');
  const [prestation, setPrestation] = useState('');
  const [localisation, setLocalisation] = useState('');
  const [periode, setPeriode] = useState('');
  const [besoin, setBesoin] = useState('');

  const soumettre = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = encodeURIComponent(
      [
        'Bonjour TT SECURITY, je souhaite demander un devis professionnel.',
        '',
        `Organisation : ${organisation}`,
        `Nom du contact : ${contact}`,
        `Téléphone : ${telephone}`,
        `Prestation souhaitée : ${prestation}`,
        `Ville et localisation du site : ${localisation}`,
        `Période ou durée : ${periode}`,
        `Description du besoin : ${besoin}`,
      ].join('\n')
    );
    window.open(
      `https://wa.me/${telephone1.international.replace(/\D/g, '')}?text=${message}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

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
              Préparez votre demande
            </h3>
            <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={soumettre}>
              <label className="text-xs font-bold text-white/75">
                Organisation
                <input
                  required
                  value={organisation}
                  onChange={(event) => setOrganisation(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75">
                Nom du contact
                <input
                  required
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75">
                Téléphone
                <input
                  required
                  type="tel"
                  value={telephone}
                  onChange={(event) => setTelephone(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75">
                Prestation
                <select
                  required
                  value={prestation}
                  onChange={(event) => setPrestation(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                >
                  <option value="">Sélectionner</option>
                  <option>Surveillance des matériels privés et publics</option>
                  <option>Gardiennage</option>
                  <option>Sûreté des biens meubles et immeubles</option>
                  <option>Garde rapprochée</option>
                </select>
              </label>
              <label className="text-xs font-bold text-white/75 sm:col-span-2">
                Ville et localisation du site
                <input
                  required
                  value={localisation}
                  onChange={(event) => setLocalisation(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75 sm:col-span-2">
                Période ou durée
                <input
                  required
                  value={periode}
                  onChange={(event) => setPeriode(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75 sm:col-span-2">
                Description du besoin
                <textarea
                  required
                  rows={4}
                  value={besoin}
                  onChange={(event) => setBesoin(event.target.value)}
                  className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-white px-3 py-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <button
                type="submit"
                className="mt-1 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 font-bold text-ink-950 transition duration-300 hover:-translate-y-0.5 hover:bg-white sm:col-span-2"
              >
                Préparer ma demande sur WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              WhatsApp s’ouvrira avec les informations complétées. La demande n’est envoyée qu’après votre validation dans WhatsApp.
            </p>
            <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/60">
              Pour votre sécurité, ne transmettez pas de plans de sites, codes d’accès, consignes
              détaillées ou informations opérationnelles sensibles par WhatsApp.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { telephone1 } from '@/data/institutionnel';
import { Reveal } from '@/components/Reveal';
import { useSitePreferences } from '@/context/SitePreferences';

export function Devis() {
  const { copy } = useSitePreferences();
  const prestationGroups = copy.services.groups;
  const [organisation, setOrganisation] = useState('');
  const [contact, setContact] = useState('');
  const [telephone, setTelephone] = useState('');
  const [prestationIndex, setPrestationIndex] = useState('');
  const [localisation, setLocalisation] = useState('');
  const [periode, setPeriode] = useState('');
  const [besoin, setBesoin] = useState('');

  const soumettre = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = encodeURIComponent(
      [
        copy.quote.whatsappMessage[0],
        '',
        `${copy.quote.whatsappMessage[2]} ${organisation}`,
        `${copy.quote.whatsappMessage[3]} ${contact}`,
        `${copy.quote.whatsappMessage[4]} ${telephone}`,
        `${copy.quote.whatsappMessage[5]} ${
          prestationIndex === ''
            ? ''
            : prestationGroups[Number(prestationIndex.split(':')[0])]?.items[
                Number(prestationIndex.split(':')[1])
              ]?.title ?? ''
        }`,
        `${copy.quote.whatsappMessage[6]} ${localisation}`,
        `${copy.quote.whatsappMessage[7]} ${periode}`,
        `${copy.quote.whatsappMessage[8]} ${besoin}`,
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
            {copy.quote.eyebrow}
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            {copy.quote.title}
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-white/75">
            {copy.quote.intro}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-white">
              {copy.quote.formTitle}
            </h3>
            <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={soumettre}>
              <label className="text-xs font-bold text-white/75">
                {copy.quote.organisation}
                <input
                  required
                  autoComplete="organization"
                  value={organisation}
                  onChange={(event) => setOrganisation(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75">
                {copy.quote.contactName}
                <input
                  required
                  autoComplete="name"
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75">
                {copy.quote.telephone}
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  value={telephone}
                  onChange={(event) => setTelephone(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75">
                {copy.quote.service}
                <select
                  required
                  value={prestationIndex}
                  onChange={(event) => setPrestationIndex(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                >
                  <option value="">{copy.quote.choose}</option>
                  {prestationGroups.map((group, groupIndex) => (
                    <optgroup key={group.title} label={group.title}>
                      {group.items.map((service, itemIndex) => (
                        <option key={service.title} value={`${groupIndex}:${itemIndex}`}>
                          {service.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <label className="text-xs font-bold text-white/75 sm:col-span-2">
                {copy.quote.site}
                <input
                  required
                  value={localisation}
                  onChange={(event) => setLocalisation(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75 sm:col-span-2">
                {copy.quote.period}
                <input
                  required
                  value={periode}
                  onChange={(event) => setPeriode(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white px-3 text-sm text-ink-950 outline-none focus:border-cyan-300"
                />
              </label>
              <label className="text-xs font-bold text-white/75 sm:col-span-2">
                {copy.quote.needs}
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
                {copy.quote.submit}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              {copy.quote.whatsappNotice}
            </p>
            <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/60">
              {copy.quote.sensitiveNotice}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

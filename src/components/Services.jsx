import { ArrowUpRight, Cog, Gift, LampDesk, ScanLine } from 'lucide-react';
import { SERVICES } from '../data/content';

const ICONS = { Gift, Cog, LampDesk, ScanLine };

export default function Services({ lang, t, onSelectService }) {
  return (
    <section id="services" className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
            {t.services.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((svc) => {
            const Icon = ICONS[svc.icon] || Cog;
            const copy = lang === 'fr' ? svc.fr : svc.en;
            return (
              <article
                key={svc.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={svc.image}
                    alt={copy.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900/90 text-brand-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-900 shadow-sm">
                    {t.services.from} {svc.price} MAD
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base font-bold text-slate-900">{copy.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{copy.desc}</p>
                  <button
                    type="button"
                    onClick={() => onSelectService(svc)}
                    className="mt-4 inline-flex items-center justify-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-900 transition hover:bg-brand-500 hover:text-slate-950"
                  >
                    {t.services.cta}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

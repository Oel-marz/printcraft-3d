import { ArrowUpRight, Layers } from 'lucide-react';
import { GALLERY } from '../data/content';

export default function Gallery({ lang, t, onOrderSimilar }) {
  return (
    <section id="gallery" className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600">
            {t.gallery.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
            {t.gallery.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY.map((item) => {
            const copy = lang === 'fr' ? item.fr : item.en;
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={copy.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                    <Layers className="h-3 w-3 text-brand-400" />
                    {item.material}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-slate-900">{copy.title}</h3>
                    <span className="shrink-0 font-mono text-xs font-bold text-brand-600">
                      {item.priceMad} MAD
                    </span>
                  </div>
                  <p className="mt-1 flex-1 text-xs text-slate-600">{copy.note}</p>
                  <button
                    type="button"
                    onClick={() => onOrderSimilar(item)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-500 hover:text-slate-950"
                  >
                    {t.gallery.orderSimilar}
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

import { ArrowRight, ScanLine } from 'lucide-react';

export default function Hero({ t, onStartOrder, onRequestScan }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-75" />
      <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-brand-100/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 font-mono text-[11px] font-semibold text-brand-700">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            {t.hero.badge}
          </span>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl">
            {t.hero.title}
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
            {t.hero.sub}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStartOrder}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-brand-400"
            >
              {t.hero.ctaOrder}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onRequestScan}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <ScanLine className="h-4 w-4 text-brand-400" />
              {t.hero.ctaScan}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {t.hero.highlights.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-soft">
            <img
              src="/images/hero-printer.jpg"
              alt="PrintCraft 3D printer creating a precision prototype"
              className="aspect-[16/11] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

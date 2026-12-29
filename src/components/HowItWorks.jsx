import { Printer, ScanLine, Truck, Upload } from 'lucide-react';

const ICONS = [Upload, ScanLine, Printer, Truck];

export default function HowItWorks({ t }) {
  return (
    <section id="steps" className="border-y border-slate-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600">
            {t.steps.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
            {t.steps.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.list.map((step, i) => {
            const Icon = ICONS[i] || Printer;
            return (
              <div
                key={step.num}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-brand-300 hover:bg-white hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-brand-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xl font-bold text-slate-300">{step.num}</span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

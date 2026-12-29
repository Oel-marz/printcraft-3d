import { useState } from 'react';
import { Box, ChevronDown, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE } from '../config';

export default function Footer({ lang, t }) {
  const [openIdx, setOpenIdx] = useState(0);
  const waUrl = `https://wa.me/${SITE.whatsapp}`;

  return (
    <>
      <section id="faq" className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.faq.title}
          </h2>
          <div className="mt-7 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {t.faq.items.map((item, idx) => {
              const open = openIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-slate-900">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        open ? 'rotate-180 text-brand-600' : ''
                      }`}
                    />
                  </button>
                  {open && <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-slate-950">
                  <Box className="h-5 w-5" />
                </span>
                <span className="font-display text-lg font-bold text-white">{SITE.name}</span>
                <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-400">
                  {SITE.program}
                </span>
              </div>
              <p className="mt-3 max-w-md text-sm text-slate-400">{t.footer.desc}</p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-brand-400"
              >
                <MessageCircle className="h-4 w-4" />
                {t.footer.waBtn}
              </a>
            </div>

            <div className="space-y-2.5 text-sm md:col-span-6 md:justify-self-end">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <div>
                  <p className="font-semibold text-white">
                    {lang === 'fr' ? SITE.cityFr : SITE.cityEn}
                  </p>
                  <p className="text-xs text-slate-400">{t.footer.nationwide}</p>
                </div>
              </div>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-white">
                <Phone className="h-4 w-4 text-brand-400" />
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 hover:text-white">
                <Mail className="h-4 w-4 text-brand-400" />
                {SITE.email}
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white"
              >
                <Instagram className="h-4 w-4 text-brand-400" />
                {SITE.instagram}
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-800 pt-5 text-xs text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}
            </p>
            <p>{t.footer.demoNote}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

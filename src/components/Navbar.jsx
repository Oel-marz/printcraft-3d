import { useState } from 'react';
import { Box, ClipboardList, Globe, Menu, X } from 'lucide-react';
import { SITE } from '../config';

export default function Navbar({ lang, onToggleLang, t, ordersCount, onOpenOrders }) {
  const [open, setOpen] = useState(false);
  const links = [
    { href: '#services', label: t.nav.services },
    { href: '#order', label: t.nav.order },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#steps', label: t.nav.steps },
    { href: '#faq', label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-brand-400">
            <Box className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-base font-bold text-slate-900">{SITE.name}</p>
            <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500">
              {SITE.program}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-brand-600" />
            <span className={lang === 'fr' ? 'text-slate-900' : 'text-slate-400'}>FR</span>
            <span className="text-slate-300">/</span>
            <span className={lang === 'en' ? 'text-slate-900' : 'text-slate-400'}>EN</span>
          </button>

          <button
            type="button"
            onClick={onOpenOrders}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            <ClipboardList className="h-3.5 w-3.5 text-brand-400" />
            <span className="hidden sm:inline">{t.nav.orders}</span>
            <span className="rounded-full bg-brand-500 px-1.5 py-0.5 font-mono text-[11px] font-bold leading-none text-slate-950">
              {ordersCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

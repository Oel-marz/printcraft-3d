import { RotateCcw, ScanLine, Trash2, UploadCloud, X } from 'lucide-react';
import { COLORS } from '../data/content';

const STATUS_KEYS = ['pending', 'quoted', 'printing', 'ready', 'delivered'];
const BADGE_CLASS = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  quoted: 'bg-blue-50 text-blue-700 border-blue-200',
  printing: 'bg-brand-50 text-brand-700 border-brand-200',
  ready: 'bg-violet-50 text-violet-700 border-violet-200',
  delivered: 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function OrdersDrawer({
  open,
  onClose,
  lang,
  t,
  orders,
  onUpdateStatus,
  onDelete,
  onReset,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">{t.orders.title}</h2>
            <p className="text-xs text-slate-500">{t.orders.sub}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.orders.reset}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
          {orders.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              {t.orders.empty}
            </p>
          ) : (
            orders.map((o) => {
              const color = COLORS.find((c) => c.id === o.colorId);
              return (
                <article
                  key={o.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-slate-900">{o.id}</span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                            BADGE_CLASS[o.status] || BADGE_CLASS.pending
                          }`}
                        >
                          {t.orders.statuses[o.status]}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                          {o.mode === 'no' ? (
                            <ScanLine className="h-2.5 w-2.5 text-brand-600" />
                          ) : (
                            <UploadCloud className="h-2.5 w-2.5 text-brand-600" />
                          )}
                          {o.mode === 'no' ? t.orders.scanTag : t.orders.printTag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-bold text-slate-900">{o.name}</p>
                      <p className="text-xs text-slate-500">
                        {o.city} · {o.phone}
                      </p>
                    </div>
                    <p className="shrink-0 font-mono text-xs font-bold text-brand-700">
                      {o.estimateMin}–{o.estimateMax} MAD
                    </p>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] text-slate-600">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-semibold">
                      {o.material}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5">
                      {lang === 'fr' ? color?.fr : color?.en}
                    </span>
                    {o.mode === 'yes' ? (
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-mono">×{o.qty}</span>
                    ) : (
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-mono">
                        {o.dims?.w}×{o.dims?.d}×{o.dims?.h}mm
                      </span>
                    )}
                    {o.fileName && (
                      <span className="truncate rounded bg-brand-50 px-2 py-0.5 font-mono text-brand-700">
                        {o.fileName}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                    <select
                      value={o.status}
                      onChange={(e) => onUpdateStatus(o.id, e.target.value)}
                      className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-800 focus:border-brand-500 focus:outline-none"
                    >
                      {STATUS_KEYS.map((k) => (
                        <option key={k} value={k}>
                          {t.orders.statuses[k]}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => onDelete(o.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      aria-label="Delete order"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}

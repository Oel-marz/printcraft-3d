import { useRef, useState } from 'react';
import {
  CheckCircle2,
  FileBox,
  ImagePlus,
  MessageCircle,
  Minus,
  Package,
  Plus,
  Save,
  ScanLine,
  Store,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { COLORS, MATERIALS } from '../data/content';
import { buildWhatsAppLink, calculateOrderEstimate } from '../utils/estimate';

export default function SmartOrderForm({
  lang,
  t,
  form,
  onChange,
  onSaveOrder,
  onOpenOrders,
  onReset,
}) {
  const fileRef = useRef(null);
  const [error, setError] = useState('');
  const [savedOrder, setSavedOrder] = useState(null);

  const est = calculateOrderEstimate(form);

  const handleFile = (file) => {
    if (!file) return;
    onChange({ fileName: file.name });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError(t.form.errContact);
      return;
    }
    setError('');
    const saved = onSaveOrder({ ...form, estimateMin: est.min, estimateMax: est.max });
    setSavedOrder(saved);
  };

  const handleWhatsApp = () => {
    const url = buildWhatsAppLink(form, est, lang);
    onSaveOrder({
      ...form,
      name: form.name.trim() || 'WhatsApp Inquiry',
      phone: form.phone.trim() || 'via WhatsApp',
      estimateMin: est.min,
      estimateMax: est.max,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="order" className="border-y border-slate-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600">
            {t.form.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
            {t.form.title}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{t.form.sub}</p>
        </div>

        <form onSubmit={handleSave} className="mt-8 grid gap-7 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Branching Form */}
          <div className="space-y-5 lg:col-span-8">
            {/* Step 1: YES / NO Question */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="font-display text-base font-bold text-slate-900">{t.form.question}</p>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setSavedOrder(null);
                    onChange({ mode: 'yes', fileName: '' });
                  }}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                    form.mode === 'yes'
                      ? 'border-brand-500 bg-white shadow-sm ring-2 ring-brand-500/25'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      form.mode === 'yes' ? 'bg-brand-500 text-slate-950' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <UploadCloud className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.form.yesTitle}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{t.form.yesSub}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSavedOrder(null);
                    onChange({ mode: 'no', fileName: '' });
                  }}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                    form.mode === 'no'
                      ? 'border-slate-900 bg-white shadow-sm ring-2 ring-slate-900/15'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      form.mode === 'no' ? 'bg-slate-900 text-brand-400' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <ScanLine className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.form.noTitle}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{t.form.noSub}</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Conditional Branch */}
            {form.mode === 'yes' ? (
              <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                {/* 3D File Upload */}
                <div>
                  <label className="block text-xs font-bold text-slate-800">{t.form.upload3d}</label>
                  <input
                    ref={fileRef}
                    type="file"
                    accept=".stl,.obj,.3mf,.step"
                    className="hidden"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                  {form.fileName ? (
                    <div className="mt-2 flex items-center justify-between rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2.5">
                      <span className="flex items-center gap-2 truncate font-mono text-xs font-semibold text-slate-900">
                        <FileBox className="h-4 w-4 shrink-0 text-brand-600" />
                        {form.fileName}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChange({ fileName: '' })}
                        className="text-slate-500 hover:text-red-600"
                        aria-label={t.form.remove}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white px-4 py-5 text-sm font-medium text-slate-600 transition hover:border-brand-500 hover:text-brand-700"
                    >
                      <UploadCloud className="h-5 w-5 text-brand-500" />
                      {t.form.uploadDrop}
                    </button>
                  )}
                </div>

                {/* Material */}
                <div>
                  <span className="block text-xs font-bold text-slate-800">{t.form.material}</span>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                    {MATERIALS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onChange({ material: m.id })}
                        className={`rounded-xl border bg-white p-3 text-left transition ${
                          form.material === m.id
                            ? 'border-brand-500 ring-2 ring-brand-500/20'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <p className="font-mono text-xs font-bold text-slate-900">{m.name}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {lang === 'fr' ? m.fr : m.en}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color, Qty, Engraving */}
                <div className="grid gap-5 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <span className="block text-xs font-bold text-slate-800">{t.form.color}</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {COLORS.map((c) => {
                        const active = form.colorId === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => onChange({ colorId: c.id })}
                            className={`inline-flex items-center gap-1.5 rounded-full border bg-white px-2.5 py-1.5 text-[11px] font-medium transition ${
                              active ? 'border-slate-900 ring-1 ring-slate-900' : 'border-slate-200'
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: c.hex }}
                            />
                            {lang === 'fr' ? c.fr : c.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-slate-800">{t.form.quantity}</span>
                    <div className="mt-2 inline-flex items-center rounded-xl border border-slate-200 bg-white p-1">
                      <button
                        type="button"
                        onClick={() => onChange({ qty: Math.max(1, form.qty - 1) })}
                        className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100"
                        aria-label="Decrease"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center font-mono text-sm font-bold text-slate-900">
                        {form.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChange({ qty: Math.min(100, form.qty + 1) })}
                        className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100"
                        aria-label="Increase"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="eng" className="block text-xs font-bold text-slate-800">
                    {t.form.engraving}{' '}
                    <span className="font-normal text-slate-500">({t.form.engravingHint})</span>
                  </label>
                  <input
                    id="eng"
                    type="text"
                    maxLength={24}
                    value={form.engraving}
                    onChange={(e) => onChange({ engraving: e.target.value })}
                    placeholder={t.form.engravingPh}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
              </div>
            ) : (
              /* NO Branch: 3D Scanning / Modeling Request */
              <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-slate-900">
                  <ScanLine className="h-5 w-5 text-brand-600" />
                  <h3 className="font-display text-base font-bold">{t.form.scanHeader}</h3>
                </div>

                {/* Handover option */}
                <div>
                  <span className="block text-xs font-bold text-slate-800">{t.form.handover}</span>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => onChange({ dropoff: 'studio' })}
                      className={`flex items-center gap-3 rounded-xl border bg-white p-3.5 text-left transition ${
                        form.dropoff === 'studio'
                          ? 'border-brand-500 ring-2 ring-brand-500/20'
                          : 'border-slate-200'
                      }`}
                    >
                      <Store className="h-5 w-5 shrink-0 text-brand-600" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">{t.form.dropoffStudio}</p>
                        <p className="text-[11px] text-slate-500">{t.form.dropoffSub}</p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onChange({ dropoff: 'ship' })}
                      className={`flex items-center gap-3 rounded-xl border bg-white p-3.5 text-left transition ${
                        form.dropoff === 'ship'
                          ? 'border-brand-500 ring-2 ring-brand-500/20'
                          : 'border-slate-200'
                      }`}
                    >
                      <Package className="h-5 w-5 shrink-0 text-brand-600" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">{t.form.shipPiece}</p>
                        <p className="text-[11px] text-slate-500">{t.form.shipSub}</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Photo upload & Dimensions */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs font-bold text-slate-800">{t.form.photoUpload}</span>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFile(e.target.files?.[0])}
                    />
                    {form.fileName ? (
                      <div className="mt-2 flex items-center justify-between rounded-xl border border-brand-200 bg-brand-50 px-3 py-2.5">
                        <span className="truncate font-mono text-xs font-medium text-slate-900">
                          {form.fileName}
                        </span>
                        <button
                          type="button"
                          onClick={() => onChange({ fileName: '' })}
                          className="text-slate-500 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white px-3 py-3 text-xs font-semibold text-slate-600 transition hover:border-brand-500 hover:text-brand-700"
                      >
                        <ImagePlus className="h-4 w-4 text-brand-500" />
                        {t.form.photoDrop}
                      </button>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-slate-800">{t.form.dims}</span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[
                        { k: 'w', l: t.form.width },
                        { k: 'd', l: t.form.depth },
                        { k: 'h', l: t.form.height },
                      ].map((dim) => (
                        <div key={dim.k} className="relative">
                          <span className="absolute left-2.5 top-2.5 font-mono text-[11px] font-bold text-slate-400">
                            {dim.l}
                          </span>
                          <input
                            type="number"
                            min={5}
                            max={400}
                            value={form.dims[dim.k]}
                            onChange={(e) =>
                              onChange({ dims: { ...form.dims, [dim.k]: Number(e.target.value) } })
                            }
                            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-7 pr-2 font-mono text-xs font-semibold text-slate-900 focus:border-brand-500 focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="scan-notes" className="block text-xs font-bold text-slate-800">
                    {t.form.notes}
                  </label>
                  <textarea
                    id="scan-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => onChange({ notes: e.target.value })}
                    placeholder={t.form.notesPh}
                    className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
              </div>
            )}

            {/* Contact Info */}
            <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-3">
              <div>
                <label htmlFor="c-name" className="block text-xs font-bold text-slate-800">
                  {t.form.name} *
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setError('');
                    onChange({ name: e.target.value });
                  }}
                  placeholder="Youssef Amrani"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="c-phone" className="block text-xs font-bold text-slate-800">
                  {t.form.phone} *
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => {
                    setError('');
                    onChange({ phone: e.target.value });
                  }}
                  placeholder="+212 6 XX XX XX XX"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="c-city" className="block text-xs font-bold text-slate-800">
                  {t.form.city}
                </label>
                <input
                  id="c-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => onChange({ city: e.target.value })}
                  placeholder="Ouazzane"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Instant MAD Summary */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-soft">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-brand-400">
                {t.form.estLabel}
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold tracking-tight">
                  {est.min}–{est.max}
                </span>
                <span className="font-mono text-sm font-semibold text-brand-400">MAD</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">{t.form.estNote}</p>

              <div className="mt-5 space-y-2 border-y border-slate-800 py-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">{t.form.turnaround}</span>
                  <span className="font-mono font-semibold text-white">
                    {lang === 'fr' ? est.daysFr : est.daysEn}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{t.form.material}</span>
                  <span className="font-mono font-semibold text-white">{form.material}</span>
                </div>
                {form.mode === 'no' ? (
                  <div className="flex justify-between">
                    <span className="text-slate-400">{t.form.dims}</span>
                    <span className="font-mono font-semibold text-white">
                      {form.dims.w}×{form.dims.d}×{form.dims.h}
                    </span>
                  </div>
                ) : (
                  <div className="flex justify-between">
                    <span className="text-slate-400">{t.form.quantity}</span>
                    <span className="font-mono font-semibold text-white">×{form.qty}</span>
                  </div>
                )}
                {est.discountPct > 0 && (
                  <div className="flex justify-between text-brand-400">
                    <span>{t.form.batchOff}</span>
                    <span className="font-mono font-bold">-{est.discountPct}%</span>
                  </div>
                )}
              </div>

              {form.mode === 'no' && (
                <p className="mt-3 text-[11px] text-brand-300">✓ {t.form.alsoPrint}</p>
              )}

              {error && (
                <p className="mt-3 rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">
                  {error}
                </p>
              )}

              {savedOrder ? (
                <div className="mt-5 rounded-xl border border-brand-500/40 bg-brand-500/10 p-4">
                  <div className="flex items-center gap-2 text-brand-300">
                    <CheckCircle2 className="h-4 w-4" />
                    <span className="text-sm font-bold">{t.form.savedTitle}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">{t.form.savedMsg}</p>
                  <p className="mt-2 inline-block rounded bg-slate-950 px-2 py-0.5 font-mono text-xs font-bold text-brand-400">
                    {savedOrder.id}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={onOpenOrders}
                      className="flex-1 rounded-lg bg-brand-500 px-3 py-2 text-xs font-bold text-slate-950"
                    >
                      {t.form.openOrders}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSavedOrder(null);
                        onReset();
                      }}
                      className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-white"
                    >
                      {t.form.newBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-5 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-brand-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.form.whatsappBtn}
                  </button>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    <Save className="h-4 w-4 text-brand-400" />
                    {t.form.saveBtn}
                  </button>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

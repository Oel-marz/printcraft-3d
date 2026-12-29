import { COLORS, MATERIALS } from '../data/content';
import { SITE } from '../config';

export function calculateOrderEstimate(form) {
  const mat = MATERIALS.find((m) => m.id === form.material) || MATERIALS[0];
  const qty = Math.max(1, Number(form.qty) || 1);
  const discount = qty >= 15 ? 0.18 : qty >= 5 ? 0.1 : 0;

  if (form.mode === 'yes') {
    const engravingFee = form.engraving.trim() ? 15 : 0;
    const fileBonus = form.fileName ? 0 : 15;
    const unit = mat.rate + engravingFee + fileBonus;
    const total = unit * qty * (1 - discount);
    const min = Math.max(30, Math.round((total * 0.9) / 5) * 5);
    const max = Math.max(min + 15, Math.round((total * 1.15) / 5) * 5);
    return {
      min,
      max,
      discountPct: Math.round(discount * 100),
      daysEn: qty >= 10 ? '3–4 days' : '24–48 h',
      daysFr: qty >= 10 ? '3–4 jours' : '24–48 h',
    };
  }

  // NO branch: 3D scanning / modeling fee + optional print based on bounding box
  const w = Math.max(15, Number(form.dims.w) || 60);
  const d = Math.max(15, Number(form.dims.d) || 50);
  const h = Math.max(10, Number(form.dims.h) || 30);
  const volumeCm3 = (w * d * h) / 1000;
  const scanFee = volumeCm3 > 600 ? 150 : volumeCm3 > 200 ? 110 : 80;
  const printUnit = Math.max(mat.rate, Math.round(volumeCm3 * 0.18 + mat.rate * 0.55));
  const shipNote = form.dropoff === 'ship' ? 20 : 0;
  const total = scanFee + printUnit * qty * (1 - discount) + shipNote;

  const min = Math.max(95, Math.round((total * 0.9) / 5) * 5);
  const max = Math.max(min + 25, Math.round((total * 1.18) / 5) * 5);
  return {
    min,
    max,
    discountPct: Math.round(discount * 100),
    daysEn: '2–4 days',
    daysFr: '2–4 jours',
  };
}

export function buildWhatsAppLink(form, est, lang) {
  const color = COLORS.find((c) => c.id === form.colorId);
  const fr = lang === 'fr';
  const lines =
    form.mode === 'yes'
      ? [
          fr ? `Bonjour ${SITE.name}, commande Impression 3D :` : `Hello ${SITE.name}, 3D Print Order:`,
          `• ${fr ? 'Fichier' : 'File'}: ${form.fileName || (fr ? 'À envoyer ici' : 'Will send here')}`,
          `• ${fr ? 'Matériau' : 'Material'}: ${form.material}`,
          `• ${fr ? 'Couleur' : 'Color'}: ${fr ? color?.fr : color?.en}`,
          `• ${fr ? 'Quantité' : 'Qty'}: ${form.qty}`,
          form.engraving.trim() ? `• ${fr ? 'Gravure' : 'Engraving'}: "${form.engraving.trim()}"` : null,
          `• ${fr ? 'Estimation' : 'Estimate'}: ${est.min}–${est.max} MAD`,
          form.name ? `• ${fr ? 'Nom' : 'Name'}: ${form.name} (${form.city || 'Morocco'})` : null,
        ]
      : [
          fr ? `Bonjour ${SITE.name}, demande Scan 3D / Modélisation :` : `Hello ${SITE.name}, 3D Scan / Modeling Request:`,
          `• ${fr ? 'Remise pièce' : 'Handover'}: ${form.dropoff === 'ship' ? (fr ? 'Expédition' : 'Ship piece') : (fr ? 'Dépôt Ouazzane' : 'Drop off in Ouazzane')}`,
          `• ${fr ? 'Dimensions' : 'Dimensions'}: ${form.dims.w}×${form.dims.d}×${form.dims.h} mm`,
          form.fileName ? `• ${fr ? 'Photo' : 'Photo'}: ${form.fileName}` : null,
          form.notes.trim() ? `• Notes: ${form.notes.trim()}` : null,
          `• ${fr ? 'Estimation' : 'Estimate'}: ${est.min}–${est.max} MAD`,
          form.name ? `• ${fr ? 'Nom' : 'Name'}: ${form.name} (${form.city || 'Morocco'})` : null,
        ];

  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
}

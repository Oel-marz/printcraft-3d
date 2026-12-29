import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import SmartOrderForm from './components/SmartOrderForm';
import Gallery from './components/Gallery';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import OrdersDrawer from './components/OrdersDrawer';
import { INITIAL_ORDERS, TEXT } from './data/content';

const DEFAULT_FORM = {
  mode: 'yes', // 'yes' (has 3D file) | 'no' (3D scanning / modeling)
  fileName: '',
  material: 'PLA',
  colorId: 'emerald',
  qty: 1,
  engraving: '',
  dropoff: 'studio', // 'studio' | 'ship'
  dims: { w: 70, d: 50, h: 30 },
  notes: '',
  name: '',
  phone: '',
  city: 'Ouazzane',
};

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [lang, setLang] = useState(() => load('pc3d_lang', 'en'));
  const [orders, setOrders] = useState(() => load('pc3d_orders', INITIAL_ORDERS));
  const [form, setForm] = useState(DEFAULT_FORM);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState('');

  const t = TEXT[lang] || TEXT.en;

  useEffect(() => {
    try {
      localStorage.setItem('pc3d_lang', JSON.stringify(lang));
    } catch {}
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('pc3d_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const scrollToOrder = () => {
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePatch = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const handleSelectService = (svc) => {
    setForm((prev) => ({
      ...prev,
      mode: svc.mode,
      material: svc.material,
      fileName: '',
    }));
    scrollToOrder();
  };

  const handleOrderSimilar = (item) => {
    setForm((prev) => ({
      ...prev,
      mode: 'yes',
      material: item.material,
      colorId: item.colorId,
      dims: { ...item.dims },
      notes: lang === 'fr' ? `Similaire : ${item.fr.title}` : `Similar: ${item.en.title}`,
    }));
    scrollToOrder();
    notify(lang === 'fr' ? `Modèle chargé : ${item.fr.title}` : `Preset loaded: ${item.en.title}`);
  };

  const handleSaveOrder = (payload) => {
    const newOrder = {
      ...payload,
      id: `PC-${205 + orders.length}`,
      status: 'pending',
    };
    setOrders((prev) => [newOrder, ...prev]);
    notify(lang === 'fr' ? `Commande ${newOrder.id} ajoutée.` : `Order ${newOrder.id} saved.`);
    return newOrder;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'fr' : 'en'))}
        t={t}
        ordersCount={orders.length}
        onOpenOrders={() => setDrawerOpen(true)}
      />

      <main>
        <Hero
          t={t}
          onStartOrder={() => {
            handlePatch({ mode: 'yes' });
            scrollToOrder();
          }}
          onRequestScan={() => {
            handlePatch({ mode: 'no' });
            scrollToOrder();
          }}
        />
        <Services lang={lang} t={t} onSelectService={handleSelectService} />
        <SmartOrderForm
          lang={lang}
          t={t}
          form={form}
          onChange={handlePatch}
          onSaveOrder={handleSaveOrder}
          onOpenOrders={() => setDrawerOpen(true)}
          onReset={() => setForm(DEFAULT_FORM)}
        />
        <Gallery lang={lang} t={t} onOrderSimilar={handleOrderSimilar} />
        <HowItWorks t={t} />
      </main>

      <Footer lang={lang} t={t} />

      <OrdersDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lang={lang}
        t={t}
        orders={orders}
        onUpdateStatus={(id, status) =>
          setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
        }
        onDelete={(id) => setOrders((prev) => prev.filter((o) => o.id !== id))}
        onReset={() => {
          setOrders(INITIAL_ORDERS);
          notify(lang === 'fr' ? 'Démo réinitialisée.' : 'Demo orders reset.');
        }}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-soft"
        >
          <CheckCircle2 className="h-4 w-4 text-brand-400" />
          {toast}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function HargaPage() {
  const [quota, setQuota] = useState(5000);
  const [selected, setSelected] = useState<string | null>(null);

  const estimatedCost = quota <= 2000 ? 199000 : quota <= 15000 ? 699000 : 1499000;
  const formatRp = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

  const tiers = [
    { name: 'Starter', price: 'Rp 199.000', desc: 'Hingga 2.000 paket/bulan.', features: ['18+ kurir nasional', 'Webhook status resi', 'Retensi log 14 hari'] },
    { name: 'Growth', price: 'Rp 699.000', desc: 'Hingga 15.000 paket/bulan.', features: ['Sync stok 4 marketplace', 'Deteksi SLA alert dini', 'Prioritas API <120ms'], featured: true },
    { name: 'Scale / Enterprise', price: 'Kustom', desc: 'Volume ratusan ribu paket/bulan.', features: ['Dedicated telemetry node', 'SLA 99.99% kontrak', 'Integrasi WMS/ERP'] },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">Volume-Based Pricing</span>
      <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Skalakan sesuai volume pengiriman</h1>

      <div className="mt-8 command-card rounded-lg border border-[#1E293B] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="quota-slider" className="text-sm font-medium">Estimasi Kuota Pesanan Bulanan</label>
          <motion.span
            key={estimatedCost}
            initial={{ opacity: 0.6, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-sm font-bold text-[#38BDF8]"
          >
            {quota.toLocaleString('id-ID')} paket • Rekomendasi {formatRp(estimatedCost)}/bln
          </motion.span>
        </div>
        <input
          id="quota-slider"
          type="range"
          min={500}
          max={50000}
          step={500}
          value={quota}
          onChange={(e) => setQuota(Number(e.target.value))}
          className="mt-4 w-full accent-[#38BDF8] cursor-pointer"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {tiers.map((t) => (
          <motion.div
            key={t.name}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={`command-card flex flex-col justify-between rounded-lg border p-6 ${
              t.featured ? 'border-[#38BDF8]' : 'border-[#1E293B]'
            }`}
          >
            <div>
              <h2 className="font-display text-xl font-bold">{t.name}</h2>
              <p className="mt-1 text-xs text-[#94A3B8]">{t.desc}</p>
              <div className="mt-5 font-mono text-2xl font-bold text-[#38BDF8]">{t.price}</div>
              <ul className="mt-5 space-y-2.5 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#10B981]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => setSelected(t.name)}
              className={`mt-8 min-h-[44px] w-full rounded-md py-2.5 text-sm font-semibold active:scale-[0.98] transition-all ${
                t.featured ? 'bg-[#38BDF8] text-[#0B1120] hover:bg-[#7DD3FC]' : 'border border-[#1E293B] bg-[#0B1120] text-[#F8FAFC]'
              }`}
            >
              {selected === t.name ? `Paket ${t.name} Dipilih ✓` : `Pilih ${t.name}`}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

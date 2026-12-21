import { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

const COURIERS = [
  { name: 'SiCepat', speed: 94, success: '99.4%' },
  { name: 'JNE Express', speed: 89, success: '98.9%' },
  { name: 'J&T Express', speed: 91, success: '99.1%' },
  { name: 'Anteraja', speed: 86, success: '98.2%' },
];

const MARKETPLACES = [
  { name: 'Shopee', status: 'Synced 12s lalu', items: '14.200 SKU' },
  { name: 'Tokopedia', status: 'Synced 18s lalu', items: '9.840 SKU' },
  { name: 'TikTok Shop', status: 'Synced 9s lalu', items: '6.120 SKU' },
  { name: 'WooCommerce', status: 'Synced 25s lalu', items: '3.400 SKU' },
];

export default function FiturPage() {
  const [tab, setTab] = useState<'performa' | 'sync'>('performa');

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            Analytics & Integrasi
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
            Performa Kurir & Sinkronisasi Marketplace
          </h1>
        </div>

        <div className="inline-flex rounded-md border border-[#1E293B] bg-[#111827] p-1">
          {[
            { id: 'performa' as const, label: 'Performa Kurir' },
            { id: 'sync' as const, label: 'Sync Marketplace' },
          ].map((opt) => {
            const active = tab === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTab(opt.id)}
                className={`relative min-h-[36px] rounded px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active ? 'text-[#0B1120]' : 'text-[#94A3B8]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lp-fitur-tab"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className="absolute inset-0 rounded bg-[#38BDF8]"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'performa' ? (
          <motion.div
            key="performa"
            initial={{ y: 6 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-8 command-card rounded-lg border border-[#1E293B] p-6"
          >
            <h2 className="font-display text-lg font-bold">Kecepatan & Tingkat Sukses Pengiriman</h2>
            <div className="mt-6 space-y-5">
              {COURIERS.map((c, idx) => (
                <div key={c.name} className="space-y-1.5">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-[#F8FAFC]">{c.name}</span>
                    <span className="text-[#10B981]">Sukses {c.success} • Skor SLA {c.speed}/100</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded bg-[#0B1120] border border-[#1E293B]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${c.speed}%` }}
                      transition={{ duration: 0.75, delay: idx * 0.1, ease: 'easeOut' }}
                      className="h-full bg-[#38BDF8]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="sync"
            initial={{ y: 6 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            {MARKETPLACES.map((m) => (
              <motion.div
                key={m.name}
                whileHover={{ y: -2, borderColor: '#38BDF8' }}
                className="command-card rounded-lg border border-[#1E293B] p-5 flex items-center justify-between"
              >
                <div>
                  <div className="font-display text-lg font-bold">{m.name}</div>
                  <div className="font-mono text-xs text-[#94A3B8]">{m.items}</div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-3 py-1 font-mono text-xs text-[#10B981]">
                  <RefreshCw className="h-3 w-3 animate-spin" style={{ animationDuration: '4s' }} />
                  {m.status}
                </span>
              </motion.div>
            ))}
          </motion.div>
      )}
    </div>
  );
}

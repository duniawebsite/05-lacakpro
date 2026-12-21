import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Seberapa cepat webhook LacakPro mengirim update status resi?',
    a: 'Rata-rata di bawah 120ms setelah status diterima dari gateway ekspedisi dengan mekanisme retry otomatis jika server Anda sibuk.',
  },
  {
    q: 'Apakah mendukung sinkronisasi stok multi-gudang?',
    a: 'Ya, setiap pengurangan stok di Shopee, Tokopedia, atau TikTok Shop otomatis disinkronkan ke gudang utama maupun cabang.',
  },
  {
    q: 'Bagaimana penanganan resi bermasalah atau return (RTS)?',
    a: 'LacakPro menandai anomali SLA dan status RTS lebih awal sehingga tim CS bisa menghubungi pembeli sebelum paket kembali ke gudang.',
  },
];

export default function TentangPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">SLA & Uptime</span>
          <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Status Gateway & FAQ Logistik</h1>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#111827] px-3.5 py-1.5 font-mono text-xs text-[#10B981]">
          <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
          API Gateway: 99.98% Operational
        </div>
      </div>

      <div className="mt-8 space-y-3">
        {FAQS.map((f, i) => (
          <div key={f.q} className="command-card rounded-lg border border-[#1E293B] overflow-hidden">
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold"
            >
              {f.q}
              <ChevronDown className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform ${open === i ? 'rotate-180 text-[#38BDF8]' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden border-t border-[#1E293B]"
                >
                  <div className="px-5 py-4 text-sm text-[#94A3B8]">{f.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

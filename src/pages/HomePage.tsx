import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code2 } from 'lucide-react';
import FleetGpsMap, { FLEET_ROUTES } from '../components/FleetGpsMap';

const KPIS = [
  { val: '2,4 Juta+', label: 'Paket/Bulan' },
  { val: '18+', label: 'Kurir Terintegrasi' },
  { val: '99,95%', label: 'Akurasi Stok' },
  { val: '<120ms', label: 'Respons API' },
];

const EVENTS = [
  { awb: 'LP-8821-JKT', msg: 'Tol Cipularang KM 84 • 72 km/j', color: 'text-[#10B981]' },
  { awb: 'LP-4409-SBY', msg: 'POD Diterima Denpasar • 11:20 WITA', color: 'text-[#38BDF8]' },
  { awb: 'LP-1192-BDG', msg: 'Purwakarta KM 72 • Auto-reroute', color: 'text-amber-400' },
];

export default function HomePage() {
  const [evIdx, setEvIdx] = useState(0);
  const [truckStep, setTruckStep] = useState(1.8);

  useEffect(() => {
    const id = setInterval(() => {
      setEvIdx((i) => (i + 1) % EVENTS.length);
      setTruckStep((s) => (s >= 3.8 ? 0.5 : Number((s + 0.35).toFixed(2))));
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const currentEv = EVENTS[evIdx];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#111827] px-3.5 py-1.5 font-mono text-xs text-[#38BDF8]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            LIVE TELEMETRY • HUB JAKARTA — SURABAYA — BANDUNG
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] sm:text-5xl">
            Kendali penuh pengiriman & stok e-commerce dalam satu layar.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Agregasi status resi dari 18+ ekspedisi nasional, pantau posisi GPS armada secara live,
            dan sinkronkan stok marketplace lewat webhook berlatensi rendah.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/demo"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#0B1120] hover:bg-[#7DD3FC] active:scale-[0.98] transition-all shadow-[0_0_24px_rgba(56,189,248,0.2)]"
            >
              Buka Konsol GPS Live
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/developer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#1E293B] bg-[#111827] px-5 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#38BDF8] active:scale-[0.98] transition-all"
            >
              <Code2 className="h-4 w-4 text-[#38BDF8]" />
              Integrasi API
            </Link>
          </div>
        </div>

        {/* Live GPS Fleet Map Card */}
        <div className="lg:col-span-6 space-y-3">
          <FleetGpsMap
            route={FLEET_ROUTES['LP-8821-JKT']}
            stepProgress={truckStep}
            compact
          />
          <div className="command-card rounded-md border border-[#1E293B] px-3.5 py-2.5 flex items-center justify-between gap-2 font-mono text-xs">
            <span className="text-[#F8FAFC] font-semibold">{currentEv.awb}</span>
            <span className={`truncate ${currentEv.color}`}>{currentEv.msg}</span>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KPIS.map((k) => (
          <motion.div
            key={k.label}
            whileHover={{ y: -3, borderColor: '#38BDF8' }}
            className="command-card rounded-lg border border-[#1E293B] p-5 transition-colors"
          >
            <div className="font-mono text-2xl font-bold text-[#38BDF8]">{k.val}</div>
            <div className="mt-1.5 text-sm font-medium text-[#F8FAFC]">{k.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

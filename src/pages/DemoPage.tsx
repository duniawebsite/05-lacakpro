import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, PackageCheck, Play, Pause, Radio, Truck } from 'lucide-react';
import FleetGpsMap, { FLEET_ROUTES } from '../components/FleetGpsMap';

interface Shipment {
  awb: string;
  courier: string;
  route: string;
  sla: string;
  slaOk: boolean;
  steps: { title: string; time: string }[];
}

const SHIPMENTS: Shipment[] = [
  {
    awb: 'LP-8821-JKT',
    courier: 'JNE Express • Armada Box B-9041-KTX',
    route: 'Jakarta Barat → Bandung Hub',
    sla: 'SLA ON-TIME (14 Jam)',
    slaOk: true,
    steps: [
      { title: 'Gudang Sortir Jakarta Barat', time: '08:12 WIB' },
      { title: 'Hub Cikarang KM 32', time: '10:40 WIB' },
      { title: 'Tol Cipularang KM 84 (Live)', time: '14:05 WIB' },
      { title: 'Gerbang Tol Padalarang', time: 'Estimasi 15:45 WIB' },
      { title: 'Diterima Bandung Hub', time: 'Estimasi 17:00 WIB' },
    ],
  },
  {
    awb: 'LP-4409-SBY',
    courier: 'SiCepat • Kargo L-8820-SBY',
    route: 'Surabaya Rungkut → Denpasar',
    sla: 'SLA TERKIRIM (100%)',
    slaOk: true,
    steps: [
      { title: 'Gudang Rungkut Surabaya', time: 'Kemarin 19:00 WIB' },
      { title: 'Transit Probolinggo', time: 'Kemarin 21:30 WIB' },
      { title: 'Penyeberangan Ketapang', time: '01:10 WIB' },
      { title: 'Pelabuhan Gilimanuk Bali', time: '04:05 WITA' },
      { title: 'Diterima Denpasar Hub', time: '11:20 WITA' },
    ],
  },
  {
    awb: 'LP-1192-BDG',
    courier: 'Anteraja • Armada D-9142-BDG',
    route: 'Dago Bandung → Bekasi Hub',
    sla: 'SLA ALERT (+2 Jam)',
    slaOk: false,
    steps: [
      { title: 'Gudang Dago Bandung', time: '09:00 WIB' },
      { title: 'Purwakarta KM 72 (Live)', time: '11:15 WIB' },
      { title: 'Gerbang Tol Karawang Timur', time: 'Menunggu Manifest' },
      { title: 'Cikarang Utama', time: 'Menunggu' },
      { title: 'Bekasi Hub', time: 'Menunggu' },
    ],
  },
];

export default function DemoPage() {
  const [selectedAwb, setSelectedAwb] = useState(SHIPMENTS[0].awb);
  const current = SHIPMENTS.find((s) => s.awb === selectedAwb)!;
  const fleetRoute = FLEET_ROUTES[selectedAwb];

  const [stepProgress, setStepProgress] = useState<number>(fleetRoute.initialStep);
  const [simulating, setSimulating] = useState(false);
  const [pingTime, setPingTime] = useState<string | null>(null);

  const selectShipment = (awb: string) => {
    setSelectedAwb(awb);
    setStepProgress(FLEET_ROUTES[awb].initialStep);
    setSimulating(false);
    setPingTime(null);
  };

  useEffect(() => {
    if (!simulating) return;
    const id = setInterval(() => {
      setStepProgress((prev) => {
        const next = prev + 0.12;
        if (next >= fleetRoute.waypoints.length - 1) {
          setSimulating(false);
          return fleetRoute.waypoints.length - 1;
        }
        return Number(next.toFixed(2));
      });
    }, 350);
    return () => clearInterval(id);
  }, [simulating, fleetRoute.waypoints.length]);

  const triggerPing = () => {
    const now = new Date().toLocaleTimeString('id-ID', { hour12: false });
    setPingTime(`Ping GPS diterima (${now} WIB) • Sinyal 4G LTE 98%`);
  };

  const completedIndex = Math.floor(stepProgress);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            Shipment Telemetry Console
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
            Peta GPS Armada & Pelacakan Resi Live
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {SHIPMENTS.map((s) => {
            const active = selectedAwb === s.awb;
            return (
              <button
                key={s.awb}
                type="button"
                onClick={() => selectShipment(s.awb)}
                className={`relative min-h-[40px] rounded-md border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#38BDF8] text-[#38BDF8]'
                    : 'border-[#1E293B] bg-[#111827] text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lp-awb-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className="absolute inset-0 rounded-md bg-[#38BDF8]/15"
                  />
                )}
                <span className="relative z-10">{s.awb}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 command-card rounded-lg border border-[#1E293B] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div>
              <div className="font-mono text-sm font-semibold text-[#F8FAFC]">{current.awb}</div>
              <div className="text-xs text-[#94A3B8]">{current.courier} • {current.route}</div>
            </div>
            <span
              className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                current.slaOk
                  ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/40'
                  : 'bg-amber-500/15 text-amber-400 border border-amber-500/40'
              }`}
            >
              {current.sla}
            </span>
          </div>

          <FleetGpsMap route={fleetRoute} stepProgress={stepProgress} />

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (stepProgress >= fleetRoute.waypoints.length - 1) {
                  setStepProgress(0);
                }
                setSimulating((s) => !s);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#38BDF8] px-4 py-2 font-mono text-xs font-semibold text-[#0B1120] hover:bg-[#7DD3FC] active:scale-[0.98] transition-all"
            >
              {simulating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {simulating ? 'Jeda Pergerakan' : 'Simulasikan Armada Jalan'}
            </button>

            <button
              type="button"
              onClick={triggerPing}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 font-mono text-xs font-semibold text-[#38BDF8] hover:bg-[#38BDF8]/20 active:scale-[0.98] transition-all"
            >
              <Radio className="h-3.5 w-3.5" />
              Ping GPS Kurir
            </button>

            {pingTime && (
              <span className="font-mono text-xs text-[#10B981]">{pingTime}</span>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 command-card rounded-lg border border-[#1E293B] p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Truck className="h-4 w-4 text-[#38BDF8]" />
              Checkpoint Rute Kurir
            </div>
            <span className="font-mono text-xs text-[#10B981]">
              {Math.min(completedIndex + 1, current.steps.length)}/{current.steps.length}
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {current.steps.map((st, i) => {
              const done = i <= completedIndex;
              const active = i === completedIndex + 1;
              return (
                <div key={st.title} className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                    ) : active ? (
                      <MapPin className="h-4 w-4 text-[#38BDF8] animate-pulse" />
                    ) : (
                      <PackageCheck className="h-4 w-4 text-[#475569]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className={`text-sm font-medium ${done ? 'text-[#F8FAFC]' : active ? 'text-[#38BDF8]' : 'text-[#94A3B8]'}`}>
                      {st.title}
                    </div>
                    <div className="font-mono text-xs text-[#94A3B8]">{st.time}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

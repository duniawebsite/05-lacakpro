import { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCcw, Layers, Navigation } from 'lucide-react';

export interface GpsPoint {
  x: number;
  y: number;
  label: string;
  lat: number;
  lon: number;
}

export interface FleetRoute {
  awb: string;
  vehicleCode: string;
  speedKmh: number;
  etaText: string;
  waypoints: GpsPoint[];
  initialStep: number; // 0 .. waypoints.length - 1 (can be fractional)
}

export const FLEET_ROUTES: Record<string, FleetRoute> = {
  'LP-8821-JKT': {
    awb: 'LP-8821-JKT',
    vehicleCode: 'B-9041-KTX',
    speedKmh: 72,
    etaText: '17:00 WIB (34 km lagi)',
    initialStep: 2.35,
    waypoints: [
      { x: 92, y: 88, label: 'Jakarta Barat', lat: -6.1683, lon: 106.7634 },
      { x: 118, y: 92, label: 'Cikarang Hub', lat: -6.2981, lon: 107.1422 },
      { x: 136, y: 112, label: 'Tol Cipularang KM 84', lat: -6.5842, lon: 107.4191 },
      { x: 148, y: 130, label: 'Padalarang', lat: -6.8421, lon: 107.4792 },
      { x: 158, y: 144, label: 'Bandung Hub', lat: -6.9175, lon: 107.6191 },
    ],
  },
  'LP-4409-SBY': {
    awb: 'LP-4409-SBY',
    vehicleCode: 'L-8820-SBY',
    speedKmh: 0,
    etaText: 'Tiba 11:20 WITA (Selesai)',
    initialStep: 4,
    waypoints: [
      { x: 378, y: 130, label: 'Surabaya Rungkut', lat: -7.3198, lon: 112.7681 },
      { x: 408, y: 148, label: 'Probolinggo', lat: -7.7543, lon: 113.2159 },
      { x: 452, y: 162, label: 'Pelabuhan Ketapang', lat: -8.1419, lon: 114.3982 },
      { x: 472, y: 168, label: 'Gilimanuk Bali', lat: -8.1642, lon: 114.4375 },
      { x: 516, y: 184, label: 'Denpasar Hub', lat: -8.6705, lon: 115.2126 },
    ],
  },
  'LP-1192-BDG': {
    awb: 'LP-1192-BDG',
    vehicleCode: 'D-9142-BDG',
    speedKmh: 54,
    etaText: 'Alert Macet KM 42 (+2 Jam)',
    initialStep: 1.55,
    waypoints: [
      { x: 158, y: 144, label: 'Dago Bandung', lat: -6.8851, lon: 107.6138 },
      { x: 144, y: 126, label: 'Purwakarta KM 72', lat: -6.5569, lon: 107.4433 },
      { x: 126, y: 102, label: 'Karawang Timur', lat: -6.3227, lon: 107.3375 },
      { x: 111, y: 92, label: 'Cikarang Utama', lat: -6.2921, lon: 107.1204 },
      { x: 103, y: 89, label: 'Bekasi Hub', lat: -6.2383, lon: 106.9756 },
    ],
  },
};

function interpolatePose(waypoints: GpsPoint[], stepFloat: number) {
  const clamped = Math.max(0, Math.min(waypoints.length - 1, stepFloat));
  const idx = Math.min(Math.floor(clamped), waypoints.length - 2);
  const t = clamped - idx;
  const a = waypoints[idx];
  const b = waypoints[idx + 1];
  const x = a.x + (b.x - a.x) * t;
  const y = a.y + (b.y - a.y) * t;
  const lat = a.lat + (b.lat - a.lat) * t;
  const lon = a.lon + (b.lon - a.lon) * t;
  const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;

  const passedPts = [...waypoints.slice(0, idx + 1).map((p) => `${p.x},${p.y}`), `${x.toFixed(1)},${y.toFixed(1)}`];
  const remainPts = [`${x.toFixed(1)},${y.toFixed(1)}`, ...waypoints.slice(idx + 1).map((p) => `${p.x},${p.y}`)];

  return { x, y, lat, lon, angle, passedPath: passedPts.join(' '), remainPath: remainPts.join(' ') };
}

interface FleetGpsMapProps {
  route: FleetRoute;
  stepProgress: number;
  compact?: boolean;
}

export default function FleetGpsMap({ route, stepProgress, compact = false }: FleetGpsMapProps) {
  const [zoom, setZoom] = useState<'regional' | 'corridor'>(compact ? 'regional' : 'corridor');
  const [showHighways, setShowHighways] = useState(true);
  const [showRadar, setShowRadar] = useState(true);

  const pose = interpolatePose(route.waypoints, stepProgress);

  // Compute tight viewBox around active route when zoomed in ("corridor") vs full Java-Bali ("regional")
  const xs = route.waypoints.map((w) => w.x);
  const ys = route.waypoints.map((w) => w.y);
  const minX = Math.max(20, Math.min(...xs) - 55);
  const maxX = Math.min(560, Math.max(...xs) + 55);
  const minY = Math.max(25, Math.min(...ys) - 45);
  const maxY = Math.min(230, Math.max(...ys) + 45);
  const corridorW = Math.max(185, maxX - minX);
  const corridorH = Math.max(125, maxY - minY);

  const viewBox =
    zoom === 'regional'
      ? '25 35 535 190'
      : `${minX} ${minY} ${corridorW} ${corridorH}`;

  return (
    <div className="relative overflow-hidden rounded-lg border border-[#1E293B] bg-[#060D1A]">
      {/* Top GPS HUD bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] bg-[#0B1120]/95 px-3.5 py-2 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-[#38BDF8]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          <span className="font-semibold">GPS LIVE • {route.vehicleCode}</span>
        </div>
        <div className="flex items-center gap-3 text-[#94A3B8]">
          <span>
            {pose.lat.toFixed(4)}, {pose.lon.toFixed(4)}
          </span>
          <span className="text-[#10B981] font-semibold">
            {route.speedKmh > 0 ? `${route.speedKmh} km/j` : 'PARKIR'}
          </span>
        </div>
      </div>

      {/* Map Canvas */}
      <div className="relative">
        <svg
          viewBox={viewBox}
          className={`w-full ${compact ? 'h-56' : 'h-72 sm:h-80'} transition-all duration-500`}
          aria-label={`Peta GPS live rute ${route.awb}`}
        >
          <defs>
            <pattern id="gpsGrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(56,189,248,0.06)" strokeWidth="0.7" />
            </pattern>
            <radialGradient id="vehicleGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Sea background & coordinate grid */}
          <rect x="0" y="0" width="600" height="260" fill="#060D1A" />
          <rect x="0" y="0" width="600" height="260" fill="url(#gpsGrid)" />

          {/* Sea Labels (regional view only so corridor zoom stays clutter-free) */}
          {zoom === 'regional' && (
            <>
              <text x="230" y="55" fill="#1E3A5F" fontSize="8" fontFamily="Fira Code, monospace" letterSpacing="2">
                LAUT JAWA
              </text>
              <text x="170" y="210" fill="#1E3A5F" fontSize="8" fontFamily="Fira Code, monospace" letterSpacing="2">
                SAMUDRA HINDIA
              </text>
            </>
          )}

          {/* Java Island Landmass Polygon */}
          <path
            d="M 48,118 L 62,92 L 88,80 L 118,84 L 154,88 L 194,102 L 245,104 L 278,94 L 312,115 L 352,118 L 382,126 L 415,146 L 456,154 L 460,174 L 424,182 L 368,184 L 308,182 L 250,178 L 196,174 L 146,166 L 94,154 L 64,142 Z"
            fill="#0F1B2E"
            stroke="#1E3A5F"
            strokeWidth="1.4"
          />
          {/* Madura Island */}
          <path
            d="M 382,108 L 428,108 L 434,119 L 386,120 Z"
            fill="#0F1B2E"
            stroke="#1E3A5F"
            strokeWidth="1.1"
          />
          {/* Bali Island */}
          <path
            d="M 468,162 L 496,158 L 526,166 L 534,184 L 512,194 L 478,186 Z"
            fill="#0F1B2E"
            stroke="#1E3A5F"
            strokeWidth="1.4"
          />

          {/* Major Toll & Highway Network */}
          {showHighways && (
            <g opacity="0.55">
              {/* Trans-Jawa Main Toll */}
              <polyline
                fill="none"
                stroke="#334155"
                strokeWidth="1.2"
                points="68,94 92,88 122,94 188,108 248,114 296,130 342,132 378,130 412,150 452,162"
              />
              {/* Jakarta - Bandung Cipularang */}
              <polyline
                fill="none"
                stroke="#334155"
                strokeWidth="1.2"
                points="118,92 136,112 158,144 196,152 248,144"
              />
              {/* Ferry Crossing Ketapang - Gilimanuk */}
              <line x1="452" y1="162" x2="472" y2="168" stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />
            </g>
          )}

          {/* Reference City Nodes (regional overview only) */}
          {zoom === 'regional' && [
            { x: 92, y: 88, name: 'Jakarta' },
            { x: 158, y: 144, name: 'Bandung' },
            { x: 248, y: 114, name: 'Semarang' },
            { x: 378, y: 130, name: 'Surabaya' },
            { x: 516, y: 184, name: 'Denpasar' },
          ].map((c) => (
            <g key={c.name}>
              <circle cx={c.x} cy={c.y} r="2" fill="#475569" />
              <text
                x={c.x}
                y={c.y - 5}
                textAnchor="middle"
                fill="#64748B"
                fontSize="6.5"
                fontFamily="Inter, sans-serif"
              >
                {c.name}
              </text>
            </g>
          ))}

          {/* Remaining Route (Dashed Slate/Cyan) */}
          <polyline
            fill="none"
            stroke="#475569"
            strokeWidth="2.4"
            strokeDasharray="4 4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pose.remainPath}
          />

          {/* Traveled GPS Track (Glowing Cyan/Emerald) */}
          <polyline
            fill="none"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pose.passedPath}
          />

          {/* Route Checkpoints */}
          {route.waypoints.map((wp, idx) => {
            const reached = idx <= stepProgress;
            return (
              <g key={wp.label}>
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r={idx === 0 || idx === route.waypoints.length - 1 ? 4 : 3}
                  fill={reached ? '#10B981' : '#0B1120'}
                  stroke={reached ? '#38BDF8' : '#64748B'}
                  strokeWidth="1.5"
                />
                {zoom === 'corridor' && (
                  <text
                    x={idx % 2 === 1 ? wp.x + 7 : wp.x - 7}
                    y={idx % 2 === 1 ? wp.y - 5 : wp.y + 10}
                    textAnchor={idx % 2 === 1 ? 'start' : 'end'}
                    fill={reached ? '#E2E8F0' : '#94A3B8'}
                    fontSize="5.6"
                    fontFamily="Fira Code, monospace"
                  >
                    {wp.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Moving Tracked Vehicle / Delivery Truck Marker */}
          <g transform={`translate(${pose.x}, ${pose.y})`}>
            {showRadar && (
              <motion.circle
                cx="0"
                cy="0"
                r="14"
                fill="url(#vehicleGlow)"
                animate={{ scale: [0.85, 1.4, 0.85], opacity: [0.8, 0.25, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            <g transform={`rotate(${pose.angle})`}>
              {/* Truck SVG pointing right (+X) */}
              <rect x="-8" y="-5" width="11" height="10" rx="1.8" fill="#38BDF8" stroke="#0B1120" strokeWidth="1" />
              <path d="M 3,-4 L 8,-2.5 L 8,2.5 L 3,4 Z" fill="#10B981" stroke="#0B1120" strokeWidth="0.9" />
              <circle cx="5.5" cy="0" r="1" fill="#FFFFFF" />
            </g>
          </g>
        </svg>

        {/* Map Controls Overlay */}
        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setZoom('corridor')}
            className={`flex h-8 w-8 items-center justify-center rounded border text-xs transition-colors ${
              zoom === 'corridor'
                ? 'border-[#38BDF8] bg-[#111827]/95 text-[#38BDF8]'
                : 'border-[#1E293B] bg-[#0B1120]/90 text-[#94A3B8] hover:text-white'
            }`}
            title="Zoom Rute Aktif"
            aria-label="Zoom ke rute aktif"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom('regional')}
            className={`flex h-8 w-8 items-center justify-center rounded border text-xs transition-colors ${
              zoom === 'regional'
                ? 'border-[#38BDF8] bg-[#111827]/95 text-[#38BDF8]'
                : 'border-[#1E293B] bg-[#0B1120]/90 text-[#94A3B8] hover:text-white'
            }`}
            title="Lihat Peta Jawa–Bali"
            aria-label="Zoom keluar lihat Jawa-Bali"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowHighways((h) => !h)}
            className={`flex h-8 w-8 items-center justify-center rounded border text-xs transition-colors ${
              showHighways
                ? 'border-[#10B981]/60 bg-[#111827]/95 text-[#10B981]'
                : 'border-[#1E293B] bg-[#0B1120]/90 text-[#94A3B8]'
            }`}
            title="Toggle Jaringan Jalan Tol"
            aria-label="Toggle jaringan jalan tol"
          >
            <Layers className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowRadar((r) => !r)}
            className={`flex h-8 w-8 items-center justify-center rounded border text-xs transition-colors ${
              showRadar
                ? 'border-[#38BDF8]/60 bg-[#111827]/95 text-[#38BDF8]'
                : 'border-[#1E293B] bg-[#0B1120]/90 text-[#94A3B8]'
            }`}
            title="Toggle Radar Armada"
            aria-label="Toggle radar kendaraan"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom Live Telemetry Pill inside Map */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E293B] bg-[#0B1120]/95 px-3.5 py-2 font-mono text-[11px] text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 text-[#E2E8F0]">
            <Navigation className="h-3 w-3 text-[#38BDF8]" />
            ETA: {route.etaText}
          </span>
          <span>Akurasi GPS: ±3.2m</span>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const nav = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/demo', label: 'Telemetri Resi' },
  { to: '/fitur', label: 'Analitik Kurir' },
  { to: '/developer', label: 'API' },
  { to: '/harga', label: 'Harga' },
  { to: '/tentang', label: 'SLA & FAQ' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-dvh flex flex-col bg-[#0B1120] text-[#F8FAFC]">
      <header className="sticky top-0 z-50 border-b border-[#1E293B] bg-[#0B1120]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.span
              whileHover={{ scale: 1.06 }}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[#38BDF8]/40 bg-[#111827]"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="4" cy="12" r="2" fill="#10B981" />
                <circle cx="12" cy="4" r="2" fill="#38BDF8" />
                <path d="M5.5 10.5L10.5 5.5" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="2 2" />
              </svg>
            </motion.span>
            <span className="font-display text-lg font-bold tracking-tight">LacakPro</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi Utama">
            {nav.map((item) => {
              const active =
                item.end
                  ? location.pathname === item.to
                  : location.pathname.startsWith(item.to) ||
                    (item.to === '/developer' && location.pathname === '/api');
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={`relative px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    active ? 'text-[#38BDF8]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lp-nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-md border border-[#1E293B] bg-[#111827]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden md:flex">
            <Link
              to="/demo"
              className="rounded-md bg-[#38BDF8] px-4 py-1.5 text-sm font-semibold text-[#0B1120] hover:bg-[#7DD3FC] active:scale-[0.98] transition-all"
            >
              Lacak Live
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="md:hidden flex h-11 w-11 items-center justify-center rounded-md border border-[#1E293B] bg-[#111827] text-[#F8FAFC]"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-[#1E293B] bg-[#0B1120] px-4 py-3 space-y-1"
            >
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium ${
                      isActive ? 'bg-[#111827] text-[#38BDF8]' : 'text-[#94A3B8]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 bg-blueprint-dots">
        <motion.div
          key={location.pathname}
          initial={{ y: 6 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t border-[#1E293B] bg-[#0B1120]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="font-mono text-xs text-[#94A3B8]">LacakPro Telemetry Command Center</span>
          <div className="flex flex-wrap gap-5 text-xs text-[#94A3B8]">
            <Link to="/demo" className="hover:text-[#F8FAFC]">Telemetri Resi</Link>
            <Link to="/fitur" className="hover:text-[#F8FAFC]">Performa Kurir</Link>
            <Link to="/developer" className="hover:text-[#F8FAFC]">API Docs</Link>
            <Link to="/harga" className="hover:text-[#F8FAFC]">Harga</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

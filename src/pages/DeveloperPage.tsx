import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';

const SNIPPETS = {
  cURL: `curl -X GET "https://api.lacakpro.id/v2/shipments/LP-8821-JKT" \\
  -H "Authorization: Bearer lp_live_991a82f01c" \\
  -H "Accept: application/json"`,
  'Node.js': `const res = await fetch("https://api.lacakpro.id/v2/shipments/LP-8821-JKT", {
  headers: {
    Authorization: "Bearer lp_live_991a82f01c",
  },
});
const telemetry = await res.json();
console.log(telemetry.sla_status, telemetry.checkpoints);`,
  PHP: `<?php
$ch = curl_init("https://api.lacakpro.id/v2/shipments/LP-8821-JKT");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
  "Authorization: Bearer lp_live_991a82f01c"
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = json_decode(curl_exec($ch), true);`,
};

type Lang = keyof typeof SNIPPETS;

export default function DeveloperPage() {
  const [lang, setLang] = useState<Lang>('cURL');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(SNIPPETS[lang]).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
        Developer API v2
      </span>
      <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
        Integrasi Telemetri dalam 5 Menit
      </h1>
      <p className="mt-2 text-sm text-[#94A3B8]">
        Endpoint REST berlatensi &lt;120ms dengan webhook signature HMAC-SHA256.
      </p>

      <div className="mt-8 overflow-hidden rounded-lg border border-[#1E293B] bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E293B] bg-[#0B1120] px-4 py-3">
          <div className="flex gap-1.5">
            {(Object.keys(SNIPPETS) as Lang[]).map((l) => {
              const active = lang === l;
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`relative min-h-[34px] rounded px-3 py-1 font-mono text-xs font-medium ${
                    active ? 'text-[#0B1120]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lp-lang-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      className="absolute inset-0 rounded bg-[#38BDF8]"
                    />
                  )}
                  <span className="relative z-10">{l}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-[#1E293B] bg-[#111827] px-3 py-1 font-mono text-xs text-[#F8FAFC] hover:border-[#38BDF8] active:scale-[0.97]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#10B981]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Tersalin!' : 'Salin Kode'}
          </button>
        </div>

        <motion.pre
          key={lang}
          initial={{ y: 6 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.16 }}
          className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[#E2E8F0]"
        >
          <code>{SNIPPETS[lang]}</code>
        </motion.pre>
      </div>
    </div>
  );
}

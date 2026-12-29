'use client';

import { useEffect, useState } from 'react';

const QR_CELLS = [
  1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
  1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1,
  1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1,
  1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1,
  1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
  0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0,
  1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1,
  0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0,
  1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0,
  0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1,
  1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0,
  1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
  1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1,
];

const FIELDS = [
  { label: 'Status', value: 'In use', link: null },
  { label: 'Location', value: 'IT · Floor 2', link: 'Locations' },
  { label: 'Assigned to', value: 'Rahul Sharma', link: null },
  { label: 'Partner', value: 'Dell Technologies', link: 'Partners' },
  { label: 'Warranty', value: 'Active till Mar 2027', link: 'Partners' },
  { label: 'Procurement', value: 'PO-01234', link: 'Procurement' },
  { label: 'Open issues', value: 'None', link: 'Issues' },
] as const;

const STEPS = [
  { key: 'scan', title: 'Scan QR' },
  { key: 'identify', title: 'Identify asset' },
  { key: 'details', title: 'Load details' },
  { key: 'act', title: 'Ready to act' },
] as const;

type Phase = 'idle' | 'scanning' | 'found' | 'fields' | 'ready';

export default function ConnectedScanDemo() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [scanY, setScanY] = useState(12);
  const [fieldCount, setFieldCount] = useState(0);
  const [loop, setLoop] = useState(0);

  useEffect(() => {
    setPhase('idle');
    setFieldCount(0);
    setScanY(12);

    const timeouts: number[] = [];
    const intervals: number[] = [];
    const wait = (ms: number, fn: () => void) => {
      timeouts.push(window.setTimeout(fn, ms));
    };

    wait(400, () => {
      setPhase('scanning');
      let y = 12;
      intervals.push(
        window.setInterval(() => {
          y += 7;
          if (y > 88) y = 12;
          setScanY(y);
        }, 120)
      );
    });

    wait(2200, () => {
      intervals.forEach((id) => window.clearInterval(id));
      setPhase('found');
      setScanY(50);
    });

    wait(3400, () => {
      setPhase('fields');
    });

    FIELDS.forEach((_, i) => {
      wait(3600 + i * 380, () => setFieldCount(i + 1));
    });

    wait(3600 + FIELDS.length * 380 + 500, () => setPhase('ready'));

    wait(3600 + FIELDS.length * 380 + 3000, () => setLoop((n) => n + 1));

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
    };
  }, [loop]);

  const stepIndex =
    phase === 'idle' || phase === 'scanning'
      ? 0
      : phase === 'found'
        ? 1
        : phase === 'fields'
          ? 2
          : 3;

  const showPanel = phase === 'found' || phase === 'fields' || phase === 'ready';

  return (
    <div id="how-it-works" className="h-full scroll-mt-24 rounded-2xl border border-gray-700/50 bg-gray-900/50 p-5 sm:p-8 xl:p-5 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between xl:flex-col xl:items-start gap-3 xl:gap-2 mb-6 xl:mb-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500">
            How it works in practice
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Scan an asset QR - resolve surfaces the connected record.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 xl:gap-1">
          {STEPS.map((step, i) => (
            <span
              key={step.key}
              className={`text-[10px] xl:text-[9px] uppercase tracking-wider xl:tracking-normal px-2.5 xl:px-1.5 py-1 xl:py-0.5 rounded-full border transition-all duration-500 ${
                i === stepIndex
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : i < stepIndex
                    ? 'border-gray-600/60 bg-gray-800/60 text-gray-400'
                    : 'border-gray-800 bg-transparent text-gray-600'
              }`}
            >
              {i + 1}. {step.title}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] xl:grid-cols-1 gap-6 xl:gap-3 items-start">
        {/* Phone / QR side */}
        <div className="mx-auto lg:mx-0 xl:mx-auto">
          <div className="w-[200px] rounded-[1.6rem] border border-gray-600/50 bg-gray-950 p-3 xl:p-2.5 shadow-2xl">
            <div className="flex items-center justify-between px-1 mb-2">
              <span className="text-[9px] text-gray-500">9:41</span>
              <span className="h-1 w-8 rounded-full bg-gray-700" />
            </div>
            <div className="rounded-2xl bg-gray-900 border border-gray-800 p-3 xl:p-2.5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-gray-500 mb-2 text-center">
                {phase === 'scanning' ? 'Scanning…' : phase === 'idle' ? 'Point camera' : 'Matched'}
              </p>
              <div className="relative mx-auto w-fit rounded-xl bg-white p-2.5">
                <div
                  className="grid gap-[2.5px]"
                  style={{ gridTemplateColumns: 'repeat(13, 7px)' }}
                >
                  {QR_CELLS.map((on, i) => (
                    <span
                      key={i}
                      className={`h-[7px] w-[7px] rounded-[0.5px] ${on ? 'bg-gray-950' : 'bg-transparent'}`}
                    />
                  ))}
                </div>
                {(phase === 'scanning' || phase === 'idle') && (
                  <div
                    className="pointer-events-none absolute inset-x-1.5 h-0.5 rounded-full bg-emerald-400"
                    style={{
                      top: `${scanY}%`,
                      boxShadow: '0 0 14px rgba(52, 211, 153, 0.85)',
                      transition: phase === 'scanning' ? 'none' : 'top 0.4s ease',
                    }}
                  />
                )}
                {showPanel && (
                  <div className="absolute inset-0 rounded-xl bg-emerald-400/15 flex items-center justify-center">
                    <span className="h-8 w-8 rounded-full border-2 border-emerald-400 bg-emerald-500/20 flex items-center justify-center text-emerald-300 text-sm font-bold">
                      ✓
                    </span>
                  </div>
                )}
              </div>
              <p
                className={`mt-2.5 text-center text-[11px] font-semibold transition-colors duration-500 ${
                  showPanel ? 'text-emerald-300' : 'text-gray-500'
                }`}
              >
                {showPanel ? 'AST-0142' : 'Asset QR'}
              </p>
            </div>
          </div>
        </div>

        {/* Details panel */}
        <div className="min-h-[280px]">
          <div
            className={`rounded-2xl border bg-gray-950/60 transition-all duration-700 overflow-hidden ${
              showPanel
                ? 'border-gray-600/60 opacity-100 translate-y-0'
                : 'border-gray-800/40 opacity-40 translate-y-2'
            }`}
          >
            <div className="px-4 sm:px-5 xl:px-4 py-4 xl:py-2.5 border-b border-gray-800/80 flex items-start justify-between gap-3 min-h-[4.75rem] xl:min-h-0">
              <div className="min-w-0">
                <p
                  className={`text-base sm:text-lg font-bold text-gray-100 truncate transition-all duration-500 ${
                    showPanel ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  {showPanel ? 'Dell Latitude 5540' : 'Waiting for scan…'}
                </p>
                <p className="text-xs text-gray-500 mt-0.5 truncate">
                  {showPanel ? 'Laptop · IT Equipment' : 'Details appear after the scan'}
                </p>
              </div>
              <span
                className={`shrink-0 text-[10px] font-semibold uppercase tracking-normal sm:tracking-wider text-emerald-300 px-1.5 sm:px-2 py-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 transition-opacity duration-500 ${
                  phase === 'ready' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                Connected
              </span>
            </div>

            <div className="p-4 sm:p-5 xl:p-2.5 space-y-2 xl:space-y-1">
              {FIELDS.map((field, i) => {
                const visible = fieldCount > i;
                return (
                  <div
                    key={field.label}
                    className={`flex items-center justify-between gap-3 xl:gap-1.5 rounded-xl xl:rounded-lg border px-3.5 xl:px-2 py-2.5 xl:py-1 transition-all duration-500 ${
                      visible
                        ? 'border-gray-700/70 bg-gray-900/70 opacity-100 translate-x-0'
                        : 'border-gray-800/40 bg-transparent opacity-25 translate-x-2'
                    }`}
                  >
                    <div className="min-w-0 xl:flex xl:items-baseline xl:gap-1.5">
                      <p className="text-[10px] xl:text-[9px] uppercase tracking-wider xl:tracking-normal text-gray-600 xl:w-[74px] xl:shrink-0">{field.label}</p>
                      <p className={`text-sm xl:text-xs font-medium truncate ${visible ? 'text-gray-200' : 'text-gray-600'}`}>
                        {visible ? field.value : '—'}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-[10px] xl:text-[9px] text-gray-500 px-2 xl:px-1 py-0.5 xl:py-0 rounded border border-gray-700/60 transition-opacity duration-300 ${
                        field.link && visible ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {field.link ? `via ${field.link}` : 'via —'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              className={`px-4 sm:px-5 xl:px-2.5 pb-4 xl:pb-3 flex flex-wrap gap-2 xl:gap-1.5 min-h-[2.75rem] transition-opacity duration-500 ${
                phase === 'ready' ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {['View history', 'Report issue', 'Open partner'].map((action) => (
                <span
                  key={action}
                  className="text-xs xl:text-[11px] font-medium text-gray-300 px-3 xl:px-2.5 py-1.5 rounded-lg border border-gray-600/50 bg-gray-800/50"
                >
                  {action}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

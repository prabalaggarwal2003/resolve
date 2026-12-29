'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';

type Shot = { src: string; alt: string; width: number; height: number };

type Step = {
  tab: string;
  title: string;
  description: string;
  /** One desktop screenshot, or several phone screenshots shown side by side. */
  shots: Shot[];
  phone?: boolean;
  /** Two points the view moves to when zoomed in, as 0-1 fractions (left/top to right/bottom). */
  focus: [[number, number], [number, number]];
};

const desktop = (name: string, alt: string): Shot => ({
  src: `/product-tour/${name}.webp`,
  alt,
  width: 2880,
  height: 1800,
});

const STEPS: Step[] = [
  {
    tab: 'Dashboard',
    title: 'Dashboard',
    description: 'Get a clear picture of your organisation\'s operations at a glance.',
    shots: [desktop('dashboard', 'resolve dashboard with insights and asset totals')],
    focus: [[0, 0], [1, 1]],
  },
  {
    tab: 'Assets',
    title: 'Assets',
    description: 'Keep all your organisation\'s assets in one place.',
    shots: [desktop('assets', 'Asset list with search, status, category and cost')],
    focus: [[0.5, 0.2], [1, 1]],
  },
  {
    tab: 'Asset info',
    title: 'Asset info',
    description: 'One page per asset, with its own QR code, details and history.',
    shots: [desktop('asset-info', 'Asset page with QR code and asset details')],
    focus: [[0.5, 0], [1, 1]],
  },
  {
    tab: 'Scan & report',
    title: 'Scan and report',
    description: 'Scan the QR using your phone and report any issue.',
    phone: true,
    shots: [
      { src: '/product-tour/scan-asset.webp', alt: 'Asset details on a phone after scanning', width: 1178, height: 2319 },
      { src: '/product-tour/scan-issue-type.webp', alt: 'Choosing an issue type on a phone', width: 1178, height: 2392 },
      { src: '/product-tour/scan-report-form.webp', alt: 'Issue report form on a phone', width: 874, height: 2380 },
    ],
    focus: [[0, 0], [1, 0.4]],
  },
  {
    tab: 'Issues',
    title: 'Issues',
    description: 'Reports become tickets with a status, priority and deadline.',
    shots: [desktop('issues', 'Ticket list with status, priority, handler and SLA')],
    focus: [[0.5, 0.3], [1, 1]],
  },
  {
    tab: 'Audit logs',
    title: 'Audit logs',
    description: 'Keep track of all changes across your organisation.',
    shots: [desktop('audit-logs', 'Audit log with time, user, action and details')],
    focus: [[0.5, 0.3], [1, 1]],
  },
];

const STEP_SECONDS = 13;

const TOUR_CSS = `
.tour-zoom, .tour-zoom-phone { --z: 2.4; transform-origin: 0 0; }
@media (min-width: 640px) { .tour-zoom { --z: 1.5; } }
.tour-zoom.is-active { animation: tourZoom ${STEP_SECONDS}s ease-in-out both; }
@media (max-width: 639px) { .tour-zoom-phone.is-active { animation: tourZoom ${STEP_SECONDS}s ease-in-out both; } }
.tour-progress { transform-origin: left; animation: tourProgress ${STEP_SECONDS}s linear both; }
.tour-text { animation: tourText 0.6s ease both; }
.is-active .tour-phone { animation: tourPhone 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; }
.tour-paused .tour-zoom, .tour-paused .tour-zoom-phone, .tour-paused .tour-progress { animation-play-state: paused !important; }
@keyframes tourZoom {
  0%, 32% { transform: translate(0, 0) scale(1); }
  42%, 60% { transform: translate(calc((1 - var(--z)) * var(--x1) * 100%), calc((1 - var(--z)) * var(--y1) * 100%)) scale(var(--z)); }
  72%, 90% { transform: translate(calc((1 - var(--z)) * var(--x2) * 100%), calc((1 - var(--z)) * var(--y2) * 100%)) scale(var(--z)); }
  100% { transform: translate(0, 0) scale(1); }
}
@keyframes tourProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes tourText { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes tourPhone { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  .tour-zoom.is-active, .tour-zoom-phone.is-active, .tour-progress, .tour-text, .is-active .tour-phone { animation: none !important; }
}
`;

export default function ProductTour() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const [active, setActive] = useState(0);
  // Bumped on every change so the progress bar restarts even on the same step.
  const [run, setRun] = useState(0);
  const [seen, setSeen] = useState<number[]>([]);
  const [onScreen, setOnScreen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [enlarged, setEnlarged] = useState(false);

  const step = STEPS[active];
  const isPaused = paused || hovered || enlarged || !onScreen;

  const goTo = (index: number) => {
    setActive((index + STEPS.length) % STEPS.length);
    setRun((n) => n + 1);
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Load only the current and next screenshots, and only once the section is visible.
  useEffect(() => {
    if (!onScreen) return;
    const next = (active + 1) % STEPS.length;
    setSeen((prev) => Array.from(new Set([...prev, active, next])));
  }, [active, onScreen]);

  useEffect(() => {
    if (!enlarged) return;
    const opener = openerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEnlarged(false);
      // The close button is the only control in the dialog, so keep focus on it.
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [enlarged]);

  return (
    <div
      ref={rootRef}
      className={`flex h-full min-w-0 flex-col justify-between rounded-2xl border border-gray-700/50 bg-gray-900/50 p-4 sm:p-5 ${
        isPaused ? 'tour-paused' : ''
      }`}
    >
      <style dangerouslySetInnerHTML={{ __html: TOUR_CSS }} />

      <div className="mb-4 flex items-start justify-between gap-4">
        <div key={active} className="tour-text min-h-[4.5rem] min-w-0 sm:min-h-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500">
            Inside resolve · {active + 1} of {STEPS.length}
          </p>
          <h3 className="mt-1 text-xl font-bold tracking-tight text-gray-100">{step.title}</h3>
          <p className="mt-0.5 text-sm text-gray-400">{step.description}</p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play walkthrough' : 'Pause walkthrough'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-700/60 bg-gray-800/60 text-gray-300 transition-colors hover:border-gray-600 hover:text-white motion-reduce:hidden"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
          </svg>
        </button>
      </div>

      <button
        ref={openerRef}
        type="button"
        onClick={() => setEnlarged(true)}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        aria-label={`Enlarge ${step.title} screenshot`}
        className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border border-gray-700/60 bg-gray-950 shadow-2xl"
      >
        {STEPS.map((s, i) => {
          if (!seen.includes(i)) return null;
          const isActive = i === active;
          const focusVars = {
            '--x1': s.focus[0][0],
            '--y1': s.focus[0][1],
            '--x2': s.focus[1][0],
            '--y2': s.focus[1][1],
          } as CSSProperties;
          return (
            <span
              key={s.tab}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`}
            >
              <span
                style={focusVars}
                className={`${s.phone ? 'tour-zoom-phone' : 'tour-zoom'} absolute inset-0 flex items-center justify-center ${
                  s.phone ? 'gap-[2%] p-[1.5%]' : ''
                } ${isActive ? 'is-active' : ''}`}
              >
                {s.shots.map((shot, n) => (
                  <img
                    key={shot.src}
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    decoding="async"
                    style={s.phone ? { animationDelay: `${n * 180}ms` } : undefined}
                    className={
                      s.phone
                        ? 'tour-phone h-full w-auto rounded-lg border border-gray-700/70 sm:rounded-xl'
                        : 'h-full w-full object-cover object-top'
                    }
                  />
                ))}
              </span>
            </span>
          );
        })}
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-lg border border-gray-600/60 bg-gray-950/85 px-2.5 py-1 text-[11px] font-medium text-gray-200 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          Click to enlarge
        </span>
      </button>

      <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-2 sm:grid-cols-6">
        {STEPS.map((s, i) => (
          <button
            key={s.tab}
            type="button"
            onClick={() => i !== active && goTo(i)}
            aria-current={i === active ? 'step' : undefined}
            className={`py-1 text-left text-xs font-medium transition-colors ${
              i === active ? 'text-emerald-200' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <span className="mb-2 block h-0.5 overflow-hidden rounded-full bg-gray-800">
              {i === active && (
                <span
                  key={run}
                  onAnimationEnd={() => goTo(active + 1)}
                  className="tour-progress block h-full rounded-full bg-emerald-400"
                />
              )}
            </span>
            {s.tab}
          </button>
        ))}
      </div>

      {enlarged &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${step.title} screenshot`}
            onClick={() => setEnlarged(false)}
            className="fixed inset-0 z-[100] overflow-auto bg-gray-950/95 p-4 sm:p-8"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setEnlarged(false)}
              aria-label="Close"
              className="fixed right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gray-600 bg-gray-900 text-lg text-gray-200 hover:text-white"
            >
              ×
            </button>
            <div className="flex min-h-full flex-col items-center justify-center gap-4 sm:flex-row">
              {step.shots.map((shot) => (
                <img
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  className={
                    step.phone
                      ? 'h-auto w-full max-w-sm rounded-xl border border-gray-700 sm:h-[calc(100vh-4rem)] sm:w-auto sm:max-w-none'
                      : 'h-auto w-[900px] max-w-none self-start rounded-xl border border-gray-700 sm:w-full sm:max-w-[1440px] sm:self-center'
                  }
                />
              ))}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

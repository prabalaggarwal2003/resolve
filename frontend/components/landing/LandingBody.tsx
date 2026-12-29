'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FEATURED_INDUSTRIES } from '@/lib/industries';
import ConnectedScanDemo from './ConnectedScanDemo';
import ProductTour from './ProductTour';
import ConnectedSystemGraph from './ConnectedSystemGraph';
import OrgConfigViz from './OrgConfigViz';
import { ImportFlow, ReportFlow } from './FlowSteps';
import { Reveal, SectionLabel } from './Reveal';

const MODULE_STRIP = [
  { name: 'Assets', soon: false },
  { name: 'Partners', soon: false },
  { name: 'Procurement', soon: false },
  { name: 'Reports', soon: false },
  { name: 'Issues', soon: false },
] as const;

const MODULES = [
  {
    key: 'assets',
    title: 'Asset Management',
    blurb: 'Know what you own, where it lives, who’s using it and what’s happened to it.',
    points: [
      'Full inventory & history',
      'QR identification',
      'Custom fields & templates',
      'Locations & hierarchy',
      'Assignment & movement',
      'Depreciation',
    ],
    soon: false,
  },
  {
    key: 'partners',
    title: 'Business Partners',
    blurb: 'One place for every organization you buy from, work with or rely on.',
    points: [
      'Vendors & contacts',
      'Contracts & invoices',
      'Procurement history',
      'Linked assets',
      'Partner relationships',
    ],
    soon: false,
  },
  {
    key: 'issues',
    title: 'Issue Management',
    blurb: 'From the first report to the final fix - capture, assign and close the loop.',
    points: [
      'QR-based reporting',
      'Assignment & workflow',
      'Priorities & SLAs',
      'Comments & Notes',
      'Resolution history',
    ],
    soon: false,
  },
  {
    key: 'reports',
    title: 'Reports & Insights',
    blurb: 'Ask your data the questions your organization actually needs answered.',
    points: [
      'Custom report builder',
      'Cross-module views',
      'Charts & dashboards',
      'PDF, Excel, CSV',
      'Saved reports and Drafts',
    ],
    soon: false,
  },
] as const;

const SCATTER = [
  'Assets spreadsheets',
  'WhatsApp chats',
  'Loose vendor invoices',
  'Shared drives',
  'Verbal updates',
  'Lost folders',
  'Paper records'
];

const ROLES = [
  { title: 'Admin', desc: 'Full control across the organization.' },
  { title: 'Manager', desc: 'Assets, partners, issues and team activity.' },
  { title: 'Technician', desc: 'Assigned work, maintenance and open issues.' },
  { title: 'Reporter', desc: 'Scan → see what’s allowed → raise an issue.' },
  { title: 'Department Head', desc: 'See everything in your department.' },
];

/** `icon` is the path data for a 24×24 stroked icon. */
const SECURITY = [
  {
    title: 'Role-based permissions',
    desc: 'Each role decides what a person can see and change.',
    icon: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 4 1.5M15.5 19l2 2 4-4.5',
  },
  {
    title: 'Two-factor authentication',
    desc: 'Turn on a second sign-in step with a code from your authenticator app.',
    icon: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM9.5 12l2 2 3.5-4M11 18.5h2',
  },
  {
    title: 'Audit trails',
    desc: 'A record of important changes: who made them, what changed and when.',
    icon: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7.5V12l3 2',
  },
  {
    title: 'Org-level data isolation',
    desc: 'Your workspace and data stay separate from every other organization.',
    icon: 'M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6l8-3zM9.5 11.5h5v4h-5zM10.5 11.5V10a1.5 1.5 0 0 1 3 0v1.5',
  },
  {
    title: 'Configurable QR visibility',
    desc: 'Choose which asset details appear when someone scans a code.',
    icon: 'M4 4h5v5H4zM15 4h5v5h-5zM4 15h5v5H4zM15 15h2v2h-2zM20 15v2M15 20h2M20 20h.01',
  },
];

const WHY_CHOOSE = [
  {
    title: 'Sign up and start',
    text: 'No demo call. No sales trial. Create an account and use resolve the same day.',
  },
  {
    title: 'Free plan, for life',
    text: 'The Free plan stays free. Start with the basics and upgrade only if you need more.',
  },
  {
    title: 'No card to begin',
    text: 'No payment details required to get going. You only pay if you choose a paid plan.',
  },
  {
    title: 'Fits your organization',
    text: 'Customize fields, workflows and access so resolve matches how your organisation already works.',
  },
  {
    title: 'Simple for everyone',
    text: 'Built so admins, managers and everyday users can work without complex training.',
  },
];

function QrPanel() {
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setPulse((p) => p + 1), 2200);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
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

  const phase = pulse % 3;
  const captions = [
    'Projector · Floor 2',
    'Open details',
    'Report a problem',
  ];

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-2xl border border-gray-700/50 bg-gray-900/70 p-6 backdrop-blur-md">
        <div className="flex items-center gap-5">
          <div className="relative shrink-0 rounded-xl bg-white p-3 shadow-lg">
            <div
              className="grid gap-[3px]"
              style={{ gridTemplateColumns: 'repeat(13, 8px)' }}
            >
              {cells.map((on, i) => (
                <span
                  key={i}
                  className={`h-2 w-2 rounded-[1px] ${on ? 'bg-gray-950' : 'bg-transparent'}`}
                />
              ))}
            </div>
            <div
              className="pointer-events-none absolute inset-x-2 h-0.5 rounded-full bg-emerald-400/80"
              style={{
                top: `${18 + (pulse % 10) * 6}%`,
                transition: 'top 0.9s ease',
                boxShadow: '0 0 12px rgba(52, 211, 153, 0.7)',
              }}
            />
          </div>
          <div className="min-w-0 text-left">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2">
              Live scan
            </p>
            <p
              key={phase}
              className="text-lg font-bold text-gray-100"
              style={{ animation: 'landingFade 0.5s ease' }}
            >
              {captions[phase]}
            </p>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              Permission-aware info - then act without hunting for forms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingBody() {
  return (
    <>
      {/* 1. Hero — fills the rest of the first screen under the nav and wordmark */}
      <section className="relative z-10 min-h-[calc(100svh-6rem-120px)] flex flex-col items-center justify-center text-center px-6">
        <Reveal>
          <h1 className="text-3xl sm:text-6xl lg:text-6xl font-extrabold text-gray-100 tracking-tight leading-[1.08] mb-6 max-w-4xl mt-2">
            From Chaos, To Control
            {/* Manage assets, partners &amp; operations
            <span className="block text-gray-500 mt-1">— all in one place.</span> */}
          </h1>
        </Reveal>
        <Reveal delay={80}>
          <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-3xl mb-10">
            Track what you own, who you work with, where everything is and what needs attention.
            <br/>
            resolve connects day-to-day operations so your organization runs from one system.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-8 py-4 bg-gray-100 text-gray-950 rounded-xl font-bold text-base hover:bg-white transition-all shadow-xl no-underline"
            >
              Get started free
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center px-8 py-4 bg-gray-800/60 border border-gray-700/60 text-gray-300 rounded-xl font-semibold text-base hover:bg-gray-700/60 transition-all backdrop-blur-sm no-underline"
            >
              See how it works
            </a>
          </div>
        </Reveal>
      </section>

      {/* 2. Problem */}
      <section className="relative z-10 w-full pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-12 -mt-4">
            <SectionLabel>The problem</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2">
              Your information shouldn’t live everywhere.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <Reveal>
              <div className="rounded-2xl border border-rose-500/20 bg-gray-900/40 p-6 h-full">
                <p className="text-[11px] uppercase tracking-[0.2em] text-rose-300/70 mb-5">
                  Before
                </p>
                <div className="relative h-56 overflow-hidden">
                  {SCATTER.map((label, i) => {
                    const rot = (i % 2 === 0 ? -1 : 1) * (4 + i);
                    return (
                      <span
                        key={label}
                        className="absolute text-xs sm:text-sm px-3 py-1.5 -ml-4 rounded-lg border border-gray-700/60 bg-gray-800/70 text-gray-400 whitespace-nowrap"
                        style={{
                          left: `${8 + (i % 3) * 28 + (i % 2) * 6}%`,
                          top: `${10 + Math.floor(i / 3) * 36 + (i % 3) * 8}%`,
                          animation: `landingFloat ${3.5 + i * 0.3}s ease-in-out infinite`,
                          animationDelay: `${i * 0.15}s`,
                          ['--scatter-rot' as string]: `${rot}deg`,
                        }}
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-2xl border border-emerald-500/25 bg-gray-900/40 p-6 h-full flex flex-col">
                <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-300/70 mb-5">
                  With Resolve
                </p>
                <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 blur-2xl bg-emerald-500/10 rounded-full scale-150" />
                    <div className="relative w-20 h-20 rounded-2xl border border-emerald-500/30 bg-gray-950 flex items-center justify-center">
                      <span className="text-gray-100 font-extrabold tracking-tight text-lg">R</span>
                    </div>
                  </div>
                  <p className="text-xl font-bold text-gray-100 mb-2">One connected system</p>
                  <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                  Assets, Issues, Business Partners - all in one place.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Modules */}
      <section id="modules" className="relative z-10 w-full py-24 px-6 bg-gray-900/40 border-y border-gray-800/60">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-14">
            <SectionLabel>Modules</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2">
              What resolve brings together
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Separate tools become connected modules - so work doesn’t restart every time you switch context.
            </p>
          </Reveal>

          <Reveal delay={40}>
            <div className="w-full max-w-3xl mx-auto mb-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 mb-4 text-center">
                One connected system
              </p>
              <div className="rounded-2xl border border-gray-700/50 bg-gray-900/40 backdrop-blur-sm px-3 py-3 sm:px-5 sm:py-4">
                <div className="flex flex-wrap items-center justify-center gap-y-2">
                  {MODULE_STRIP.map((m, i) => (
                    <div key={m.name} className="flex items-center">
                      {i > 0 && (
                        <span
                          aria-hidden
                          className="mx-1.5 sm:mx-2 h-px w-3 sm:w-5 bg-gradient-to-r from-gray-600 to-gray-500 shrink-0"
                        />
                      )}
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm ${
                          m.soon
                            ? 'border-amber-500/30 bg-amber-500/5 text-gray-300'
                            : 'border-gray-700/70 bg-gray-950/50 text-gray-200'
                        }`}
                      >
                        {m.name}
                        {m.soon && (
                          <span className="text-[8px] uppercase tracking-wider text-amber-400/90 font-semibold mt-1">
                            Soon
                          </span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MODULES.map((mod, i) => (
              <Reveal key={mod.key} delay={i * 60}>
                <div
                  className={`h-full rounded-2xl border p-6 backdrop-blur-sm transition-colors ${
                    mod.soon
                      ? 'border-amber-500/25 bg-gray-900/50'
                      : 'border-gray-700/50 bg-gray-900/60 hover:border-gray-600/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-lg font-bold text-gray-100">{mod.title}</h3>
                    {mod.soon && (
                      <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-amber-300 px-2 py-1 rounded-md border border-amber-500/30 bg-amber-500/10">
                        Coming soon
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{mod.blurb}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {mod.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gray-500 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. QR USP */}
      <section className="relative z-10 w-full py-24 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <SectionLabel>QR everywhere</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2 mb-4">
              Scan. Know. Act.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-4 max-w-md">
              Put a code on every asset. Anyone who scans sees only what they’re allowed to -
              details, history and a direct path to report a problem.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed max-w-md">
              The same scan tells you everything you want to know about the asset while also being
              able to report any issues you encounter.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <QrPanel />
          </Reveal>
        </div>
        <div className="mt-12 max-w-5xl xl:max-w-[min(1240px,90vw)] mx-auto grid grid-cols-1 xl:grid-cols-[360px_minmax(0,1fr)] gap-6">
          <Reveal>
            <ConnectedScanDemo />
          </Reveal>
          <Reveal delay={100} className="min-w-0">
            <ProductTour />
          </Reveal>
        </div>
      </section>

      {/* 5. Built for your org + industries (one continuous band) */}
      <section
        id="industries"
        className="relative z-10 w-full pt-16 pb-20 px-6 bg-gray-900/40 border-y border-gray-800/60 overflow-hidden scroll-mt-20"
      >
        {/* Subtle ambient motion */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-gray-500/[0.06] blur-3xl"
            style={{ animation: 'orgAmbientDrift 22s ease-in-out infinite' }}
          />
          <div
            className="absolute bottom-[-5rem] right-[12%] h-80 w-80 rounded-full bg-slate-400/[0.05] blur-3xl"
            style={{ animation: 'orgAmbientDrift 28s ease-in-out infinite reverse' }}
          />
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgb(148 163 184) 1px, transparent 0)',
              backgroundSize: '32px 32px',
              animation: 'orgAmbientGrid 40s linear infinite',
            }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto">
          <Reveal className="text-center mb-12">
            <SectionLabel>Your rules</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2 mb-3">
              Built around how your organization works
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              One platform. Different organizations. Wire the pieces you need - data, process and access - around how you already operate.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <OrgConfigViz />
          </Reveal>

          

          {/* <Reveal className="text-center mt-14 mb-8" delay={40}>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-100 tracking-tight">
              Built for your kind of organization
            </h3>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto text-sm sm:text-base">
              Same tools — assets, QR reporting, issues and reports — explained for the work you do.
            </p>
          </Reveal> */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
            {FEATURED_INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.slug} delay={i * 40}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group block h-full rounded-2xl border border-gray-700/40 bg-gray-950/30 p-5 no-underline hover:border-gray-500/50 hover:bg-gray-950/50 transition-colors"
                >
                  <h4 className="text-base font-bold text-gray-100 mb-1.5 group-hover:text-white">
                    {ind.name}
                  </h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{ind.teaser}</p>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160}>
            <p className="text-center mt-6">
              <Link
                href="/industries"
                className="text-sm font-semibold text-gray-500 hover:text-gray-300 transition-colors no-underline"
              >
                View all industries
              </Link>
            </p>
          </Reveal>
        </div>

        <Reveal delay={140}>
            <p className="text-center text-md text-gray-500 mt-14">
              Your platform. Your rules.
            </p>
            <p className="text-center text-lg text-gray-500 mt-2">
              EVERYTHING is CUSTOMIZABLE.
            </p>
          </Reveal>
      </section>

      {/* 6. Connected system */}
      <section id="how-it-connects" className="relative z-10 w-full pt-24 px-6 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-6">
            <SectionLabel>Connected by design</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2">
              See the complete picture, not isolated data
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">
              Assets, partners, maintenance, issues and records share one operational graph.
            </p>
          </Reveal>
        </div>

        <ConnectedSystemGraph />
      </section>

      {/* 7. Roles */}
      <section className="relative z-10 w-full py-24 px-6 bg-gray-900/40 border-y border-gray-800/60">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-12">
            <SectionLabel>Access</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2">
              Everyone sees what they need
            </h2>
            <p className="text-gray-500 mt-3 max-w-md mx-auto">
            Flexible access for every role - from managing the entire 
            organisation to simply scanning and reporting an issue.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {ROLES.map((role, i) => (
              <Reveal key={role.title} delay={i * 50}>
                <div className="h-full rounded-xl border border-gray-700/50 bg-gray-950/40 p-4 text-left hover:border-gray-500/50 transition-colors">
                  <p className="text-sm font-bold text-gray-100 mb-1.5">{role.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{role.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Report Studio */}
      <section className="relative z-10 w-full py-24 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <SectionLabel>Report Studio</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2 mb-4">
              Ask your data any question
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6 max-w-md">
              Skip the fixed template. Choose the module, shape the fields, filter hard, then save or
              export - in the format your team already uses.
            </p>
            <div className="flex flex-wrap gap-2">
              {['PDF', 'Excel', 'CSV', 'DOCX', 'Draft'].map((f) => (
                <span
                  key={f}
                  className="text-xs font-semibold tracking-wide text-gray-300 px-3 py-1.5 rounded-lg border border-gray-700/60 bg-gray-900/60"
                >
                  {f}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ReportFlow />
          </Reveal>
        </div>
      </section>

      {/* 9. Import */}
      <section className="relative z-10 w-full py-24 px-6 bg-gray-900/40 border-y border-gray-800/60">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal className="order-2 lg:order-1">
            <ImportFlow />
          </Reveal>
          <Reveal className="order-1 lg:order-2" delay={80}>
            <SectionLabel>Bring your data</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2 mb-4">
              Already in Excel? <br/> Keep going.
            </h2>
            <p className="text-gray-500 leading-relaxed max-w-md">
              Upload your inventory, map columns to resolve,
              <br />
              validate, preview, then import. No need to retype 
              <br />
              what you’ve already built.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 10. Security */}
      <section className="relative z-10 w-full py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center">
            <SectionLabel>Control</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-100 tracking-tight mt-2 mb-10 sm:mb-12">
              Security that stays out of the way
            </h2>
          </Reveal>
          <ul className="flex flex-wrap justify-center gap-x-10 gap-y-8 sm:gap-y-10">
            {SECURITY.map((item, i) => (
              <li key={item.title} className="w-full sm:w-[17.5rem]">
                <Reveal delay={i * 50} className="flex items-start gap-4 text-left">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-700/60 bg-gray-900/80 text-gray-300">
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d={item.icon} />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-gray-100 tracking-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. Why resolve + start */}
      <section id="why-resolve" className="relative z-10 w-full py-20 sm:py-24 px-6 bg-gray-900/40 border-y border-gray-800/60 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-10 sm:mb-12">
            <SectionLabel>Why resolve</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight mt-2">
              Why organizations start here
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              Sign up and use resolve today - Free plan, no card, no demo required.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 mb-12 sm:mb-14">
            {WHY_CHOOSE.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 50}
                className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
              >
                <div className="h-full rounded-2xl border border-gray-700/50 bg-gray-950/40 p-5 sm:p-6 hover:border-gray-500/50 transition-colors">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-700/60 bg-gray-900/80 text-[11px] font-bold tabular-nums text-gray-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-sm font-bold text-gray-100 tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div className="text-center">
              <p className="text-lg sm:text-xl font-extrabold text-gray-100 tracking-tight max-w-xl mx-auto mb-6 leading-snug">
                Less chaos. More control. 
                <br />
                Everything your organisation needs, all in one place.
              </p>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-4 bg-gray-100 text-gray-950 rounded-xl font-bold text-base hover:bg-white transition-all shadow-xl no-underline"
              >
                Get started free
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <style jsx global>{`
        @keyframes landingFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes landingFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes landingFloat {
          0%, 100% { transform: translateY(0) rotate(var(--scatter-rot, 0deg)); }
          50% { transform: translateY(-6px) rotate(var(--scatter-rot, 0deg)); }
        }
        @keyframes orgAmbientDrift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(28px, -18px, 0) scale(1.06); }
        }
        @keyframes orgAmbientGrid {
          0% { background-position: 0 0; }
          100% { background-position: 32px 32px; }
        }
      `}</style>
    </>
  );
}

'use client';

import Link from 'next/link';
import type { IndustryPage } from '@/lib/industries';
import { INDUSTRY_LIST } from '@/lib/industries';
import { Reveal, SectionLabel } from './Reveal';

export default function IndustryPageBody({ industry }: { industry: IndustryPage }) {
  const others = INDUSTRY_LIST.filter((i) => i.slug !== industry.slug);

  return (
    <article className="relative w-full">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="industry-drift absolute top-28 left-[-8%] h-56 w-56 rounded-full bg-gray-600/[0.07] blur-3xl" />
        <div className="industry-drift-rev absolute top-[52%] right-[-10%] h-52 w-52 rounded-full bg-slate-500/[0.05] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-6 sm:pt-8 pb-14">
        <Reveal>
          <nav className="text-xs text-gray-600 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-gray-400 no-underline">
              Home
            </Link>
            <span className="mx-2 text-gray-800">/</span>
            <Link href="/industries" className="hover:text-gray-400 no-underline">
              Industries
            </Link>
            <span className="mx-2 text-gray-800">/</span>
            <span className="text-gray-500">{industry.name}</span>
          </nav>
        </Reveal>

        {/* Opening */}
        <Reveal delay={30}>
          <SectionLabel>{industry.name}</SectionLabel>
        </Reveal>
        <Reveal delay={70}>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-100 tracking-tight leading-[1.1] max-w-2xl">
            {industry.headline}
          </h1>
        </Reveal>
        <Reveal delay={110}>
          <p className="mt-4 text-gray-500 text-sm sm:text-base leading-relaxed max-w-xl">
            {industry.intro}
          </p>
        </Reveal>

        {/* Continuous story: friction → fit → assets → act */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-300/50 mb-3">
              Without a system
            </p>
            <ul className="space-y-4">
              {industry.pains.map((pain) => (
                <li key={pain} className="text-sm sm:text-[0.95rem] text-gray-400 leading-relaxed pl-3 border-l border-rose-500/25">
                  {pain}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300/50 mb-3">
              With resolve
            </p>
            <div className="space-y-5">
              {industry.howHelps.map((item) => (
                <div key={item.title}>
                  <h2 className="text-sm font-semibold text-gray-100 mb-1">{item.title}</h2>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-600 mb-2.5">
                Often tracked
              </p>
              <p className="text-sm text-gray-400 leading-relaxed">
                {industry.exampleAssets.map((asset, i) => (
                  <span key={asset}>
                    {i > 0 && <span className="text-gray-700 mx-2">·</span>}
                    {asset}
                  </span>
                ))}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Single CTA — sits with the story, not as a separate band */}
        <Reveal delay={40}>
          <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center self-start px-7 py-3.5 bg-gray-100 text-gray-950 rounded-xl font-bold text-sm hover:bg-white transition-all no-underline"
            >
              Get started free
            </Link>
            <p className="text-xs text-gray-600 leading-relaxed max-w-xs">
              Free includes assets, QR codes, issue reporting, locations, maintenance and Report
              Studio.
            </p>
          </div>
        </Reveal>

        {/* Quiet cross-links */}
        <Reveal delay={60}>
          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-600 mr-1">
              Also
            </span>
            {others.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="text-gray-500 hover:text-gray-200 transition-colors no-underline"
              >
                {ind.name}
              </Link>
            ))}
            <Link
              href="/industries"
              className="text-gray-600 hover:text-gray-400 transition-colors no-underline"
            >
              All industries →
            </Link>
          </div>
        </Reveal>
      </div>

      <style jsx global>{`
        @keyframes industryDrift {
          0%,
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(18px, -10px, 0) scale(1.04);
          }
        }
        .industry-drift {
          animation: industryDrift 24s ease-in-out infinite;
        }
        .industry-drift-rev {
          animation: industryDrift 30s ease-in-out infinite reverse;
        }
        @media (prefers-reduced-motion: reduce) {
          .industry-drift,
          .industry-drift-rev {
            animation: none !important;
          }
        }
      `}</style>
    </article>
  );
}

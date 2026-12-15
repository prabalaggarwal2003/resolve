import type { Metadata } from 'next';
import Link from 'next/link';
import MarketingShell from '@/components/landing/MarketingShell';
import { INDUSTRY_LIST } from '@/lib/industries';

export const metadata: Metadata = {
  title: 'Industries | resolve',
  description:
    'See how resolve helps education, healthcare, construction, manufacturing, IT, retail, offices and coworking teams track assets, report issues with QR codes and keep operations in one place.',
};

export default function IndustriesIndexPage() {
  return (
    <MarketingShell>
      <div className="relative w-full">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-24 left-[-8%] h-64 w-64 rounded-full bg-gray-600/[0.07] blur-3xl" />
          <div className="absolute top-40 right-[-10%] h-56 w-56 rounded-full bg-slate-500/[0.05] blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 pt-6 sm:pt-8 pb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 mb-2">
            Industries
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-100 tracking-tight mb-2 max-w-2xl leading-[1.15]">
            Built for your kind of organization
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xl mb-8">
            Same platform — assets, QR reporting, issues and reports. Different language for the
            work you do every day.
          </p>

          <ul className="list-none m-0 p-0 divide-y divide-gray-800/70 border-y border-gray-800/70">
            {INDUSTRY_LIST.map((ind) => (
              <li key={ind.slug}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-8 py-3.5 no-underline"
                >
                  <span className="text-base sm:text-lg font-bold text-gray-100 tracking-tight group-hover:text-white transition-colors">
                    {ind.name}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-md sm:text-right group-hover:text-gray-400 transition-colors">
                    {ind.teaser}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MarketingShell>
  );
}

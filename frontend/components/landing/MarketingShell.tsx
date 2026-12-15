import Link from 'next/link';
import type { ReactNode } from 'react';
import { INDUSTRY_LIST } from '@/lib/industries';

/**
 * Shared chrome for public marketing pages (industry SEO pages).
 * Header stays minimal: brand + auth only.
 */
export default function MarketingShell({ children }: { children: ReactNode }) {
  const year = new Date().getFullYear();

  return (
    <main
      className="min-h-screen bg-gray-950 flex flex-col relative overflow-hidden"
      style={{ fontFamily: 'var(--font-manrope, Manrope, sans-serif)' }}
    >
      <div className="absolute top-16 left-[-160px] w-[420px] h-[420px] rounded-full bg-gray-700/20 blur-[140px] pointer-events-none" />
      <div className="absolute top-[48%] right-[-180px] w-[400px] h-[400px] rounded-full bg-gray-600/10 blur-[120px] pointer-events-none" />

      <header className="relative z-10 w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <img src="/favicon.svg" alt="" className="h-12 w-12 -mr-2" />
          <span className="text-gray-100 font-extrabold text-2xl tracking-tight">resolve</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-gray-400 hover:text-gray-100 transition-colors no-underline font-medium"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="text-sm bg-gray-100 text-gray-950 px-4 py-2 rounded-lg font-bold hover:bg-white transition-all no-underline"
          >
            Sign up
          </Link>
        </div>
      </header>

      <div className="relative z-10 flex-1">{children}</div>

      <footer className="relative z-10 w-full border-t border-gray-800/60 bg-gray-900/40 backdrop-blur-sm py-12 px-6 mt-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 sm:col-span-1">
            <p className="text-gray-100 font-extrabold text-lg tracking-tight mb-2">resolve</p>
            <p className="text-xs text-gray-600 leading-relaxed">
              Everything your organization owns, buys, uses and manages — in one place.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Product</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link href="/#modules" className="hover:text-gray-300 transition-colors no-underline">
                  Modules
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-gray-300 transition-colors no-underline">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-gray-300 transition-colors no-underline">
                  Get started
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Industries</p>
            <ul className="space-y-2 text-sm text-gray-500">
              {INDUSTRY_LIST.map((ind) => (
                <li key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="hover:text-gray-300 transition-colors no-underline"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className="hover:text-gray-300 transition-colors no-underline">
                  All industries
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Legal</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link href="/legal" className="hover:text-gray-300 transition-colors no-underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal#privacy" className="hover:text-gray-300 transition-colors no-underline">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800/60 pt-6 text-center">
          <p className="text-xs text-gray-700">© {year} resolve</p>
        </div>
      </footer>
    </main>
  );
}

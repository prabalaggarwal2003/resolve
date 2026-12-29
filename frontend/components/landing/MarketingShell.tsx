import Link from 'next/link';
import type { ReactNode } from 'react';
import LandingFooter from './LandingFooter';

/**
 * Shared chrome for public marketing pages (industry SEO pages).
 * Header stays minimal: brand + auth only.
 */
export default function MarketingShell({ children }: { children: ReactNode }) {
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

      <LandingFooter />
    </main>
  );
}

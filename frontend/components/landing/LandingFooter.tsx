import Link from 'next/link';
import { INDUSTRY_LIST } from '@/lib/industries';

const HIDDEN_FOOTER_INDUSTRIES = new Set([
  'asset-management-for-coworking-spaces',
  'asset-management-for-retail-stores',
  'asset-management-for-construction',
]);

export default function LandingFooter({ isHome = false }: { isHome?: boolean }) {
  const anchor = (hash: string) => (isHome ? hash : `/${hash}`);
  const footerIndustries = INDUSTRY_LIST.filter((ind) => !HIDDEN_FOOTER_INDUSTRIES.has(ind.slug));

  return (
    <footer className="relative z-10 w-full border-t border-gray-800/60 bg-gray-900/40 backdrop-blur-sm py-12 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-10">
        <div className="col-span-2 sm:col-span-1">
          <p className="text-gray-100 font-extrabold text-lg tracking-tight mb-2">
            resolve
          </p>
          <p className="text-xs text-gray-600 leading-relaxed">
            Everything your organization owns, buys, uses and manages - in one place.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
            Product
          </p>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>
              <Link
                href={anchor('#modules')}
                className="hover:text-gray-300 transition-colors no-underline"
              >
                Modules
              </Link>
            </li>
            <li>
              <Link
                href={anchor('#industries')}
                className="hover:text-gray-300 transition-colors no-underline"
              >
                Industries
              </Link>
            </li>
            <li>
              <Link
                href={anchor('#pricing')}
                className="hover:text-gray-300 transition-colors no-underline"
              >
                Pricing
              </Link>
            </li>
            <li>
              <Link
                href="/signup"
                className="hover:text-gray-300 transition-colors no-underline"
              >
                Get started
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
            Industries
          </p>
          <ul className="space-y-2 text-sm text-gray-500">
            {footerIndustries.map((ind) => (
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
              <Link
                href="/industries"
                className="hover:text-gray-300 transition-colors no-underline"
              >
                All industries
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
            Account
          </p>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>
              <Link
                href="/login"
                className="hover:text-gray-300 transition-colors no-underline"
              >
                Sign in
              </Link>
            </li>
            <li>
              <Link
                href="/signup"
                className="hover:text-gray-300 transition-colors no-underline"
              >
                Register
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
            Legal
          </p>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>
              <Link
                href="/legal"
                className="hover:text-gray-300 transition-colors no-underline"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                href="/legal#privacy"
                className="hover:text-gray-300 transition-colors no-underline"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/legal#copyright"
                className="hover:text-gray-300 transition-colors no-underline"
              >
                Copyright &amp; IP
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
            Contact
          </p>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>
              <a
                href="mailto:resolveishere@gmail.com"
                className="hover:text-gray-300 transition-colors no-underline"
              >
                resolveishere@gmail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+919811186846"
                className="hover:text-gray-300 transition-colors no-underline"
              >
                +91 98111 86846
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800/60 pt-6 text-center">
        <p className="text-xs text-gray-700">
          © {new Date().getFullYear()} resolve · Free to use · No credit card required
        </p>
      </div>
    </footer>
  );
}

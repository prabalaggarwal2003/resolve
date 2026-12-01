import Link from 'next/link';
import { HELP_BASE_PATH } from '@/lib/help';

export default function HelpNotFound({ what }: { what: 'section' | 'topic' }) {
  return (
    <div className="max-w-xl mx-auto rounded-2xl border border-gray-800/60 bg-gray-900/40 px-6 py-12 text-center">
      <p className="text-base font-semibold text-gray-100">This help {what} doesn’t exist</p>
      <p className="text-sm text-gray-400 mt-1">The link may be old or mistyped.</p>
      <Link
        href={HELP_BASE_PATH}
        className="mt-5 inline-flex rounded-lg border border-gray-700/60 px-3 py-1.5 text-xs font-medium text-gray-200 no-underline hover:bg-gray-800 transition-colors"
      >
        Back to Help Centre
      </Link>
    </div>
  );
}

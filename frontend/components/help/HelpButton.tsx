'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HELP_BASE_PATH } from '@/lib/help';

export default function HelpButton({ onNavigate, className = '' }: { onNavigate?: () => void; className?: string }) {
  const pathname = usePathname() ?? '';
  const active = pathname.startsWith(HELP_BASE_PATH);
  const href = active || !pathname ? HELP_BASE_PATH : `${HELP_BASE_PATH}?from=${encodeURIComponent(pathname)}`;

  return (
    <Link
      href={href}
      onClick={() => onNavigate?.()}
      aria-label="Open Help Centre"
      title="Help Centre"
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold no-underline transition-colors
        ${active
          ? 'border-gray-500 bg-gray-100/10 text-gray-100'
          : 'border-gray-700/60 text-gray-400 hover:text-gray-100 hover:border-gray-500 hover:bg-gray-800/60'
        } ${className}`}
    >
      ?
    </Link>
  );
}

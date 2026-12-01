'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { HELP_BASE_PATH } from '@/lib/help';

type Props = {
  /** When set, typing updates the parent directly instead of navigating. */
  value?: string;
  onChange?: (value: string) => void;
  autoFocus?: boolean;
  size?: 'lg' | 'sm';
};

export default function HelpSearchInput({ value, onChange, autoFocus, size = 'lg' }: Props) {
  const router = useRouter();
  const [local, setLocal] = useState(value ?? '');

  useEffect(() => {
    if (value !== undefined) setLocal(value);
  }, [value]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onChange) return;
    const q = local.trim();
    router.push(q ? `${HELP_BASE_PATH}?q=${encodeURIComponent(q)}` : HELP_BASE_PATH);
  };

  const pad = size === 'lg' ? 'py-3 pl-11 pr-4 text-sm' : 'py-2 pl-9 pr-3 text-sm';
  const iconLeft = size === 'lg' ? 'left-4' : 'left-3';

  return (
    <form onSubmit={submit} role="search" className="relative w-full">
      <label htmlFor="help-search" className="sr-only">
        Search help topics
      </label>
      <svg
        aria-hidden
        className={`absolute ${iconLeft} top-1/2 -translate-y-1/2 text-gray-500`}
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        id="help-search"
        type="search"
        autoFocus={autoFocus}
        value={local}
        onChange={(e) => {
          setLocal(e.target.value);
          onChange?.(e.target.value);
        }}
        placeholder="Search help, e.g. “import assets” or “QR code”"
        className={`w-full rounded-xl border border-gray-700/60 bg-gray-950/60 text-gray-100 placeholder:text-gray-600 focus:outline-none focus:border-gray-500 transition-colors ${pad}`}
      />
    </form>
  );
}

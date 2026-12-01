'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import LoadingSpinner from '@/components/LoadingSpinner';
import HelpSearchInput from '@/components/help/HelpSearchInput';
import {
  HELP_BASE_PATH,
  HELP_SECTIONS,
  searchHelp,
  sectionForPath,
  sectionHref,
  topicHref,
} from '@/lib/help';

function HelpHome() {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const from = params.get('from');

  const results = useMemo(() => searchHelp(query), [query]);
  const suggested = useMemo(() => sectionForPath(from), [from]);
  const searching = query.trim().length > 0;

  const updateQuery = (value: string) => {
    setQuery(value);
    const q = value.trim();
    router.replace(q ? `${HELP_BASE_PATH}?q=${encodeURIComponent(q)}` : HELP_BASE_PATH, { scroll: false });
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-100">Help Centre</h1>
        <p className="text-sm text-gray-400 mt-1">
          Short guides for everything in resolve. Search for a task or pick a topic below.
        </p>
      </div>

      <div className="mb-8 max-w-2xl">
        <HelpSearchInput value={query} onChange={updateQuery} autoFocus />
      </div>

      {searching ? (
        <section aria-live="polite">
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
            {results.length === 0
              ? 'No results'
              : `${results.length} result${results.length === 1 ? '' : 's'} for “${query.trim()}”`}
          </p>
          {results.length === 0 ? (
            <div className="rounded-2xl border border-gray-800/60 bg-gray-900/40 px-6 py-10 text-center">
              <p className="text-sm text-gray-300">We couldn’t find a help topic for that.</p>
              <p className="text-sm text-gray-500 mt-1">Try a shorter word, such as “asset”, “import”, “issue” or “report”.</p>
              <button
                type="button"
                onClick={() => updateQuery('')}
                className="mt-4 rounded-lg border border-gray-700/60 px-3 py-1.5 text-xs font-medium text-gray-200 hover:bg-gray-800 transition-colors"
              >
                Clear search
              </button>
            </div>
          ) : (
            <ul className="space-y-2">
              {results.map(({ section, topic }) => (
                <li key={`${section.id}/${topic.id}`}>
                  <Link
                    href={topicHref(section.id, topic.id)}
                    className="block rounded-xl border border-gray-800/60 bg-gray-900/40 px-4 py-3 no-underline hover:border-gray-700 hover:bg-gray-800/40 transition-colors"
                  >
                    <p className="text-xs text-gray-500">
                      {section.icon} {section.title}
                    </p>
                    <p className="text-sm font-semibold text-gray-100 mt-0.5">{topic.title}</p>
                    <p className="text-sm text-gray-400 mt-0.5">{topic.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <>
          {suggested && (
            <Link
              href={sectionHref(suggested.id)}
              className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-gray-700/60 bg-gray-800/30 px-5 py-4 no-underline hover:bg-gray-800/50 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-widest text-gray-500">Help for the page you were on</p>
                <p className="text-sm font-semibold text-gray-100 mt-1">
                  {suggested.icon} {suggested.title}
                </p>
              </div>
              <span aria-hidden className="text-gray-400">→</span>
            </Link>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HELP_SECTIONS.map((section) => (
              <div
                key={section.id}
                className="flex flex-col rounded-2xl border border-gray-800/60 bg-gray-900/40 p-5"
              >
                <Link href={sectionHref(section.id)} className="no-underline group">
                  <div className="text-2xl leading-none">{section.icon}</div>
                  <h2 className="text-base font-semibold text-gray-100 mt-3 group-hover:text-white">{section.title}</h2>
                  <p className="text-sm text-gray-400 mt-1">{section.description}</p>
                </Link>
                <ul className="mt-4 space-y-1.5 flex-1">
                  {section.topics.slice(0, 4).map((topic) => (
                    <li key={topic.id}>
                      <Link
                        href={topicHref(section.id, topic.id)}
                        className="text-sm text-gray-400 hover:text-gray-100 no-underline transition-colors"
                      >
                        {topic.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={sectionHref(section.id)}
                  className="mt-4 text-xs font-medium text-gray-300 hover:text-gray-100 no-underline"
                >
                  View all {section.topics.length} topics →
                </Link>
              </div>
            ))}
          </div>
        </>
      )}

      <p className="mt-10 text-xs text-gray-500">
        Can’t see a page mentioned here? Your role may not include it. Ask your administrator to update your access.
      </p>
    </div>
  );
}

export default function HelpPage() {
  return (
    <Suspense fallback={<LoadingSpinner message="Loading help…" />}>
      <HelpHome />
    </Suspense>
  );
}

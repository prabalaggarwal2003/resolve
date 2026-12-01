'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import HelpBreadcrumbs from '@/components/help/HelpBreadcrumbs';
import HelpNotFound from '@/components/help/HelpNotFound';
import HelpSearchInput from '@/components/help/HelpSearchInput';
import HelpSectionNav from '@/components/help/HelpSectionNav';
import HelpTopicBody from '@/components/help/HelpTopicBody';
import { HELP_BASE_PATH, findTopic, sectionHref, topicHref } from '@/lib/help';

export default function HelpTopicPage() {
  const params = useParams<{ section: string; topic: string }>();
  const found = findTopic(params?.section ?? '', params?.topic ?? '');

  if (!found) return <HelpNotFound what="topic" />;
  const { section, topic, prev, next } = found;

  return (
    <div className="max-w-6xl mx-auto">
      <HelpBreadcrumbs
        items={[
          { label: 'Help Centre', href: HELP_BASE_PATH },
          { label: section.title, href: sectionHref(section.id) },
          { label: topic.title },
        ]}
      />

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="hidden lg:block w-60 shrink-0">
          <div className="sticky top-0 space-y-6">
            <HelpSearchInput size="sm" />
            <div className="flex flex-col gap-0.5">
              <p className="px-3 pb-2 text-xs font-semibold text-gray-600 uppercase tracking-widest">In this section</p>
              {section.topics.map((t) => {
                const active = t.id === topic.id;
                return (
                  <Link
                    key={t.id}
                    href={topicHref(section.id, t.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm no-underline transition-colors
                      ${active ? 'bg-gray-100/10 text-gray-100' : 'text-gray-500 hover:text-gray-200 hover:bg-gray-800/60'}`}
                  >
                    {t.title}
                  </Link>
                );
              })}
            </div>
            <HelpSectionNav activeId={section.id} />
          </div>
        </aside>

        <article className="flex-1 min-w-0 max-w-3xl">
          <Link
            href={sectionHref(section.id)}
            className="lg:hidden mb-4 inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gray-200 no-underline"
          >
            ← Back to {section.title}
          </Link>

          <header className="mb-6">
            <p className="text-xs uppercase tracking-widest text-gray-500">
              {section.icon} {section.title}
            </p>
            <h1 className="text-2xl font-bold text-gray-100 mt-1">{topic.title}</h1>
            <p className="text-sm text-gray-400 mt-1">{topic.summary}</p>
          </header>

          <div className="rounded-2xl border border-gray-800/60 bg-gray-900/40 p-5 sm:p-6">
            <HelpTopicBody topic={topic} />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prev ? (
              <Link
                href={topicHref(section.id, prev.id)}
                className="rounded-xl border border-gray-800/60 px-4 py-3 no-underline hover:bg-gray-800/40 transition-colors"
              >
                <p className="text-xs text-gray-500">← Previous</p>
                <p className="text-sm text-gray-200 mt-0.5">{prev.title}</p>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {next && (
              <Link
                href={topicHref(section.id, next.id)}
                className="rounded-xl border border-gray-800/60 px-4 py-3 text-right no-underline hover:bg-gray-800/40 transition-colors"
              >
                <p className="text-xs text-gray-500">Next →</p>
                <p className="text-sm text-gray-200 mt-0.5">{next.title}</p>
              </Link>
            )}
          </div>

          <div className="lg:hidden mt-6">
            <HelpSearchInput size="sm" />
          </div>
        </article>
      </div>
    </div>
  );
}

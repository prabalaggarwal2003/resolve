'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import HelpBreadcrumbs from '@/components/help/HelpBreadcrumbs';
import HelpNotFound from '@/components/help/HelpNotFound';
import HelpSearchInput from '@/components/help/HelpSearchInput';
import HelpSectionNav from '@/components/help/HelpSectionNav';
import HelpTopicBody from '@/components/help/HelpTopicBody';
import { HELP_BASE_PATH, findSection, topicHref } from '@/lib/help';

export default function HelpSectionPage() {
  const params = useParams<{ section: string }>();
  const section = findSection(params?.section ?? '');

  if (!section) return <HelpNotFound what="section" />;

  return (
    <div className="max-w-6xl mx-auto">
      <HelpBreadcrumbs items={[{ label: 'Help Centre', href: HELP_BASE_PATH }, { label: section.title }]} />

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="hidden lg:block w-60 shrink-0">
          <div className="sticky top-0 space-y-6">
            <HelpSearchInput size="sm" />
            <HelpSectionNav activeId={section.id} />
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-100">
              <span className="mr-2">{section.icon}</span>
              {section.title}
            </h1>
            <p className="text-sm text-gray-400 mt-1">{section.description}</p>
          </div>

          <div className="lg:hidden mb-6">
            <HelpSearchInput size="sm" />
          </div>

          <div className="space-y-3">
            {section.topics.map((topic) => (
              <details
                key={topic.id}
                id={topic.id}
                className="group rounded-2xl border border-gray-800/60 bg-gray-900/40 open:bg-gray-900/60"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-gray-100">{topic.title}</h2>
                    <p className="text-sm text-gray-400 mt-0.5">{topic.summary}</p>
                  </div>
                  <span
                    aria-hidden
                    className="mt-0.5 text-lg leading-none text-gray-500 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="border-t border-gray-800/60 px-5 py-5">
                  <HelpTopicBody topic={topic} />
                  <Link
                    href={topicHref(section.id, topic.id)}
                    className="mt-5 inline-block text-xs text-gray-500 hover:text-gray-200 no-underline"
                  >
                    Open this topic on its own page →
                  </Link>
                </div>
              </details>
            ))}
          </div>

          <div className="lg:hidden mt-10">
            <HelpSectionNav activeId={section.id} />
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import type { HelpBlock, HelpTopic } from '@/lib/help';
import { useHelpAccess } from './useHelpAccess';

function Block({ block }: { block: HelpBlock }) {
  switch (block.type) {
    case 'text':
      return <p className="text-sm leading-relaxed text-gray-300">{block.text}</p>;
    case 'steps':
      return (
        <div>
          {block.title && <h3 className="text-sm font-semibold text-gray-100 mb-2">{block.title}</h3>}
          <ol className="space-y-2">
            {block.steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gray-700 bg-gray-800 text-[11px] font-semibold text-gray-200">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case 'list':
      return (
        <div>
          {block.title && <h3 className="text-sm font-semibold text-gray-100 mb-2">{block.title}</h3>}
          <ul className="space-y-1.5">
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-gray-300">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'tip':
      return (
        <div className="rounded-xl border border-emerald-800/40 bg-emerald-900/10 px-4 py-3 text-sm leading-relaxed text-emerald-100/90">
          <span className="font-semibold">Tip: </span>
          {block.text}
        </div>
      );
    case 'note':
      return (
        <div className="rounded-xl border border-amber-800/40 bg-amber-900/10 px-4 py-3 text-sm leading-relaxed text-amber-100/90">
          <span className="font-semibold">Good to know: </span>
          {block.text}
        </div>
      );
    case 'faq':
      return (
        <div className="divide-y divide-gray-800/60 rounded-xl border border-gray-800/60">
          {block.items.map((item, i) => (
            <details key={i} className="group px-4 py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-gray-200">
                {item.q}
                <span aria-hidden className="text-gray-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.a}</p>
            </details>
          ))}
        </div>
      );
  }
}

export function HelpTopicLinks({ topic }: { topic: HelpTopic }) {
  const { ready, canOpen } = useHelpAccess();
  if (!topic.links?.length || !ready) return null;

  const allowed = topic.links.filter(canOpen);
  const hidden = topic.links.length - allowed.length;

  return (
    <div className="pt-1">
      {allowed.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {allowed.map((link) => (
            <Link
              key={`${link.href}-${link.label}`}
              href={link.href}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-700/60 bg-gray-800/40 px-3 py-1.5 text-xs font-medium text-gray-200 no-underline hover:bg-gray-800 hover:border-gray-600 transition-colors"
            >
              {link.label}
              <span aria-hidden>→</span>
            </Link>
          ))}
        </div>
      )}
      {hidden > 0 && (
        <p className="mt-2 text-xs text-gray-500">
          {allowed.length > 0 ? 'Some related pages' : 'The pages for this topic'} are only open to certain roles. If you
          need access, ask your administrator.
        </p>
      )}
    </div>
  );
}

export default function HelpTopicBody({ topic, showLinks = true }: { topic: HelpTopic; showLinks?: boolean }) {
  return (
    <div className="space-y-5">
      {topic.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
      {showLinks && <HelpTopicLinks topic={topic} />}
    </div>
  );
}

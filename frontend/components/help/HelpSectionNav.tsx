import Link from 'next/link';
import { HELP_SECTIONS, sectionHref } from '@/lib/help';

export default function HelpSectionNav({ activeId }: { activeId?: string }) {
  return (
    <nav aria-label="Help sections" className="flex flex-col gap-0.5">
      <p className="px-3 pb-2 text-xs font-semibold text-gray-600 uppercase tracking-widest">Sections</p>
      {HELP_SECTIONS.map((section) => {
        const active = section.id === activeId;
        return (
          <Link
            key={section.id}
            href={sectionHref(section.id)}
            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm no-underline transition-colors
              ${active
                ? 'bg-gray-100/10 text-gray-100 border border-gray-700/60'
                : 'text-gray-500 hover:text-gray-200 hover:bg-gray-800/60'
              }`}
          >
            <span className="text-base leading-none">{section.icon}</span>
            <span>{section.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}

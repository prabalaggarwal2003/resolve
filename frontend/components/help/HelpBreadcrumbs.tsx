import Link from 'next/link';

export type Crumb = { label: string; href?: string };

export default function HelpBreadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex items-center gap-1.5 min-w-0">
            {i > 0 && <span aria-hidden className="text-gray-700">/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-gray-200 no-underline transition-colors truncate">
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-300 truncate" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

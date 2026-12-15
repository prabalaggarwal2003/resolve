import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import MarketingShell from '@/components/landing/MarketingShell';
import IndustryPageBody from '@/components/landing/IndustryPageBody';
import {
  getIndustry,
  INDUSTRY_SLUG_ALIASES,
  INDUSTRY_SLUGS,
} from '@/lib/industries';

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return INDUSTRY_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const industry = getIndustry(params.slug);
  if (!industry) {
    return { title: 'Industry | resolve' };
  }
  const canonicalPath = `/industries/${industry.slug}`;
  return {
    title: `${industry.title} | resolve`,
    description: industry.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${industry.title} | resolve`,
      description: industry.description,
      type: 'website',
      url: canonicalPath,
    },
  };
}

export default function IndustryPage({ params }: PageProps) {
  const raw = typeof params.slug === 'string' ? params.slug.toLowerCase().trim() : '';
  const aliased = INDUSTRY_SLUG_ALIASES[raw];
  if (aliased) {
    permanentRedirect(`/industries/${aliased}`);
  }

  const industry = getIndustry(raw);
  if (!industry) notFound();

  return (
    <MarketingShell>
      <IndustryPageBody industry={industry} />
    </MarketingShell>
  );
}

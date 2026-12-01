import type { HelpBlock, HelpSection, HelpTopic } from './types';
import { gettingStarted } from './sections/gettingStarted';
import { assetManagement } from './sections/assets';
import { businessPartners } from './sections/partners';
import { issueManagement } from './sections/issues';
import { dashboardReports } from './sections/reports';
import { usersSettings } from './sections/settings';

export type { HelpBlock, HelpLink, HelpSection, HelpTopic } from './types';

export const HELP_SECTIONS: HelpSection[] = [
  gettingStarted,
  assetManagement,
  businessPartners,
  issueManagement,
  dashboardReports,
  usersSettings,
];

export const HELP_BASE_PATH = '/dashboard/help';

export function sectionHref(sectionId: string) {
  return `${HELP_BASE_PATH}/${sectionId}`;
}

export function topicHref(sectionId: string, topicId: string) {
  return `${HELP_BASE_PATH}/${sectionId}/${topicId}`;
}

export function findSection(sectionId: string): HelpSection | undefined {
  return HELP_SECTIONS.find((s) => s.id === sectionId);
}

export function findTopic(sectionId: string, topicId: string) {
  const section = findSection(sectionId);
  if (!section) return undefined;
  const index = section.topics.findIndex((t) => t.id === topicId);
  if (index === -1) return undefined;
  return {
    section,
    topic: section.topics[index],
    prev: index > 0 ? section.topics[index - 1] : undefined,
    next: index < section.topics.length - 1 ? section.topics[index + 1] : undefined,
  };
}

/** Longest matching route prefix wins, so /dashboard/assets/import beats /dashboard. */
export function sectionForPath(pathname: string | null | undefined): HelpSection | undefined {
  if (!pathname) return undefined;
  let best: { section: HelpSection; length: number } | undefined;
  for (const section of HELP_SECTIONS) {
    for (const route of section.routes ?? []) {
      const matches = route === '/dashboard' ? pathname === route : pathname.startsWith(route);
      if (matches && (!best || route.length > best.length)) {
        best = { section, length: route.length };
      }
    }
  }
  return best?.section;
}

function blockText(block: HelpBlock): string {
  switch (block.type) {
    case 'text':
    case 'tip':
    case 'note':
      return block.text;
    case 'steps':
      return [block.title ?? '', ...block.steps].join(' ');
    case 'list':
      return [block.title ?? '', ...block.items].join(' ');
    case 'faq':
      return block.items.map((i) => `${i.q} ${i.a}`).join(' ');
  }
}

export type HelpSearchResult = { section: HelpSection; topic: HelpTopic; score: number };

export function searchHelp(query: string, limit = 30): HelpSearchResult[] {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
  if (terms.length === 0) return [];

  const results: HelpSearchResult[] = [];
  for (const section of HELP_SECTIONS) {
    for (const topic of section.topics) {
      const title = topic.title.toLowerCase();
      const summary = topic.summary.toLowerCase();
      const keywords = (topic.keywords ?? []).join(' ').toLowerCase();
      const body = topic.blocks.map(blockText).join(' ').toLowerCase();
      const sectionTitle = section.title.toLowerCase();

      let score = 0;
      let allMatched = true;
      for (const term of terms) {
        let termScore = 0;
        if (title.includes(term)) termScore += 10;
        if (keywords.includes(term)) termScore += 6;
        if (summary.includes(term)) termScore += 4;
        if (sectionTitle.includes(term)) termScore += 2;
        if (body.includes(term)) termScore += 1;
        if (termScore === 0) allMatched = false;
        score += termScore;
      }
      if (allMatched && score > 0) results.push({ section, topic, score });
    }
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

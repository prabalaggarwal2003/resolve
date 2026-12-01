import type { PermissionTabKey, TicketActionKey } from '@/lib/permissions';

export type HelpLink = {
  label: string;
  href: string;
  /** Show the link only to users who can read this tab. */
  tab?: PermissionTabKey;
  /** Show the link only to users who have this ticket action. */
  ticketAction?: TicketActionKey;
  /** Pages anyone can open (public pages, profile). */
  public?: boolean;
};

export type HelpBlock =
  | { type: 'text'; text: string }
  | { type: 'steps'; title?: string; steps: string[] }
  | { type: 'list'; title?: string; items: string[] }
  | { type: 'tip'; text: string }
  | { type: 'note'; text: string }
  | { type: 'faq'; items: { q: string; a: string }[] };

export type HelpTopic = {
  id: string;
  title: string;
  summary: string;
  keywords?: string[];
  blocks: HelpBlock[];
  links?: HelpLink[];
};

export type HelpSection = {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** Dashboard paths that should suggest this section in the Help Centre. */
  routes?: string[];
  topics: HelpTopic[];
};

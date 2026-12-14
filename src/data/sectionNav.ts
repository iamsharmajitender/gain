import type {SectionNavItem} from '@site/src/components/SectionPageLayout';

export const aboutSubtitle =
  'Architect and engineering leader: system design, platforms, and regulator-aligned AI — close enough to the code that architecture holds up in production.';

export const advisorySubtitle =
  'Advisory for CIOs, CTOs, and transformation leaders who need architecture decisions that survive production, regulation, and scale — from someone still close to the engineering.';

export const aboutTabs = [
  {id: 'about', label: 'About'},
  {id: 'work', label: 'Work'},
  {id: 'background', label: 'Background'},
  {id: 'credentials', label: 'Credentials'},
] as const;

export type AboutTabId = (typeof aboutTabs)[number]['id'];

/** @deprecated About uses in-page tabs; use `/about?tab=<id>` instead. */
export const aboutNav: SectionNavItem[] = aboutTabs.map((tab) => ({
  label: tab.label,
  href: tab.id === 'about' ? '/about' : `/about?tab=${tab.id}`,
}));

export const advisoryTabs = [
  {id: 'services', label: 'Services'},
  {id: 'approach', label: 'Approach'},
  {id: 'case-studies', label: 'Case Studies'},
  {id: 'engagement', label: 'Engagement'},
  {id: 'contact', label: 'Contact'},
] as const;

export type AdvisoryTabId = (typeof advisoryTabs)[number]['id'];

/** @deprecated Advisory uses in-page tabs; use `/advisory?tab=<id>` instead. */
export const advisoryNav: SectionNavItem[] = advisoryTabs.map((tab) => ({
  label: tab.label,
  href: tab.id === 'services' ? '/advisory' : `/advisory?tab=${tab.id}`,
}));

export const sitemapSubtitle =
  'How the site is organized: what each section covers and where to start.';

export const sitemapTabs = [
  {id: 'overview', label: 'Overview'},
  {id: 'frameworks', label: 'G.A.I.N Framework'},
  {id: 'blueprints', label: 'Blueprints'},
  {id: 'playbooks', label: 'Playbooks'},
  {id: 'enterprise-architecture', label: 'Enterprise'},
  {id: 'insights', label: 'Insights'},
  {id: 'about', label: 'About'},
  {id: 'advisory', label: 'Advisory'},
  {id: 'drafts', label: 'Drafts'},
] as const;

export type SitemapTabId = (typeof sitemapTabs)[number]['id'];

/** @deprecated Sitemap uses in-page tabs; use `/sitemap?tab=<id>` instead. */
export const sitemapNav: SectionNavItem[] = sitemapTabs.map((tab) => ({
  label: tab.label,
  href: tab.id === 'overview' ? '/sitemap' : `/sitemap?tab=${tab.id}`,
}));

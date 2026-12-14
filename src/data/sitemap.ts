import {
  FRAMEWORK_SITEMAP_ITEMS,
  frameworkHref,
  insightTagHref,
  insightTypeTagHref,
} from '@site/src/data/publishedRoutes';
import {draftInsightPages} from '@site/src/data/draftInsights.generated';
import type {DomainTagId} from '@site/src/data/depthDomainTags';
import {DOMAIN_TAG_LABELS} from '@site/src/data/depthDomainTags';
import {
  TYPE_TAG_DESCRIPTIONS,
  TYPE_TAG_FULL_LABELS,
  TYPE_TAG_IDS,
  type TypeTagId,
} from '@site/src/data/insightTags';

export type SitemapLink = {
  label: string;
  href?: string;
  draft?: boolean;
  description?: string;
};

export type SitemapLinkGroup = {
  heading: string;
  description?: string;
  links: SitemapLink[];
};

export type SitemapSection = {
  id: string;
  title: string;
  question: string;
  description: string;
  href?: string;
  links: SitemapLink[];
  featuredLink?: SitemapLink;
  linkGroups?: SitemapLinkGroup[];
};

function frameworkSitemapLinks(): SitemapLink[] {
  return [
    {label: 'Overview', href: '/frameworks'},
    ...FRAMEWORK_SITEMAP_ITEMS.map((item) => {
      const href = frameworkHref(item.slug);
      return href ? {label: item.label, href} : {label: item.label, draft: true};
    }),
  ];
}

const INSIGHT_DOMAIN_TAGS: DomainTagId[] = [
  'system-architecture',
  'ai-intelligence',
  'platforms-engineering',
  'governance-trust',
];

function insightDomainSitemapLinks(): SitemapLink[] {
  return INSIGHT_DOMAIN_TAGS.map((tagId) => ({
    label: DOMAIN_TAG_LABELS[tagId],
    href: insightTagHref(tagId),
  }));
}

function insightToneSitemapLinks(): SitemapLink[] {
  return TYPE_TAG_IDS.map((tagId: TypeTagId) => {
    const href = insightTypeTagHref(tagId);
    return {
      label: TYPE_TAG_FULL_LABELS[tagId],
      description: TYPE_TAG_DESCRIPTIONS[tagId],
      ...(href ? {href} : {draft: true}),
    };
  });
}

export const handbookSections: SitemapSection[] = [
  {
    id: 'frameworks',
    title: 'G.A.I.N Framework',
    question: 'Why governed AI works this way: principles, patterns, team boundaries',
    description:
      'Governed AI-Native Systems: principles, capability patterns, and team boundaries. The operating model for enterprise AI: grounded context, adaptive learning, intelligent reasoning, and native scalable design.',
    href: '/frameworks',
    links: frameworkSitemapLinks(),
  },
  {
    id: 'blueprints',
    title: 'Blueprints',
    question: 'Reference designs: full operating models for a capability',
    description:
      'End-to-end reference architectures — how a capability fits together before you open the playbooks.',
    href: '/blueprints',
    links: [
      {label: 'Overview', href: '/blueprints'},
      {label: 'Eval Blueprint', href: '/blueprints/evaluation-blueprint'},
      {label: 'Agents Blueprint', href: '/blueprints/agents-blueprint'},
      {label: 'LLM Blueprint', href: '/blueprints/llm-blueprint'},
      {label: 'Governance', href: '/blueprints/governance'},
      {label: 'Operating', href: '/blueprints/governance/operating'},
      {label: 'Runtime', href: '/blueprints/governance/runtime'},
      {label: 'Observability Blueprint', href: '/blueprints/observability-blueprint'},
      {label: 'RAG Blueprint', href: '/blueprints/rag-blueprint'},
      {label: 'MCP Blueprint', href: '/blueprints/mcp-blueprint'},
    ],
  },
  {
    id: 'playbooks',
    title: 'Playbooks',
    question: 'Operational guides: gates, schemas, and plane recipes',
    description:
      'Implementation playbooks paired with blueprints — eval engineering, golden datasets, plane evals, and more.',
    href: '/playbooks',
    links: [
      {label: 'Overview', href: '/playbooks'},
      {label: 'Evaluation', href: '/playbooks/evaluation'},
      {label: 'Agents', href: '/playbooks/agents'},
      {label: 'Intent router (Plane ①)', href: '/playbooks/agents/intent-router'},
      {label: 'LLM', href: '/playbooks/llm'},
      {label: 'Governance', href: '/playbooks/governance'},
      {label: 'Operating', href: '/playbooks/governance/operating'},
      {label: 'Runtime', href: '/playbooks/governance/runtime'},
      {label: 'RAG', href: '/playbooks/rag'},
      {label: 'MCP', href: '/playbooks/mcp'},
      {label: 'Observability', href: '/playbooks/observability'},
    ],
  },
  {
    id: 'enterprise-architecture',
    title: 'Enterprise Architecture',
    question: 'Domains, red flags, and the artefacts that keep a target architecture honest',
    description:
      'A working reference for enterprise architecture: five TOGAF domains, governance, assessment, and the templates a review can open.',
    href: '/enterprise-architecture',
    links: [
      {label: 'Overview', href: '/enterprise-architecture'},
      {label: 'EA Fundamentals', href: '/enterprise-architecture/ea-fundamentals'},
      {label: 'Business Architecture', href: '/enterprise-architecture/business-architecture'},
      {label: 'Data Architecture', href: '/enterprise-architecture/data-architecture'},
      {label: 'Application Architecture', href: '/enterprise-architecture/application-architecture'},
      {label: 'Technology Architecture', href: '/enterprise-architecture/technology-architecture'},
      {label: 'Architecture Governance', href: '/enterprise-architecture/architecture-governance'},
      {label: 'Architecture Principles', href: '/enterprise-architecture/architecture-principles'},
      {label: 'Reference Architectures', href: '/enterprise-architecture/reference-architectures'},
      {label: 'Architecture Patterns', href: '/enterprise-architecture/architecture-patterns'},
      {label: 'Non-Functional Requirements', href: '/enterprise-architecture/non-functional-requirements'},
      {label: 'Architecture Roadmaps', href: '/enterprise-architecture/architecture-roadmaps'},
      {label: 'Technology Standards', href: '/enterprise-architecture/technology-standards'},
      {label: 'Technical Debt', href: '/enterprise-architecture/technical-debt'},
      {label: 'Security Architecture', href: '/enterprise-architecture/security-architecture'},
      {label: 'Integration Architecture', href: '/enterprise-architecture/integration-architecture'},
      {label: 'AI Architecture', href: '/enterprise-architecture/ai-architecture'},
      {label: 'Architecture Risk and Assessment', href: '/enterprise-architecture/architecture-assessment'},
      {label: 'Industry Architecture', href: '/enterprise-architecture/industry-architecture'},
      {label: 'Banking Capability Model', href: '/enterprise-architecture/banking-capability-model'},
      {label: 'Templates and Reference Materials', href: '/enterprise-architecture/templates'},
      {label: 'One-Hour Unconditional Home Loan', href: '/enterprise-architecture/usecase/one-hour-unconditional-home-loan'},
    ],
  },
  {
    id: 'insights',
    title: 'Insights',
    question: 'Narrative thinking: essays and field lessons',
    description:
      'Essays, architecture breakdowns, and leadership perspectives on enterprise AI, platforms, and transformation. Published thinking rather than reference documentation.',
    href: '/insights',
    links: [],
    featuredLink: {
      label: 'All insights',
      href: '/insights',
      description: 'Every published essay, architecture breakdown, and field lesson.',
    },
    linkGroups: [
      {
        heading: 'Domain',
        description: 'Core domain pillars — shared across blueprints, architecture, and playbooks.',
        links: insightDomainSitemapLinks(),
      },
      {
        heading: 'Tone & Voice',
        description: 'Content-type tags — one per insight article.',
        links: insightToneSitemapLinks(),
      },
    ],
  },
];

export const siteSections: SitemapSection[] = [
  {
    id: 'about',
    title: 'About',
    question: 'Who builds this handbook',
    description:
      'Architect and engineering leader behind this handbook: work, background, and credentials.',
    href: '/about',
    links: [
      {label: 'About', href: '/about'},
      {label: 'Work', href: '/about?tab=work'},
      {label: 'Background', href: '/about?tab=background'},
      {label: 'Credentials', href: '/about?tab=credentials'},
    ],
  },
  {
    id: 'advisory',
    title: 'Advisory',
    question: 'How to engage for architecture, engineering leadership, and governed AI',
    description:
      'Advisory for enterprise architecture and engineering leadership, platform modernization, and governed AI.',
    href: '/advisory',
    links: [
      {label: 'Advisory', href: '/advisory'},
      {label: 'Approach', href: '/advisory?tab=approach'},
      {label: 'Case Studies', href: '/advisory?tab=case-studies'},
      {label: 'Engagement', href: '/advisory?tab=engagement'},
      {label: 'Contact', href: '/advisory?tab=contact'},
    ],
  },
];

function draftLinksFromSection(section: SitemapSection): SitemapLink[] {
  const fromLinks = section.links.filter((link) => link.draft);
  const fromGroups =
    section.linkGroups?.flatMap((group) => group.links.filter((link) => link.draft)) ?? [];
  return [...fromLinks, ...fromGroups];
}

function formatDraftDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00.000Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function insightDraftLinks(): SitemapLink[] {
  return draftInsightPages.map((page) => ({
    label: page.title,
    description: formatDraftDate(page.date),
    draft: true,
    ...(page.href ? {href: page.href} : {}),
  }));
}

/** Aggregated drafts across handbook sections for the Sitemap Drafts tab. */
export function getDraftsSitemapSection(): SitemapSection {
  const linkGroups: SitemapLinkGroup[] = [];

  for (const section of handbookSections) {
    if (section.id === 'insights') {
      continue;
    }

    const links = draftLinksFromSection(section);
    if (links.length === 0) {
      continue;
    }

    linkGroups.push({
      heading: section.title,
      description: section.question,
      links,
    });
  }

  const insights = insightDraftLinks();
  if (insights.length > 0) {
    linkGroups.push({
      heading: 'Insights',
      description:
        'Articles with draft: true in frontmatter. Links work in local preview; production lists titles only until publish.',
      links: insights,
    });
  }

  return {
    id: 'drafts',
    title: 'Drafts',
    question: 'Work in progress across the handbook',
    description:
      'Insight articles with draft: true, plus any handbook entries not yet published. Insight links work under local preview; production lists titles only until publish.',
    links: [],
    linkGroups,
  };
}

export function getHandbookSection(id: string): SitemapSection {
  const section = handbookSections.find((item) => item.id === id);
  if (!section) {
    throw new Error(`Unknown handbook section: ${id}`);
  }
  return section;
}

export function getSiteSection(id: string): SitemapSection {
  const section = siteSections.find((item) => item.id === id);
  if (!section) {
    throw new Error(`Unknown site section: ${id}`);
  }
  return section;
}

export function sitemapPageHref(sectionId: string): string {
  return `/sitemap?tab=${sectionId}`;
}

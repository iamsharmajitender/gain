import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type IconName =
  | 'target'
  | 'briefcase'
  | 'database'
  | 'layout-grid'
  | 'server'
  | 'shield-check'
  | 'chevron-down';

type ResponsibilityLayout = 'chips' | 'list' | 'row';

type DomainTone = 'accent' | 'neutral' | 'governance';

type Domain = {
  number?: string;
  title: string;
  purpose: string;
  responsibilities: string[];
  href: string;
  icon: IconName;
  badge?: string;
  layout: ResponsibilityLayout;
  tone: DomainTone;
};

const domains = {
  business: {
    number: '01',
    title: 'Business Architecture',
    purpose:
      'Defines business capabilities, value streams, processes, and operating models.',
    responsibilities: [
      'Capabilities',
      'Value streams',
      'Processes',
      'Operating model',
      'Strategy alignment',
    ],
    href: '/enterprise-architecture/business-architecture',
    icon: 'briefcase',
    badge: 'Why & What',
    layout: 'chips',
    tone: 'accent',
  },
  data: {
    number: '02',
    title: 'Data Architecture',
    purpose:
      'Defines how enterprise information is structured, managed, and governed.',
    responsibilities: [
      'Data models',
      'Ownership',
      'Data quality',
      'Integration',
      'Data platforms',
    ],
    href: '/enterprise-architecture/data-architecture',
    icon: 'database',
    layout: 'list',
    tone: 'neutral',
  },
  application: {
    number: '03',
    title: 'Application Architecture',
    purpose:
      'Shows how applications deliver business capabilities and exchange information.',
    responsibilities: [
      'Portfolio',
      'APIs',
      'Integration',
      'Services',
      'Modernisation',
    ],
    href: '/enterprise-architecture/application-architecture',
    icon: 'layout-grid',
    layout: 'list',
    tone: 'neutral',
  },
  technology: {
    number: '04',
    title: 'Technology Architecture',
    purpose:
      'Provides the infrastructure, platforms, and technology foundations that run enterprise applications.',
    responsibilities: [
      'Cloud',
      'Infrastructure',
      'Platforms',
      'Security',
      'Resilience',
    ],
    href: '/enterprise-architecture/technology-architecture',
    icon: 'server',
    badge: 'Foundation',
    layout: 'row',
    tone: 'accent',
  },
  governance: {
    title: 'Architecture Governance',
    purpose: 'A cross-cutting discipline across all architecture domains.',
    responsibilities: [
      'Principles',
      'Standards',
      'Design reviews',
      'Decisions',
      'Compliance',
    ],
    href: '/enterprise-architecture/architecture-governance',
    icon: 'shield-check',
    badge: 'Cross-cutting',
    layout: 'chips',
    tone: 'governance',
  },
} satisfies Record<string, Domain>;

function Icon({name, className}: {name: IconName; className?: string}): ReactNode {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

const iconPaths: Record<IconName, ReactNode> = {
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  briefcase: (
    <>
      <rect width="20" height="14" x="2" y="7" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5" />
      <path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3" />
    </>
  ),
  'layout-grid': (
    <>
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </>
  ),
  server: (
    <>
      <rect width="20" height="8" x="2" y="2" rx="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </>
  ),
  'shield-check': (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  'chevron-down': <path d="m6 9 6 6 6-6" />,
};

function Connector(): ReactNode {
  return (
    <div className={styles.connector} aria-hidden="true">
      <Icon name="chevron-down" className={styles.connectorIcon} />
    </div>
  );
}

function responsibilityClass(domain: Domain): string {
  if (domain.layout === 'list') {
    return styles.list;
  }
  if (domain.layout === 'row') {
    return styles.row;
  }
  return domain.tone === 'governance' ? styles.govChips : styles.chips;
}

function DomainCard({domain}: {domain: Domain}): ReactNode {
  const toneClass =
    domain.tone === 'governance'
      ? styles.governance
      : domain.tone === 'accent'
        ? styles.accent
        : styles.neutral;

  return (
    <Link
      to={domain.href}
      className={`${styles.card} ${toneClass}`}
    >
      {domain.layout === 'list' ? (
        <Icon name={domain.icon} className={styles.iconAbove} />
      ) : null}
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          {domain.layout === 'list' ? null : (
            <Icon name={domain.icon} className={styles.icon} />
          )}
          <h3 className={styles.title}>
            {domain.number ? `${domain.number}. ${domain.title}` : domain.title}
          </h3>
        </div>
        {domain.badge ? <span className={styles.badge}>{domain.badge}</span> : null}
      </div>
      <p className={styles.purpose}>{domain.purpose}</p>
      {domain.layout === 'chips' ? null : <div className={styles.flexGap} />}
      <ul className={responsibilityClass(domain)}>
        {domain.responsibilities.map((item) => (
          <li
            key={item}
            className={domain.tone === 'governance' ? styles.govChip : styles.item}
          >
            {item}
          </li>
        ))}
      </ul>
    </Link>
  );
}

export default function ArchitectureDomainModel(): ReactNode {
  return (
    <div className={styles.model}>
      <div className={styles.strategy}>
        <Icon name="target" className={styles.strategyIcon} />
        <h3 className={styles.strategyTitle}>Business strategy and objectives</h3>
        <p className={styles.strategySubtitle}>
          Business outcomes · Customer value · Strategic priorities
        </p>
      </div>
      <Connector />
      <DomainCard domain={domains.business} />
      <Connector />
      <div className={styles.pair}>
        <DomainCard domain={domains.data} />
        <Connector />
        <DomainCard domain={domains.application} />
      </div>
      <Connector />
      <DomainCard domain={domains.technology} />
      <div className={styles.governanceGap} aria-hidden="true" />
      <DomainCard domain={domains.governance} />
    </div>
  );
}

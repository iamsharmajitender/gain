import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  enterpriseArchitectureSidebar: [
    {
      type: 'category',
      label: 'Overview',
      collapsed: false,
      items: ['overview', 'ea-fundamentals'],
    },
    {
      type: 'category',
      label: 'Architecture Domains',
      collapsed: false,
      items: [
        'business-architecture',
        'data-architecture',
        'application-architecture',
        'technology-architecture',
        'architecture-governance',
      ],
    },
    {
      type: 'category',
      label: 'Architecture Practices',
      collapsed: true,
      items: [
        'architecture-principles',
        'reference-architectures',
        'architecture-patterns',
        'non-functional-requirements',
        'architecture-roadmaps',
        'technology-standards',
        'technical-debt',
        'security-architecture',
        'integration-architecture',
        'ai-architecture',
      ],
    },
    {
      type: 'category',
      label: 'Assessment',
      collapsed: true,
      items: ['architecture-assessment'],
    },
    {
      type: 'category',
      label: 'Industry and Resources',
      collapsed: true,
      items: ['industry-architecture', 'banking-capability-model', 'templates'],
    },
    {
      type: 'category',
      label: 'Use cases',
      collapsed: false,
      items: ['usecase/one-hour-unconditional-home-loan'],
    },
  ],
};

export default sidebars;

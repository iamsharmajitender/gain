import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {useWindowSize} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemTOCMobile from '@theme/DocItem/TOC/Mobile';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemContent from '@theme/DocItem/Content';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import ContentVisibility from '@theme/ContentVisibility';
import ContextualBackLink from '@site/src/components/ContextualBackLink';
import ViewCounter from '@site/src/components/ViewCounter';
import {backToFrameworks, backToInsights} from '@site/src/data/contextualBackLinks';
import type {Props} from '@theme/DocItem/Layout';

import styles from './styles.module.css';

function useDocTOC() {
  const {frontMatter, toc} = useDoc();
  const windowSize = useWindowSize();

  const hidden = frontMatter.hide_table_of_contents;
  const canRender = !hidden && toc.length > 0;

  const mobile = canRender ? <DocItemTOCMobile /> : undefined;

  const desktop =
    canRender && (windowSize === 'desktop' || windowSize === 'ssr') ? (
      <DocItemTOCDesktop />
    ) : undefined;

  return {
    hidden,
    mobile,
    desktop,
  };
}

function FrameworkBackLink(): ReactNode {
  const {metadata} = useDoc();
  const isFrameworkOverview =
    metadata.pluginId === 'frameworks' &&
    (metadata.slug === '/' || metadata.permalink === '/frameworks');

  if (metadata.pluginId !== 'frameworks' || isFrameworkOverview) {
    return null;
  }

  return <ContextualBackLink {...backToFrameworks} />;
}

function ArchitectureBackLink(): ReactNode {
  const {metadata} = useDoc();
  const isArchitectureIndex =
    metadata.pluginId === 'architecture' &&
    (metadata.slug === '/' || metadata.permalink === '/architecture');

  if (metadata.pluginId !== 'architecture' || isArchitectureIndex) {
    return null;
  }

  return <ContextualBackLink {...backToInsights} />;
}

function isArchitectureArticle(permalink: string | undefined): boolean {
  return Boolean(
    permalink && permalink.startsWith('/architecture/') && permalink !== '/architecture',
  );
}

function architectureArticleDate(value: unknown): {iso: string; label: string} | null {
  const raw =
    value instanceof Date && !Number.isNaN(value.getTime())
      ? value.toISOString()
      : typeof value === 'string'
        ? value
        : '';
  const match = raw.match(/\d{4}-\d{2}-\d{2}/);
  const iso = match ? match[0] : '';

  if (!iso) {
    return null;
  }

  return {
    iso,
    label: new Date(`${iso}T00:00:00.000Z`).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }),
  };
}

export default function DocItemLayout({children}: Props): ReactNode {
  const docTOC = useDocTOC();
  const {metadata, frontMatter} = useDoc();
  const architectureDate = isArchitectureArticle(metadata.permalink)
    ? architectureArticleDate(frontMatter.date)
    : null;
  return (
    <div className="row">
      <div className={clsx('col', !docTOC.hidden && styles.docItemCol)}>
        <ContentVisibility metadata={metadata} />
        <DocVersionBanner />
        <div className={styles.docItemContainer}>
          <article>
            <FrameworkBackLink />
            <ArchitectureBackLink />
            <DocBreadcrumbs />
            <DocVersionBadge />
            {architectureDate ? (
              <div className="gain-architecture-meta">
                <time dateTime={architectureDate.iso}>{architectureDate.label}</time>
                <ViewCounter pageSlug={metadata.permalink} withSpacer />
              </div>
            ) : (
              <div className="gain-view-counter">
                <ViewCounter pageSlug={metadata.permalink} />
              </div>
            )}
            {docTOC.mobile}
            <DocItemContent>{children}</DocItemContent>
            <DocItemFooter />
          </article>
          <DocItemPaginator />
        </div>
      </div>
      {docTOC.desktop && <div className="col col--3">{docTOC.desktop}</div>}
    </div>
  );
}

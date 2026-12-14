import {useEffect, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {
  architecturePages,
  type ArchitecturePage,
} from '@site/src/data/architecturePages.generated';

function isLinked(
  page: ArchitecturePage,
): page is ArchitecturePage & {href: string} {
  return Boolean(page.href);
}

function formatArchitectureDate(isoDate: string): string {
  return new Date(`${isoDate.slice(0, 10)}T00:00:00.000Z`)
    .toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    })
    .toUpperCase();
}

export default function ArchitectureIndex(): ReactNode {
  const pages = architecturePages.filter(isLinked);

  useEffect(() => {
    document.documentElement.dataset.architectureIndex = 'true';
    return () => {
      delete document.documentElement.dataset.architectureIndex;
    };
  }, []);

  return (
    <div className="gain-architecture-index">
      <div className="gain-doc-header gain-insights-header">
        <h1 className="gain-doc-title">Architecture</h1>
        <p className="gain-doc-subtitle">
          High-level architecture for each system: services, APIs, store keys, and the request path.
        </p>
      </div>
      <div className="gain-insights-list">
        {pages.map((page) => (
          <article key={page.href} className="gain-insight-card">
            <Link to={page.href} className="gain-insight-card__link">
              <div className="gain-insight-card__thumb">
                <span className="gain-insight-card__type gain-insight-card__type--arch">
                  ARC
                </span>
                {page.image ? (
                  <img src={page.image} alt="" loading="lazy" />
                ) : (
                  <div className="gain-insight-card__thumb-placeholder" aria-hidden />
                )}
              </div>
              <div className="gain-insight-card__body">
                <h2 className="gain-insight-card__title">{page.title}</h2>
                {page.description ? (
                  <p className="gain-insight-card__desc">{page.description}</p>
                ) : null}
                <div className="gain-insight-card__meta">
                  {page.date ? (
                    <time
                      className="gain-insight-card__date"
                      dateTime={page.date.slice(0, 10)}>
                      {formatArchitectureDate(page.date)}
                    </time>
                  ) : null}
                  {page.draft ? (
                    <span className="gain-insight-card__draft" aria-label="Draft article">
                      Draft
                    </span>
                  ) : null}
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

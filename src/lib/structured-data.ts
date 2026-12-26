import { site } from '../site';
import type { Post } from './content';

type JsonLd = Record<string, unknown>;

/** One step in a breadcrumb trail, from the home page down. */
export interface Crumb { name: string; path: string; }

const link = (path: string, base: URL): string => new URL(path, base).href;

/** The site owner. Other entries point at this one through its @id. */
export const person = (base: URL): JsonLd => ({
  '@type': 'Person',
  '@id': link('/about/#gideon', base),
  name: site.name,
  url: link('/about/', base),
  jobTitle: 'Cloud Solution Architect',
  worksFor: { '@type': 'Organization', name: 'Microsoft' },
  knowsAbout: ['Microsoft Power Platform', 'Microsoft Copilot Studio', 'Microsoft Azure', 'Microsoft Dynamics 365', 'Application lifecycle management'],
  sameAs: [site.github, site.linkedin],
});

export const website = (base: URL): JsonLd => ({
  '@type': 'WebSite',
  '@id': link('/#website', base),
  name: site.name,
  url: link('/', base),
  description: site.description,
  inLanguage: 'en-GB',
  publisher: { '@id': link('/about/#gideon', base) },
});

export const blogPosting = ({ id, data }: Post, base: URL): JsonLd => ({
  '@type': 'BlogPosting',
  headline: data.title,
  description: data.description,
  datePublished: data.published.toISOString(),
  dateModified: (data.updated ?? data.published).toISOString(),
  mainEntityOfPage: link(`/blog/${id}/`, base),
  image: link(site.shareImage, base),
  articleSection: data.topic,
  keywords: data.tags.join(', '),
  inLanguage: 'en-GB',
  author: person(base),
});

export const breadcrumbs = (trail: Crumb[], base: URL): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: link(c.path, base) })),
});

/** Wraps entries in one JSON-LD graph. Escapes "<" so article text can't close the script tag. */
export const toJsonLd = (entries: JsonLd[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': entries }).replace(/</g, '\\u003c');

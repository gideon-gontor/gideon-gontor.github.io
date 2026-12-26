import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const topics = [
  { name: 'Power Platform', slug: 'power-platform', description: 'Apps, flows and Dataverse.' },
  { name: 'AI & Copilot', slug: 'ai-copilot', description: 'Agents, MCP servers and connecting AI to company systems.' },
  { name: 'Azure', slug: 'azure', description: 'Hosting, integration and monitoring.' },
  { name: 'Governance & ALM', slug: 'governance-alm', description: 'Environments, pipelines and who is allowed to do what.' },
  { name: 'Dynamics 365', slug: 'dynamics-365', description: 'Connecting Dynamics 365 to everything around it.' },
] as const;

export const projects = [
  { title: 'Power Platform samples', repo: 'power-platform-samples', description: 'Apps, flows and Dataverse examples.' },
  { title: 'Copilot Studio samples', repo: 'copilot-studio-samples', description: 'Agents, and ways to connect them to other systems.' },
  { title: 'Azure AI samples', repo: 'azure-ai-samples', description: 'Experiments with Azure AI services.' },
  { title: 'Power Platform ALM', repo: 'power-platform-alm', description: 'Version control and automated deployments.' },
] as const;

/** Published posts, newest first. Drafts and future-dated posts are left out. */
export async function posts(): Promise<Post[]> {
  const live = await getCollection('blog', ({ data }) => !data.draft && data.published <= new Date());
  return live.sort((a, b) => b.data.published.getTime() - a.data.published.getTime() || a.data.title.localeCompare(b.data.title));
}

/** Formats a date as "26 Dec 2026". */
export const formatDate = (date: Date): string =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);

/** "1 article", "3 articles". */
export const countLabel = (count: number): string => `${count} article${count === 1 ? '' : 's'}`;

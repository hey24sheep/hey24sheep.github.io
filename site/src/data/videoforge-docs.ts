// The videoforge docs at /videoforge/docs/ are the videoforge repo's own Markdown, fetched at build time from
// this commit (src/content.config.ts). To publish newer docs: set `commit` to the videoforge commit and push.
import { repo, url } from './videoforge';

export const commit = '2602570';
export const docsUrl = `${url}/docs/`;
export const raw = (file: string) => `https://raw.githubusercontent.com/hey24sheep/videoforge/${commit}/${file}`;
export const blob = (path: string) => `${repo}/blob/main/${path}`;

// Sidebar order. `file` is the path in the videoforge repo; Getting started is one section of its README.
export const pages = [
  { slug: 'getting-started', title: 'Getting started', file: 'README.md', section: '## ⚡ Quickstart' },
  { slug: 'setup', title: 'Setup', file: 'docs/setup.md' },
  { slug: 'episodes', title: 'Series and episodes', file: 'docs/episodes.md' },
  { slug: 'workflow', title: 'Workflow', file: 'docs/workflow.md' },
  { slug: 'release', title: 'Render, check, release', file: 'docs/release.md' },
  { slug: 'reference', title: 'Episode reference', file: 'docs/reference.md' },
  { slug: 'cli', title: 'CLI reference', file: 'docs/cli.md' },
  { slug: 'mcp', title: 'MCP server', file: 'docs/mcp.md' },
  { slug: 'mcp-tools', title: 'MCP tool reference', file: 'docs/mcp-tools.md' },
  { slug: 'gui', title: 'GUI', file: 'docs/gui.md' },
  { slug: 'judges', title: 'Judges', file: 'docs/judges.md' },
  { slug: 'titles', title: 'Title sequences', file: 'docs/titles.md' },
  { slug: 'benchmarks', title: 'Benchmarks', file: 'docs/benchmarks.md' },
] as { slug: string; title: string; file: string; section?: string }[];

export const pageUrl = (slug: string) => `${url}/docs/${slug}`;

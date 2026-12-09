import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { url as vfUrl, media, showreel, samples } from '../data/videoforge';
import { docsUrl, pages, pageUrl } from '../data/videoforge-docs';

// Rebuilt on every deploy (and daily), so lastmod tracks the latest content and star counts.
// The videoforge entry lists its videos (Google video sitemap extension).
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const video = (file: string, title: string, text: string, seconds: number, date: string) => `
    <video:video>
      <video:thumbnail_loc>${site.url}${file}.jpg</video:thumbnail_loc>
      <video:title>${esc(title)}</video:title>
      <video:description>${esc(text)}</video:description>
      <video:content_loc>${site.url}${file}.mp4</video:content_loc>
      <video:duration>${seconds}</video:duration>
      <video:publication_date>${date}</video:publication_date>
    </video:video>`;

const today = new Date().toISOString().slice(0, 10);
const page = (loc: string) => `
  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
  </url>`;

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>${site.url}/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
  </url>
  <url>
    <loc>${vfUrl}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>${video(`${media}showreel`, showreel.name, showreel.text, showreel.seconds, showreel.date)}${samples.map((s) => video(`${media}samples/${s.id}`, `${s.name}: videoforge sample`, s.text, s.seconds, s.date)).join('')}
  </url>${[docsUrl, ...pages.map((p) => pageUrl(p.slug))].map(page).join('')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );

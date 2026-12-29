// 검색엔진용 사이트 지도 (/sitemap.xml). 프로젝트와 노트를 올리면 자동으로 추가돼요.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  // 단상은 따로 페이지가 없어서 빼요
  const notes = await getCollection('notes', ({ data }) => !data.draft && data.kind !== '단상');
  const paths = [
    '/', '/notes/', '/photos/', '/about/',
    ...projects.map((p) => `/projects/${p.id}/`),
    ...notes.map((n) => `/notes/${n.id}/`),
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(base + p, site)}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

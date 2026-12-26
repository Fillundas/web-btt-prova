// Mapa del lloc per a Google: totes les pàgines, en els tres idiomes, i cada notícia.
// Es genera sol a cada publicació. Les notícies sense traduir només hi surten en català.
import type { APIRoute } from 'astro';
import { noticies } from '../lib/dades';
import { carpeta, A_ACTUALITAT, PER_PAGINA } from '../lib/noticies';
import type { Idioma } from '../lib/idioma';

const fixes = ['index', 'el-club', 'escola', 'comenca', 'competicio', 'bttools', 'actualitat'];
const idiomes: Idioma[] = ['ca', 'es', 'en'];

export const GET: APIRoute = async ({ site }) => {
  const url = (cami: string) => new URL(cami, site).href;
  const linies: string[] = [];
  for (const l of idiomes) {
    for (const p of fixes) linies.push(`<url><loc>${url(carpeta[l] + (p === 'index' ? '' : p + '.html'))}</loc></url>`);
    const llista = await noticies(l);
    const pagines = Math.ceil(Math.max(0, llista.length - A_ACTUALITAT) / PER_PAGINA);
    for (let i = 1; i <= pagines; i++) linies.push(`<url><loc>${url(carpeta[l] + (i === 1 ? 'noticies-anteriors' : 'noticies-anteriors-' + i) + '.html')}</loc></url>`);
    for (const n of llista.filter((x) => x.traduida))
      linies.push(`<url><loc>${url(carpeta[l] + 'actualitat/' + n.slug + '.html')}</loc>${n.data ? `<lastmod>${n.data}</lastmod>` : ''}</url>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${linies.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};

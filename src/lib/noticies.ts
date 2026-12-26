// Notícies: text amb format (Markdown del panell), resum automàtic i textos de la interfície.
import { Marked } from 'marked';
import type { Idioma } from './idioma';

// L'HTML escrit a mà al text no es fa servir: només el format de l'editor (negreta, títols, llistes, enllaços).
const md = new Marked({ breaks: true, gfm: true });
md.use({
  renderer: {
    html: ({ text }) => text.replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c]!),
    image: ({ text }) => text, // les fotos van al camp "Fotos addicionals"
    link({ href, tokens }) {
      const t = this.parser.parseInline(tokens);
      if (!/^(https?:|mailto:|tel:)/i.test(href)) return t;
      const fora = /^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${href.replace(/"/g, '&quot;')}"${fora}>${t}</a>`;
    },
  },
});

const avisos = /\[[A-ZÀ-Ú]{4,}[^\]]*\]/g;

/** Text de la notícia en HTML, amb els avisos [CONFIRMAR...] ressaltats en groc. */
export const textHtml = (text: string) =>
  (md.parse(text) as string).replace(avisos, (a) => `<span class="btt-pendent">${a}</span>`);

/** Text pla (sense format), per al resum i la descripció per a Google i les xarxes. */
export const textPla = (text: string) =>
  (md.parse(text) as string)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(amp|lt|gt|quot|#39);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[e as string]!)
    .replace(/\s+/g, ' ')
    .trim();

/** Primeres paraules del text, tallades sense partir cap paraula. */
export function resum(text: string, max = 160) {
  const pla = textPla(text);
  if (pla.length <= max) return pla;
  const tall = pla.slice(0, max);
  return tall.slice(0, tall.lastIndexOf(' ') > 80 ? tall.lastIndexOf(' ') : max).replace(/[\s,.;:–-]+$/, '') + '…';
}

/** Quantes notícies surten a Actualitat; la resta van a "Notícies anteriors". */
export const A_ACTUALITAT = 9;
/** Notícies per pàgina a "Notícies anteriors". */
export const PER_PAGINA = 12;

/** Carpeta de cada idioma dins la web ("" per al català). */
export const carpeta = { ca: '', es: 'es/', en: 'en/' } as const;

export const TN = {
  ca: {
    llegeix: 'Llegeix la notícia →', anteriors: 'Notícies anteriors', veureAnteriors: 'Veure les notícies anteriors →',
    anteriorsDesc: 'Arxiu de notícies del Club Esportiu Beach Tennis Torredembarra.',
    tornar: '← Totes les notícies', mes: 'Més notícies', fotos: 'Més fotos', comparteix: 'Comparteix aquesta notícia', comparteixBoto: 'Comparteix…',
    copia: "Copia l'enllaç", copiat: 'Enllaç copiat', paginaAnt: '← Més recents', paginaSeg: 'Més antigues →', pagina: 'Pàgina',
    fotoN: (n: number, t: string) => `Foto ${n} de la notícia «${t}»`, club: 'Club Esportiu Beach Tennis Torredembarra',
  },
  es: {
    llegeix: 'Leer la noticia →', anteriors: 'Noticias anteriores', veureAnteriors: 'Ver las noticias anteriores →',
    anteriorsDesc: 'Archivo de noticias del Club Esportiu Beach Tennis Torredembarra.',
    tornar: '← Todas las noticias', mes: 'Más noticias', fotos: 'Más fotos', comparteix: 'Comparte esta noticia', comparteixBoto: 'Compartir…',
    copia: 'Copiar el enlace', copiat: 'Enlace copiado', paginaAnt: '← Más recientes', paginaSeg: 'Más antiguas →', pagina: 'Página',
    fotoN: (n: number, t: string) => `Foto ${n} de la noticia «${t}»`, club: 'Club Esportiu Beach Tennis Torredembarra',
  },
  en: {
    llegeix: 'Read more →', anteriors: 'Older news', veureAnteriors: 'See older news →',
    anteriorsDesc: 'News archive of Club Esportiu Beach Tennis Torredembarra.',
    tornar: '← All news', mes: 'More news', fotos: 'More photos', comparteix: 'Share this story', comparteixBoto: 'Share…',
    copia: 'Copy link', copiat: 'Link copied', paginaAnt: '← Newer', paginaSeg: 'Older →', pagina: 'Page',
    fotoN: (n: number, t: string) => `Photo ${n} of “${t}”`, club: 'Club Esportiu Beach Tennis Torredembarra',
  },
} satisfies Record<Idioma, unknown>;

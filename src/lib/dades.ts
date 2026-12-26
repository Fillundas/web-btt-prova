import { getCollection } from 'astro:content';
import { T, type Idioma } from './idioma';
import { textHtml, resum } from './noticies';

/** Les fotos es desen com "/imatges/..."; aquí es converteixen en ruta relativa. */
const foto = (ruta: string, l: Idioma) => (/^https?:/.test(ruta) ? ruta : T[l].arrel + ruta.replace(/^\//, ''));

/** Data d'avui a Catalunya, AAAA-MM-DD. */
export const avui = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' }).format(new Date());

/** Notícies visibles: la més recent primer; les que tenen "posició" ocupen exactament aquell lloc. */
export async function noticies(l: Idioma) {
  const totes = (await getCollection('noticies')).filter((n) => n.data.visible);
  const fixes = totes.filter((n) => n.data.posicio).sort((a, b) => a.data.posicio! - b.data.posicio!);
  const llista = totes
    .filter((n) => !n.data.posicio)
    .sort((a, b) => (b.data.data ?? '').localeCompare(a.data.data ?? '') || b.id.localeCompare(a.id));
  for (const n of fixes) llista.splice(n.data.posicio! - 1, 0, n);
  return llista.map(({ id, data: n }) => {
    const tr = l === 'ca' ? undefined : n[l];
    const text = tr?.text || n.text;
    return {
      /** Nom de la pàgina de la notícia: actualitat/<slug>.html */
      slug: id,
      /** Té títol i text propis en aquest idioma (si no, es mostra el català) */
      traduida: l === 'ca' || !!(tr?.titol && tr?.text),
      titol: tr?.titol || n.titol,
      text,
      html: textHtml(text),
      resum: resum(text),
      alt: tr?.foto_descripcio || n.foto_descripcio || '',
      foto: foto(n.foto, l),
      /** Ruta de la foto des de l'arrel de la web, per fer adreces completes (xarxes socials) */
      fotoArrel: n.foto.replace(/^\//, ''),
      fotosExtra: (n.fotos_extra ?? []).map((f) => ({ foto: foto(f.foto, l), descripcio: f.descripcio })),
      enquadrament: { dalt: 'center 30%', centre: undefined, baix: 'center 80%' }[n.foto_enquadrament ?? 'centre'],
      data: n.data,
      categoria: T[l].categoria[n.categoria],
    };
  });
}

/** Torneigs visibles per data; els que no en tenen, al final. */
export async function torneigs(l: Idioma) {
  const tots = (await getCollection('torneigs')).filter((t) => t.data.visible);
  return tots
    .map(({ data: t }) => {
      const tr = l === 'ca' ? undefined : t[l];
      return {
        ...t,
        nom: tr?.nom || t.nom,
        categories: tr?.categories || t.categories,
        cartell: t.cartell && foto(t.cartell, l),
        ultimDia: t.data_fi ?? t.data_inici,
      };
    })
    .sort((a, b) => (a.data_inici ?? '9999').localeCompare(b.data_inici ?? '9999'));
}

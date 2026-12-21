export type Idioma = 'ca' | 'es' | 'en';

const MESOS = {
  ca: ['gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const parts = (d: string) => d.split('-').map(Number) as [number, number, number];

/** "Març de 2026" */
export function mesAny(d: string, l: Idioma) {
  const [a, m] = parts(d);
  const nom = MESOS[l][m - 1];
  return nom[0].toUpperCase() + nom.slice(1) + (l === 'en' ? ' ' : ' de ') + a;
}

const deMes = (m: number, l: Idioma) => {
  const nom = MESOS[l][m - 1];
  if (l === 'en') return ' ' + nom;
  return l === 'ca' && /^[ao]/.test(nom) ? " d'" + nom : ' de ' + nom;
};

/** "7 i 8 de març de 2026", "del 17 al 19 de juliol de 2026"... */
export function dies(inici: string, fi: string | undefined, l: Idioma) {
  const [a, m, d] = parts(inici);
  const any = (x: number) => (l === 'en' ? ' ' : ' de ') + x;
  if (!fi || fi === inici) return d + deMes(m, l) + any(a);
  const [a2, m2, d2] = parts(fi);
  if (a === a2 && m === m2) {
    if (d2 - d === 1) return `${d} ${{ ca: 'i', es: 'y', en: 'and' }[l]} ${d2}${deMes(m, l)}${any(a)}`;
    return l === 'en' ? `${d}–${d2}${deMes(m, l)}${any(a)}` : `Del ${d} al ${d2}${deMes(m, l)}${any(a)}`;
  }
  const primer = d + deMes(m, l) + (a === a2 ? '' : any(a));
  const segon = d2 + deMes(m2, l) + any(a2);
  return l === 'en' ? `${primer} – ${segon}` : `Del ${primer} al ${segon}`;
}

export const T = {
  ca: {
    lang: 'ca', arrel: '',
    menu: { index: 'Inici', 'el-club': 'El club', escola: 'Escola', competicio: 'Competició', bttools: 'BTTools', actualitat: 'Actualitat' },
    logoAlt: 'Logotip del Club Esportiu Beach Tennis Torredembarra', soci: 'Fes-te soci/a', menuNav: 'Menú principal', menuBoto: 'Menú', idioma: 'Idioma',
    categoria: { club: 'Club', competicio: 'Competició', partides: 'Partides obertes', escola: 'Escola' },
    dataPendent: 'Data per confirmar', proximTorneig: 'Pròxim torneig', inscriute: 'Inscriu-te', quadres: 'Quadres i horaris',
    inscripcions: 'Inscripcions →', fins: 'Inscripcions fins al', tancades: 'Inscripcions tancades', aviat: 'Inscripcions pròximament',
    resultats: 'Resultats →', calendari: 'Calendari de torneigs', passats: 'Torneigs anteriors', capTorneig: 'Aviat publicarem els pròxims torneigs.',
    proxims: 'Pròxims torneigs', inscripcionsQuadres: 'Inscripcions i quadres', fotoTorneig: 'Un jugador es llança a la sorra per tornar la pilota', cartell: 'Cartell del torneig',
  },
  es: {
    lang: 'es', arrel: '../',
    menu: { index: 'Inicio', 'el-club': 'El club', escola: 'Escuela', competicio: 'Competición', bttools: 'BTTools', actualitat: 'Actualidad' },
    logoAlt: 'Logotipo del Club Esportiu Beach Tennis Torredembarra', soci: 'Hazte socio/a', menuNav: 'Menú principal', menuBoto: 'Menú', idioma: 'Idioma',
    categoria: { club: 'Club', competicio: 'Competición', partides: 'Partidas abiertas', escola: 'Escuela' },
    dataPendent: 'Fecha por confirmar', proximTorneig: 'Próximo torneo', inscriute: 'Inscríbete', quadres: 'Cuadros y horarios',
    inscripcions: 'Inscripciones →', fins: 'Inscripciones hasta el', tancades: 'Inscripciones cerradas', aviat: 'Inscripciones próximamente',
    resultats: 'Resultados →', calendari: 'Calendario de torneos', passats: 'Torneos anteriores', capTorneig: 'Pronto publicaremos los próximos torneos.',
    proxims: 'Próximos torneos', inscripcionsQuadres: 'Inscripciones y cuadros', fotoTorneig: 'Un jugador se lanza a la arena para devolver la pelota', cartell: 'Cartel del torneo',
  },
  en: {
    lang: 'en', arrel: '../',
    menu: { index: 'Home', 'el-club': 'The club', escola: 'School', competicio: 'Competition', bttools: 'BTTools', actualitat: 'News' },
    logoAlt: 'Club Esportiu Beach Tennis Torredembarra logo', soci: 'Become a member', menuNav: 'Main menu', menuBoto: 'Menu', idioma: 'Language',
    categoria: { club: 'Club', competicio: 'Competition', partides: 'Open games', escola: 'School' },
    dataPendent: 'Date to be confirmed', proximTorneig: 'Next tournament', inscriute: 'Enter', quadres: 'Draws and schedules',
    inscripcions: 'Entries →', fins: 'Entries close on', tancades: 'Entries closed', aviat: 'Entries opening soon',
    resultats: 'Results →', calendari: 'Tournament calendar', passats: 'Past tournaments', capTorneig: 'Upcoming tournaments will be announced soon.',
    proxims: 'Upcoming tournaments', inscripcionsQuadres: 'Entries and draws', fotoTorneig: 'A player dives onto the sand to return the ball', cartell: 'Tournament poster',
  },
} as const;

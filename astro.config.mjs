import { defineConfig } from 'astro/config';

// 'preserve' genera actualitat.html (no actualitat/index.html): les adreces són les mateixes que a la maqueta.
// Tots els enllaços interns són relatius, així la web funciona en qualsevol carpeta o domini.
// 'site' és l'adreça pública de la web: es fa servir només per a les adreces completes
// (vista prèvia a WhatsApp i xarxes, Google i el mapa del lloc). Cal canviar-la en el pas al domini definitiu.
export default defineConfig({ site: 'https://nova.beachtennistorredembarra.com', build: { format: 'preserve' } });

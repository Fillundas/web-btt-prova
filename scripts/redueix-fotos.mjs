// Després de generar la web, redueix les fotos de la carpeta publicada (dist/imatges):
// com a màxim 1600 px d'amplada i compressió per a web. Els originals del repositori no es toquen.
// Així la web publicada pesa poc (GitHub Pages admet fins a 1 GB) i les pàgines carreguen ràpid.
import { readdir, stat, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const CARPETA = 'dist/imatges';
const AMPLADA = 1600;
const MIN_BYTES = 250 * 1024; // les fotos que ja pesen poc es deixen igual

async function* fitxers(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) yield* fitxers(ruta);
    else yield ruta;
  }
}

let abans = 0, despres = 0, reduides = 0;
for await (const ruta of fitxers(CARPETA)) {
  const ext = extname(ruta).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
  const mida = (await stat(ruta)).size;
  abans += mida;
  if (mida < MIN_BYTES) { despres += mida; continue; }
  let img = sharp(ruta).rotate().resize({ width: AMPLADA, withoutEnlargement: true });
  img = ext === '.png' ? img.png({ compressionLevel: 9, palette: true, quality: 85 })
    : ext === '.webp' ? img.webp({ quality: 80 })
    : img.jpeg({ quality: 80, mozjpeg: true });
  const nou = await img.toBuffer();
  if (nou.length < mida) { await writeFile(ruta, nou); reduides++; despres += nou.length; }
  else despres += mida;
}
const mb = (b) => (b / 1024 / 1024).toFixed(1) + ' MB';
console.log(`Fotos: ${reduides} reduïdes · ${mb(abans)} → ${mb(despres)}`);

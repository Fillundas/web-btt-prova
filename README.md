# Web del Club Esportiu Beach Tennis Torredembarra (prova)

- Notícies: `src/contingut/noticies/`. Torneigs: `src/contingut/torneigs/`. S'editen des de Pages CMS (https://app.pagescms.org).
- Pàgines fixes: `src/pages/` (català), `src/pages/es/` i `src/pages/en/`.
- Menú i capçalera: `src/layouts/Pagina.astro` i `src/lib/idioma.ts`. Peu: `src/components/Peu_*.astro`.
- Disseny: `public/estils.css`. Formularis del panell: `.pages.yml`.

En desar un canvi a la branca `main`, GitHub Actions genera la web i la publica.
A GitHub: Settings > Pages > Source > **GitHub Actions**.

Per veure-la a l'ordinador: `npm install` i `npm run dev`.

No hi deseu mai dades personals de socis ni contrasenyes: el repositori és públic.

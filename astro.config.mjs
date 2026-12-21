import { defineConfig } from 'astro/config';

// 'preserve' genera actualitat.html (no actualitat/index.html): les adreces són les mateixes que a la maqueta.
// Tots els enllaços interns són relatius, així la web funciona en qualsevol carpeta o domini.
export default defineConfig({ build: { format: 'preserve' } });

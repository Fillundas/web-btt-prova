import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// El panell pot desar camps buits com a "" o null: els tractem com si no hi fossin.
const buit = (v: unknown) => (v === '' || v === null ? undefined : v);
const opcional = <T extends z.ZodTypeAny>(t: T) => z.preprocess(buit, t.optional());
const text = z.string().trim().min(1);
const dia = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'La data ha de ser AAAA-MM-DD');
const enllac = z.string().trim().regex(/^https?:\/\//, "L'enllaç ha de començar per https://");
const visible = z.preprocess((v) => buit(v) ?? true, z.boolean());

const noticies = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/contingut/noticies' }),
  schema: z.object({
    titol: text,
    data: opcional(dia),
    categoria: z.enum(['club', 'competicio', 'partides', 'escola']),
    foto: text,
    foto_enquadrament: opcional(z.enum(['dalt', 'centre', 'baix'])),
    foto_descripcio: opcional(z.string()),
    text,
    posicio: opcional(z.number().int().min(1)),
    visible,
    es: opcional(z.object({ titol: opcional(z.string()), text: opcional(z.string()), foto_descripcio: opcional(z.string()) })),
    en: opcional(z.object({ titol: opcional(z.string()), text: opcional(z.string()), foto_descripcio: opcional(z.string()) })),
  }),
});

const torneigs = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/contingut/torneigs' }),
  schema: z
    .object({
      nom: text,
      tipus: z.enum(['federat', 'local']),
      data_inici: opcional(dia),
      data_fi: opcional(dia),
      lloc: opcional(z.string()),
      categories: opcional(z.string()),
      cartell: opcional(z.string()),
      inscripcio_enllac: opcional(enllac),
      inscripcio_fins: opcional(dia),
      quadres_enllac: opcional(enllac),
      resultats_enllac: opcional(enllac),
      visible,
      es: opcional(z.object({ nom: opcional(z.string()), categories: opcional(z.string()) })),
      en: opcional(z.object({ nom: opcional(z.string()), categories: opcional(z.string()) })),
    })
    .refine((t) => !t.data_fi || (t.data_inici && t.data_fi >= t.data_inici), {
      message: "La data de fi no pot ser anterior a la d'inici",
      path: ['data_fi'],
    }),
});

export const collections = { noticies, torneigs };

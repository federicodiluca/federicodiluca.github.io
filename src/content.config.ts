import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Il racconto di ciascun progetto, uno per file: src/content/progetti/<slug>.md, dove slug
// è quello del progetto in src/data/site-data.ts. Con draft: true la pagina non viene
// generata, così un racconto a metà non finisce online né nella sitemap.
const progetti = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/progetti" }),
  schema: z.object({
    /** Il titolo della pagina (H1) e, se manca seoTitle, anche il <title>, senza il nome del sito
     *  (lo aggiunge il layout). */
    title: z.string(),
    /** Versione corta per il <title>, quando col nome del sito supererebbe i 60 caratteri. */
    seoTitle: z.string().optional(),
    /** Meta description: una frase che dica di cosa parla il racconto, non dell'app. */
    description: z.string(),
    /** Data in cui il racconto è andato online: finisce nei dati strutturati e nella sitemap. */
    published: z.date().optional(),
    /** Ultima modifica sostanziale del testo, se c'è stata: va cambiata a mano. */
    updated: z.date().optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { progetti };

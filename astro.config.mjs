import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL, LOCALES, DEFAULT_LOCALE, SHOW_PRIVATE_LESSONS, BOOK_RELEASED, translationPair } from "./src/consts.ts";

// La sezione articoli è stata rimossa: i vecchi URL già indicizzati puntano alla
// pagina più vicina per argomento. GitHub Pages non fa 301 veri, Astro genera una
// pagina con meta refresh + canonical, che Google tratta come redirect.
const SVILUPPO = "/servizi/sviluppo-software/";
const FORMAZIONE = "/servizi/formazione/";
const PUBBLICAZIONI = "/pubblicazioni/";
const blogRedirects = {
  "da-technical-leader-a-docente": "/chi-sono/",
  "architettura-backend-monolite-microservizi": SVILUPPO,
  "automazione-industriale-plc-scada": SVILUPPO,
  "mlops-modelli-produzione": SVILUPPO,
  "programmazione-concorrente": SVILUPPO,
  "regressione-previsioni-pratiche": SVILUPPO,
  "scada-magazzini-automatici": SVILUPPO,
  "scalabilita-backend-patterns": SVILUPPO,
  "diagrammi-flusso-algoritmi": FORMAZIONE,
  "pensiero-computazionale": FORMAZIONE,
  "programmazione-ia-oggi": FORMAZIONE,
  "python-analisi-numerica-grafici": FORMAZIONE,
  "sicurezza-attacchi-hacker": FORMAZIONE,
  "vpn-privacy-networking": FORMAZIONE,
  "machine-learning-classificazione": PUBBLICAZIONI,
  "ricerca-sviluppo-azienda": PUBBLICAZIONI,
};

// lastmod in sitemap solo dove la data è vera: le schede progetto, dal loro frontmatter
// (updated, altrimenti published). Una data uguale per tutte le pagine Google la ignorerebbe.
function storyLastmod(pathname) {
  const slug = pathname.match(/^\/progetti\/([^/]+)\/$/)?.[1];
  if (!slug) return undefined;
  const story = readFileSync(new URL(`./src/content/progetti/${slug}.md`, import.meta.url), "utf8");
  return (story.match(/^updated: (\S+)/m) ?? story.match(/^published: (\S+)/m))?.[1];
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: "always",
  // Con "class" lo scope della pagina viaggia nella prop class dei componenti figli:
  // così gli stili di pagina (es. il margine di un <Icon class="...">) li raggiungono.
  scopedStyleStrategy: "class",
  redirects: {
    "/blog/": "/",
    ...Object.fromEntries(
      Object.entries(blogRedirects).map(([slug, to]) => [`/blog/${slug}/`, to]),
    ),
  },
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: LOCALES,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // /libro/ durante il teaser è in noindex: fuori anche dalla sitemap.
      filter: (page) =>
        (SHOW_PRIVATE_LESSONS || !page.includes("/lezioni-private/")) &&
        (BOOK_RELEASED || !page.includes("/libro/")),
      // Niente opzione i18n del plugin: accoppia solo percorsi identici a parte il prefisso
      // (/privacy/ ↔ /en/privacy/) e perderebbe /contatti/ ↔ /en/contact/. Gli hreflang
      // vengono dalla stessa mappa dei <link rel="alternate"> nelle pagine.
      serialize(item) {
        const translation = translationPair(new URL(item.url).pathname);
        if (translation) {
          const it = new URL(translation.it, SITE_URL).toString();
          item.links = [
            { lang: "it", url: it },
            { lang: "en", url: new URL(translation.en, SITE_URL).toString() },
            { lang: "x-default", url: it },
          ];
        }
        const lastmod = storyLastmod(new URL(item.url).pathname);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
});

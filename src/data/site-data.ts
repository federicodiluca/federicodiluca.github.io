import { projectUrl } from "../consts";

export const experiences = [
  {
    company: "ISISS \"P. Gobetti - A. De Gasperi\"",
    role: "Docente di Informatica",
    date: "Settembre 2025 – Presente",
    start: "2025-09",
  },
  {
    company: "Liceo Scientifico Statale G. Torelli",
    role: "Docente di Informatica & Formatore STEM",
    date: "Anno scolastico 2024–2025",
    start: "2024-09",
  },
  {
    company: "Websolute",
    role: "Technical Leader",
    date: "Maggio 2021 – Dicembre 2024",
    start: "2021-05",
  },
  {
    company: "NGTEC",
    role: "Automation Developer",
    date: "Gennaio 2020 – Aprile 2021",
    start: "2020-01",
  },
] as const;

export const experiencesFooter =
  "C#, Python, .NET Core, .NET Framework, Razor Pages, MVC, Web API, Blazor, JavaScript, TypeScript, React, Next.js, jQuery, Bootstrap, Entity Framework, Hangfire, Postman, Swagger, Docker, Git, TFS, SQL Server, SSMS, IIS, MongoDB, MySQL, WPF, XAML.";

/**
 * Percorso di studi, dal più recente. `start` (AAAA-MM) serve a ordinare le voci
 * insieme alle esperienze nella timeline unica della home; `steps` sono le tappe
 * interne a un corso, mostrate annidate sotto di esso.
 */
export const education = [
  {
    title: "Laurea Magistrale",
    institute: "Università di Bologna",
    mark: "110 L / 110",
    subTitle: "Ingegneria Elettronica e delle Telecomunicazioni",
    date: "Settembre 2017 – Dicembre 2019",
    start: "2017-09",
    steps: [
      {
        title: "Erasmus",
        institute: "Universitat Politècnica de Catalunya, Barcellona",
        note: "Primo semestre del secondo anno",
        date: "Settembre 2018 – Febbraio 2019",
      },
    ],
  },
  {
    title: "Laurea Triennale",
    institute: "Università di Bologna",
    subTitle: "Ingegneria Biomedica",
    date: "Settembre 2014 – Luglio 2017",
    start: "2014-09",
    steps: [],
  },
] as const;

/** Progetti personali: tutti su /progetti/, i primi tre di `homeProjects` in home.
 *  `homeHidden: true` = su /progetti/ ma non in home: le app che usano l'accesso Google
 *  aspettano che Google verifichi la schermata di consenso OAuth prima di finire in vetrina.
 *  `slug` = file del racconto in src/content/progetti/ e indirizzo /progetti/<slug>/. */
export const projects = [
  {
    name: "ProfClick",
    slug: "profclick",
    icon: "/projects/profclick.svg",
    tagline: "Il piano di lavoro del docente, lezione per lezione",
    description:
      "Si inseriscono l'orario e il programma delle classi: ProfClick ricava tutte le lezioni dell'anno, festività e vacanze escluse, propone dove mettere spiegazioni e verifiche per avere i voti che servono in ogni periodo e ogni settimana dice cosa fare in ciascuna classe. Se una lezione salta, il piano slitta da solo. Niente server e nessun dato degli studenti: tutto resta sul dispositivo o sul Google Drive del docente.",
    stack: ["React", "TypeScript", "PWA", "Google Drive API", "Vitest"],
    url: projectUrl("profclick"),
    repo: "https://github.com/federicodiluca/profclick",
    cta: "Prova l'app",
  },
  {
    name: "Passamano",
    slug: "passamano",
    icon: "/projects/passamano.svg",
    tagline: "Giochi di gruppo con un solo telefono",
    description:
      "Decine di giochi da fare in compagnia, per le serate o in autobus, quasi tutti con un solo telefono che passa di mano: Impostore, Lupi con la guida per il narratore, Chi sono?, gli enigmi di Cos'è successo?, La spia, i giochi a squadre e le carte da ridere. In alcuni, come Nomi, cose, città, ognuno usa il proprio telefono collegandosi con un codice. Funziona offline, si installa sulla schermata Home e non usa account né server.",
    stack: ["Astro", "Preact", "TypeScript", "PWA"],
    url: projectUrl("passamano"),
    repo: "https://github.com/federicodiluca/passamano",
    cta: "Gioca",
  },
  {
    name: "School Feed Monitor",
    slug: "school-feed-monitor",
    icon: "/projects/school-feed-monitor.svg",
    tagline: "Gli avvisi della scuola italiana, su Telegram",
    description:
      "Monitora i siti e i feed di USR, USP e MIM e recapita su Telegram avvisi per parole chiave e digest giornalieri. Nato da un'esigenza concreta di chi lavora nella scuola: non perdere bandi, graduatorie e circolari sparsi su più di cento portali diversi. Senza account: fonti e parole chiave si scelgono sul sito.",
    stack: ["Python", "SQLite", "Telegram Bot API", "RSS", "Web scraping"],
    url: projectUrl("schoolfeedmonitor"),
    repo: "https://github.com/federicodiluca/school-feed-monitor",
    cta: "Scopri com'è fatto",
  },
  {
    name: "teaching",
    slug: "teaching",
    icon: "/projects/teaching.svg",
    tagline: "Giochi e ripassi per imparare facendo",
    description:
      "Le attività interattive che uso nelle mie lezioni di informatica: conversioni tra basi, tavole di verità, reti, processi e thread, break even point. Ogni attività è una pagina web che si apre dal link, alla LIM o dal telefono, senza installare nulla, senza account e senza raccogliere dati degli studenti. HTML, CSS e JavaScript puri, con licenza aperta per chi insegna.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    url: projectUrl("teaching"),
    repo: "https://github.com/federicodiluca/teaching",
    cta: "Apri le attività",
  },
  {
    name: "Vocabe",
    slug: "vocabe",
    icon: "/projects/vocabe.svg",
    tagline: "Una parola italiana al giorno",
    description:
      "App per ampliare il lessico italiano: ogni giorno una parola con significato, esempi, etimologia e curiosità, e un ripasso guidato da un algoritmo di ripetizione spaziata. Funziona offline, non chiede account e non salva nulla su un server: i progressi restano sul dispositivo.",
    stack: ["React", "TypeScript", "Vite", "PWA", "Vitest"],
    url: projectUrl("vocabe"),
    repo: "https://github.com/federicodiluca/vocabe",
    cta: "Prova l'app",
  },
  {
    name: "La Scimmia Vince",
    slug: "la-scimmia-vince",
    icon: "/projects/la-scimmia-vince.svg",
    tagline: "Statistiche oneste sul SuperEnalotto",
    description:
      "Tutte le estrazioni del SuperEnalotto dal 1997 a oggi, analizzate con onestà: numeri caldi, freddi e ritardatari messi alla prova con test statistici veri. Il verdetto è sempre lo stesso, il caso non ha memoria, e una scimmia che gioca numeri a caso fa come chi segue le \"strategie\". L'archivio si aggiorna da solo dopo ogni concorso.",
    stack: ["Python", "pandas", "SciPy", "Astro", "GitHub Actions"],
    url: projectUrl("lascimmiavince"),
    repo: "https://github.com/federicodiluca/la-scimmia-vince",
    cta: "Guarda le statistiche",
  },
  {
    name: "Duetrack",
    slug: "duetrack",
    homeHidden: true,
    icon: "/projects/duetrack.svg",
    tagline: "Chi ti deve cosa, letto dal tuo Google Calendar",
    description:
    "Per chi lavora a ore e segna ogni appuntamento in calendario: Duetrack legge gli eventi, calcola quanto deve ogni cliente in base a durata e tariffa oraria, e tiene traccia dei pagamenti, una lezione alla volta o a blocchi, con resoconti per periodo. Niente server: gira nel browser, legge il calendario senza modificarlo e salva i dati sul Google Drive dell'utente.",
    stack: ["React", "TypeScript", "PWA", "Google Calendar API", "Google Drive API"],
    url: projectUrl("duetrack"),
    repo: "https://github.com/federicodiluca/duetrack",
    cta: "Prova l'app",
  },
  {
    name: "Listo",
    slug: "listo",
    icon: "/projects/listo.svg",
    tagline: "Liste in cui ogni cosa può stare in più categorie",
    description:
      "Nato dall'inventario del congelatore, dove il minestrone pronto non poteva stare sia sotto \"verdure\" sia sotto \"piatti pronti\". Ognuno crea le proprie liste, con categorie multiple e campi su misura: una data o una durata fanno da scadenza e Listo mette in evidenza ciò che sta per scadere. Modelli pronti per dispensa, spesa, medicinali e altro. Funziona offline e sincronizza, se si vuole, con un foglio sul proprio Google Drive.",
    stack: ["SvelteKit", "TypeScript", "Tailwind CSS", "IndexedDB", "Google Sheets API"],
    url: projectUrl("listo"),
    repo: "https://github.com/federicodiluca/listo",
    cta: "Prova l'app",
  },
  {
    name: "Luci di Natale",
    slug: "led-matrix-animation",
    icon: "/projects/led-matrix-animation.svg",
    tagline: "Animazioni per una rete LED 16×64 sulla facciata di casa",
    description:
      "Un catalogo di animazioni natalizie disegnate pixel per pixel per una rete di LED da 16×64 punti, appesa in verticale e comandata da un'app via Bluetooth: Babbo Natale, alberi, Capodanno, Befana e decorazioni d'inverno. Ogni animazione è generata da uno script Python e rispetta i limiti dell'app, come il numero massimo di fotogrammi. Il sito mostra le anteprime con i LED a puntini.",
    stack: ["Python", "Pillow", "GIF", "GitHub Pages"],
    url: projectUrl("led-matrix-animation"),
    repo: "https://github.com/federicodiluca/led-matrix-animation",
    cta: "Guarda le animazioni",
  },
  {
    name: "Open Day",
    slug: "open-day",
    icon: "/projects/open-day.svg",
    tagline: "Sfide di informatica per gli open day della scuola",
    description:
      "Mini-giochi per far provare l'informatica a chi visita la scuola: circuiti, porte logiche, numeri binari, un robot da programmare e un po' di CSS, con livelli e stelle da conquistare. Pagine statiche senza dipendenze, che funzionano anche offline sui PC del laboratorio e sullo smartphone.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: projectUrl("open-day"),
    repo: "https://github.com/federicodiluca/open-day",
    cta: "Prova le sfide",
  },
] as const;

export const homeProjects = projects.filter((p) => !("homeHidden" in p && p.homeHidden));

export const publications = [
  {
    title:
      "Human Being Detection from UWB NLOS Signals: Accuracy and Generality of Advanced Machine Learning Models",
    date: "Febbraio 2022",
    journal: "MDPI - Sensors",
    url: "https://www.mdpi.com/1507940",
    abstract:
      "Lo studio analizza il rilevamento di persone in condizioni non-line-of-sight (NLOS) tramite radar ultra-wideband, attraverso una campagna di misurazioni in ambienti reali con orientamenti del corpo, materiali degli ostacoli e distanze radar-ostacolo differenti, valutando l'accuratezza di diversi modelli di machine learning.",
  },
] as const;

export const hardSkills = [
  { url: "/icons/netcore.svg", alt: ".NET" },
  { url: "/icons/csharp.svg", alt: "C#" },
  { url: "/icons/python.svg", alt: "Python" },
  { url: "/icons/visualstudio.svg", alt: "Visual Studio" },
  { url: "/icons/git.svg", alt: "Git" },
  { url: "/icons/sqlserver.svg", alt: "SQL Server" },
  { url: "/icons/mysql.svg", alt: "MySQL" },
  { url: "/icons/mongodb.svg", alt: "MongoDB" },
  { url: "/icons/javascript.svg", alt: "JavaScript" },
  { url: "/icons/typescript.svg", alt: "TypeScript" },
  { url: "/icons/react.svg", alt: "React" },
  { url: "/icons/docker.svg", alt: "Docker" },
] as const;

export const aboutMessages = [
  "Sono docente di Informatica e in precedenza Technical Leader .NET, con esperienza nello sviluppo di soluzioni web per Brand, Marketing ed E-commerce. Nel corso della mia carriera ho guidato team di sviluppo, progettato architetture software e gestito progetti IT end-to-end.",
  "Oggi affianco la mia esperienza tecnica a una forte passione per la formazione, supportando aziende e organizzazioni come sviluppatore software, consulente IT e formatore tecnico.",
  "Disponibile per collaborazioni a progetto in sviluppo software, consulenza, project management e formazione.",
];

/** Il percorso in quattro tappe: riquadri in cima a /chi-sono/ e accanto al testo "Chi sono" in home. */
export const highlights = [
  { icon: "cap", title: "110 e lode", text: "Laurea magistrale in Ingegneria Elettronica e delle Telecomunicazioni a Bologna" },
  { icon: "paper", title: "Ricerca", text: "Rilevamento di persone con radar UWB, pubblicata su MDPI Sensors" },
  { icon: "team", title: "Technical Leader", text: "Team di sviluppo .NET in Websolute, dal 2021 al 2024" },
  { icon: "board", title: "Docente", text: "Informatica nella scuola superiore, dal 2024" },
] as const;

/** Lavoro e studi in un'unica timeline, dalla voce più recente (home e /chi-sono/). */
export const careerPath = [
  ...experiences.map((e) => ({
    kind: "work" as const,
    start: e.start,
    title: e.role,
    subtitle: e.company,
    date: e.date,
  })),
  ...education.map((e) => ({
    kind: "education" as const,
    start: e.start,
    title: `${e.title} in ${e.subTitle}`,
    subtitle: e.institute,
    meta: "mark" in e ? `Voto: ${e.mark}` : undefined,
    date: e.date,
    steps: e.steps.map((s) => ({ title: s.title, subtitle: s.institute, meta: s.note, date: s.date })),
  })),
].sort((a, b) => b.start.localeCompare(a.start));

/** Il libro: fascia in home, pagina /libro/, striscia in cima alle pagine. La fase (teaser o
 *  uscito) sta in BOOK_PHASE in src/consts.ts. I campi null si compilano al lancio e,
 *  finché restano vuoti, semplicemente non compaiono. */
export const book = {
  title: "Il bug era una falena",
  subtitle: "Enigmistica per informatici: 45 storie vere e 45 cruciverba crittografati",
  /** Link Amazon definitivo: share sempre /libro/, non questo. */
  amazonUrl: "https://www.amazon.it/dp/B0HLX87KLQ" as string | null,
  isbn: "979-8175513081" as string | null,
  /** Prezzo di copertina su amazon.it: in pagina come testo, nei dati strutturati come numero. */
  price: "12,90 €" as string | null,
  priceValue: 12.9,
  /** Data di uscita, AAAA-MM-GG. */
  datePublished: "2026-10-02" as string | null,
  pages: 112,
  format: "Copertina flessibile, 15 × 23 cm",
  /** La doppia pagina della scheda 4, presa dal PDF interno: storia a sinistra, schema a destra. */
  spread: { jpg: "/libro/il-bug-era-una-falena-doppia-pagina.jpg", webp: "/libro/il-bug-era-una-falena-doppia-pagina.webp", width: 1600, height: 1200 },
  cover: { jpg: "/libro/il-bug-era-una-falena-copertina.jpg", webp: "/libro/il-bug-era-una-falena-copertina.webp", width: 600, height: 900 },
  /** Testo della quarta di copertina, usato nella pagina /libro/. */
  blurb: [
    "Nel 1947 qualcuno aprì un calcolatore a Harvard, trovò una falena fra i contatti e la incollò sul registro di laboratorio. Nel 1965 un gruppo di ingegneri costruì di nascosto, dentro un'azienda che aveva appena venduto la divisione elettronica, quello che molti considerano il primo personal computer.",
    "Quarantacinque storie vere (pionieri, disastri, invenzioni nate per sbaglio) e per ognuna un cruciverba crittografato costruito con le parole di quella storia. Si legge una pagina, si risolve quella accanto. Ogni schema ha una sola soluzione possibile, verificata una per una.",
  ],
  /** I cinque gruppi del libro, con qualche nome per ciascuno. */
  groups: [
    { title: "Pionieri", items: ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Hedy Lamarr"] },
    { title: "Made in Italy", items: ["Olivetti Programma 101", "Federico Faggin", "Il primo .it"] },
    { title: "Linguaggi e sistemi", items: ["Python", "Java", "Unix", "Linux"] },
    { title: "Disastri e bug famosi", items: ["Ariane 5", "Millennium bug", "Mars Climate Orbiter"] },
    { title: "Cultura nerd", items: ["La @", "Lo smiley", "Tetris", "Il codice Konami"] },
  ],
};

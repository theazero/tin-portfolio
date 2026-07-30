export type Work = {
  id: string;
  title: string;
  technique: string;
  size: string;
  year: string;
  image: string;
  sold?: boolean;
  hero?: boolean;
  /** Visas bara via Projekt, inte i Verk-galleriet */
  projectOnly?: boolean;
};

export type Category = {
  id: string;
  label: string;
  works: Work[];
};

export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const IMG = asset("works/");

export const categories: Category[] = [
  {
    id: "verk",
    label: "VERK",
    works: [
      {
        id: "fiskar",
        title: "Fiskar",
        technique: "Punch needle, akrylgarn",
        size: "40 delar (10–100 cm breda)",
        year: "2026",
        projectOnly: true,
        image: IMG + "TinAling-Fiskar-4684.jpg",
      },
      {
        id: "strompilen",
        title: "Har gråtit och ätit korv på bryggan vid strömpilen",
        technique: "Punch needle, akrylgarn",
        size: "150 × 150 cm",
        year: "2024",
        image: IMG + "TinAling-Har-gratit-och-atit-korv-pa-bryggan-vid-strompilen-4688.jpg",
      },
      {
        id: "baywatch",
        title: "Har levt baywatchliv på utebad",
        technique: "Punch needle, akrylgarn",
        size: "150 × 150 cm",
        year: "2024",
        image: IMG + "TinAling-Har-levt-baywatchliv-pa-utebad-4690.jpg",
      },
      {
        id: "svanar",
        title: "Jag önskar svanar var lika snälla som de är vackra",
        technique: "Punch needle, akrylgarn",
        size: "125 × 90 cm",
        year: "2026",
        image: IMG + "TinAling-Jag-onskar-svanar-var-lika-snalla-som-de-ar-vackra-4691.jpg",
      },
      {
        id: "kollega",
        title: "Har gått hem med en kollega som sen visade sig ha partner",
        technique: "Punch needle, akrylgarn",
        size: "140 × 140 cm",
        year: "2023",
        image: IMG + "TinAling-Har-gatt-hem-med-en-kollega-som-sen-visade-sig-ha-partner-4689.jpg",
      },
      {
        id: "vegan",
        title: "Born to be a perfect vegan, forced to love mejeriprodukter",
        technique: "Punch needle, akrylgarn",
        size: "90 × 125 cm",
        year: "2024",
        image: IMG + "TinAling-Born-to-be-a-perfect-vegan-forced-to-love-mejeriprodukter-4445.jpg",
      },
      {
        id: "fiskmasar",
        title: "Fiskmåsar",
        technique: "Punch needle, akrylgarn",
        size: "80 × 80 cm",
        year: "2026",
        image: IMG + "TinAling-Fiskmasar-4685.jpg",
      },
      {
        id: "andungar",
        title: "Det tråkigaste med vintern är att det inte finns några andungar",
        technique: "Punch needle, akrylgarn",
        size: "80 × 80 cm",
        year: "2025",
        image: IMG + "TinAling-Det-trakigaste-med-vintern-ar-att-det-inte-finns-nagra-andungar-4487.jpg",
      },
      {
        id: "storstadsdjungel",
        title: "Storstadsdjungel",
        technique: "Punch needle, akrylgarn",
        size: "80 × 80 cm",
        year: "2025",
        image: IMG + "TinAling-Storstadsdjungel-4448.jpg",
      },
      {
        id: "akvariet",
        title: "Akvariet",
        technique: "Punch needle, akrylgarn",
        size: "140 × 140 cm",
        year: "2023",
        image: IMG + "TinAling-Akvariet-4447.jpg",
      },
      {
        id: "sjalv",
        title: "Själv men aldrig ensam",
        technique: "Punch needle, akrylgarn",
        size: "125 × 90 cm",
        year: "2025",
        projectOnly: true,
        image: IMG + "TinAling-Sjalv-men-aldrig-ensam-4449.jpg",
      },
      {
        id: "handhundar",
        title: "Handhundar",
        technique: "Punch needle, akrylgarn",
        size: "80 × 80 cm",
        year: "2025",
        image: IMG + "TinAling-Handhundar-4686.jpg",
      },
      {
        id: "ridtur",
        title: "Fin dag för en ridtur",
        technique: "Punch needle, akrylgarn",
        size: "25 × 25 cm",
        year: "—",
        image: IMG + "TinAling-Fin-dag-for-en-ridtur-4683.jpg",
      },
      {
        id: "vinden",
        title: "Känner vinden blåsa i pälsen",
        technique: "Punch needle, akrylgarn",
        size: "40 × 60 cm",
        year: "2022",
        image: IMG + "TinAling-Kanner-vinden-blasa-i-palsen-4692.jpg",
      },
      {
        id: "drink",
        title: "Drink och luftmadrass",
        technique: "Punch needle, akrylgarn",
        size: "30 × 36 cm",
        year: "2023",
        image: IMG + "TinAling-Drink-och-luftmadrass-4488.jpg",
      },
      {
        id: "gran-canaria",
        title: "Längtan till Gran Canaria",
        technique: "Punch needle, akrylgarn",
        size: "90 × 90 cm",
        year: "2021",
        sold: true,
        image: IMG + "TinAling-Langtan-till-Gran-Canaria-4444.jpg",
      },
      {
        id: "rotfyllning",
        title: "Jag vill inte göra en till rotfyllning",
        technique: "Punch needle, akrylgarn",
        size: "80 × 80 cm",
        year: "2025",
        sold: true,
        image: IMG + "TinAling-Jag-vill-inte-gora-en-till-rotfyllning-4491.jpg",
      },
      {
        id: "bolesholmarna",
        title: "Har varit bakis på Bölesholmarna och blivit bestulen på en öppen popcornpåse av en mås",
        technique: "Punch needle, akrylgarn",
        size: "150 × 150 cm",
        year: "2023",
        sold: true,
        image: IMG + "TinAling-Har-varit-bakis-pa-Bolesholmarna-och-blivit-bestulen-pa-en-oppen-popcornpase-av-en-mas-4446.jpg",
      },
    ],
  },
  {
    id: "skuggor",
    label: "SKUGGOR",
    works: [
      {
        id: "handskugga-1",
        title: "Handskugga fågel",
        technique: "Punch needle, akrylgarn",
        size: "40 × 40 cm",
        year: "2025",
        image: IMG + "TinAling-Handskugga-fagel-4489.jpg",
      },
      {
        id: "handskugga-2",
        title: "Handskugga fågel",
        technique: "Punch needle, akrylgarn",
        size: "24 × 27 cm",
        year: "2025",
        image: IMG + "TinAling-Handskugga-fagel-4687.jpg",
      },
      {
        id: "huvud",
        title: "Huvud",
        technique: "Punch needle, akrylgarn",
        size: "18 × 21 cm",
        year: "2024",
        image: IMG + "TinAling-Huvud-4490.jpg",
      },
      {
        id: "tva-skugga",
        title: "Två skugga",
        technique: "Punch needle, akrylgarn",
        size: "38 × 39 cm",
        year: "2025",
        sold: true,
        image: IMG + "TinAling-Tva-skugga-4497.jpg",
      },
    ],
  },
  {
    id: "portratt",
    label: "PORTRÄTT",
    works: [
      {
        id: "portratt-stjarnor",
        title: "Porträtt stjärnor",
        technique: "Punch needle, akrylgarn",
        size: "29 × 29 cm",
        year: "2024",
        image: IMG + "TinAling-Portratt-stjarnor-4694.jpg",
      },
      {
        id: "cowboy",
        title: "Cowboy porträtt",
        technique: "Punch needle, akrylgarn",
        size: "24 × 20 cm",
        year: "2023",
        image: IMG + "TinAling-Cowboy-portratt-4682.jpg",
      },
      {
        id: "portratt-liten-orange",
        title: "Porträtt liten orange",
        technique: "Punch needle, akrylgarn",
        size: "15 × 14 cm",
        year: "2023",
        image: IMG + "TinAling-Portratt-liten-orange-4693.jpg",
      },
      {
        id: "portratt-iv",
        title: "Porträtt IV",
        technique: "Punch needle, akrylgarn",
        size: "19 × 15 cm",
        year: "2023",
        image: IMG + "TinAling-Portratt-IV-4495.jpg",
      },
      {
        id: "portratt-i",
        title: "Porträtt I",
        technique: "Punch needle, akrylgarn",
        size: "21 × 17 cm",
        year: "2023",
        sold: true,
        image: IMG + "TinAling-Portratt-I-4492.jpg",
      },
      {
        id: "portratt-ii",
        title: "Porträtt II",
        technique: "Punch needle, akrylgarn",
        size: "29 × 18 cm",
        year: "2024",
        sold: true,
        image: IMG + "TinAling-Portratt-II-4493.jpg",
      },
      {
        id: "portratt-iii",
        title: "Porträtt III",
        technique: "Punch needle, akrylgarn",
        size: "15 × 13 cm",
        year: "2024",
        sold: true,
        image: IMG + "TinAling-Portratt-III-4494.jpg",
      },
      {
        id: "portratt-v",
        title: "Porträtt V",
        technique: "Punch needle, akrylgarn",
        size: "29 × 16 cm",
        year: "2024",
        sold: true,
        image: IMG + "TinAling-Portratt-V-4496.jpg",
      },
    ],
  },
  {
    id: "anglar",
    label: "ÄNGLAR",
    works: [
      {
        id: "angel-i",
        title: "Ängel I",
        technique: "Punch needle, akrylgarn",
        size: "28 × 24 cm",
        year: "2023",
        image: IMG + "TinAling-Angel-I-4695.jpg",
      },
      {
        id: "angel-ii",
        title: "Ängel II",
        technique: "Punch needle, akrylgarn",
        size: "25 × 15 cm",
        year: "2023",
        image: IMG + "TinAling-Angel-II-4696.jpg",
      },
      {
        id: "angel-iii",
        title: "Ängel III",
        technique: "Punch needle, akrylgarn",
        size: "24 × 19 cm",
        year: "2023",
        image: IMG + "TinAling-Angel-III-4697.jpg",
      },
    ],
  },
  {
    id: "objekt",
    label: "OBJEKT",
    works: [
      {
        id: "smahundar",
        title: "Småhundar",
        technique: "Modelllera och akrylfärg",
        size: "Olika storlekar",
        year: "—",
        image: IMG + "TinAling-Smahundar.jpg",
      },
    ],
  },
];

export const pressImage = IMG + "TinAling-press.jpg";

export const aboutImage = asset("about.png");

export const allWorks: Work[] = categories.flatMap((c) => c.works);

export const galleryWorks: Work[] = allWorks.filter((w) => !w.projectOnly);

export const portraitWorkIds = new Set(
  categories.find((c) => c.id === "portratt")?.works.map((w) => w.id) ?? []
);

// Largest / signature works used in the fullscreen hero slideshow.
const heroIds = [
  "strompilen",
  "baywatch",
  "akvariet",
  "kollega",
  "svanar",
  "storstadsdjungel",
  "handhundar",
  "andungar",
  "fiskmasar",
  "vegan",
  "bolesholmarna",
];

export const heroWorks: Work[] = heroIds
  .map((id) => allWorks.find((w) => w.id === id))
  .filter((w): w is Work => Boolean(w));

// ── Home page: a small, still set of images with left/right arrows ──
export const homeSlides: string[] = [
  asset("home-1.jpg"),
  asset("home-4.jpg"),
  asset("home-3.webp"),
];

export const aboutCloser = asset("about-closer.jpg");

// ── Work grouped by year (newest first). Works without a year fall into 2021. ──
export const worksByYear: { year: string; works: Work[] }[] = (() => {
  const groups = new Map<string, Work[]>();
  for (const w of galleryWorks) {
    const key = w.year && w.year !== "—" ? w.year : "2021";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(w);
  }
  return [...groups.entries()]
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([year, works]) => ({ year, works }));
})();

// ── Exhibitions / CV ────────────────────────────────────────────────
export type CvEntry = { year: string; text: string };
export type CvSection = { title: string; entries: CvEntry[] };

export const cvIntro: string[] = ["Född 1999 i Stockholm", "Bor och arbetar i Umeå"];

export const educationEntries: CvEntry[] = [
  { year: "2024 – 2026", text: "Masterprogram i fri konst – Umeå konsthögskola, Umeå" },
  { year: "Sommaren 2025", text: "Konstkonsult – Umeå konsthögskola, Umeå" },
  { year: "2021 – 2024", text: "Kandidatprogram i fri konst – Umeå konsthögskola, Umeå" },
  { year: "2020 – 2021", text: "Basår i fri konst – Gerlesborgs konstskola, Stockholm" },
  { year: "2019 – 2020", text: "Basår i scenkonst – Stockholms konstnärliga högskola, Stockholm" },
  { year: "2019", text: "Konsthistoria 1 – Stockholms universitet, Stockholm" },
];

// ── Projects (series / examensarbeten) ──────────────────────────────
export type ProjectKind = "Serie" | "Utställning" | "Examensarbete";

export type ProjectPiece = {
  title: string;
  year?: string;
  size?: string;
  technique?: string;
  image?: string;
  /** Koppling till verk i Verk-sektionen, om samma verk finns där */
  workId?: string;
};

export type Project = {
  id: string;
  kind: ProjectKind;
  title: string;
  years: string;
  venue?: string;
  description: string[];
  pieces: ProjectPiece[];
  link?: { label: string; url: string };
};

const PROJ = asset("projects/");

export const projectPiecesLabel: Record<ProjectKind, string> = {
  Serie: "Verk i serien",
  Utställning: "Ingående verk",
  Examensarbete: "Ingående verk",
};

export const projects: Project[] = [
  {
    id: "badvakts-dagbok",
    kind: "Examensarbete",
    title: "En badvakts dagbok",
    years: "2024–2026",
    venue: "Examensarbete, Umeå konsthögskola · Bildmuseet, Umeå (2026)",
    description: [
      "Examensprojekt vid masterprogrammet i fri konst. Fyra handtuftade textila bilder (200 × 200 cm) och en video med sju digitalt ritade animationer — vardagliga situationer ur en badvakts perspektiv, samlade från fem års arbete i Umeås kommunala simhallar.",
      "Visades som del av masterutställningen ”Of Love and Care” på Bildmuseet, maj–augusti 2026.",
    ],
    pieces: [
      {
        title: "Hålla andan och lösa Rubiks kub under ytan",
        year: "2026",
        size: "200 × 200 cm",
        technique: "Handtuftad (punch needle), akrylgarn på juteväv",
        image: PROJ + "badvakt-1-rubiks-kub-1.jpg",
      },
      {
        title: "Sjöjungfru på besök",
        year: "2026",
        size: "200 × 200 cm",
        technique: "Handtuftad (punch needle), akrylgarn på juteväv",
        image: PROJ + "badvakt-2-sjojungfru-1.jpg",
      },
      {
        title: "— Det står ju att man ska ha byxor när man badar?!",
        year: "2026",
        size: "200 × 200 cm",
        technique: "Handtuftad (punch needle), akrylgarn på juteväv",
        image: PROJ + "badvakt-3-byxor-1.jpg",
      },
      {
        title: "Varför bajsar man inte bara i toaletten?",
        year: "2026",
        size: "200 × 200 cm",
        technique: "Handtuftad (punch needle), akrylgarn på juteväv",
        image: PROJ + "badvakt-4-toalett-1.jpg",
      },
      {
        title: "Videoanimationer (7 st)",
        year: "2024–2026",
        technique: "Digitalt ritade animationer",
      },
    ],
    link: {
      label: "Of Love and Care · Bildmuseet",
      url: "https://www.bildmuseet.umu.se/utstallningar/2026/konsthogskolan-umea/",
    },
  },
  {
    id: "akvariefiskar",
    kind: "Utställning",
    title: "Även akvariefiskar vill se snö ibland",
    years: "2025–2026",
    venue: "Skyltfönster, Renmarksesplanaden 3, Umeå",
    description: [
      "Skyltfönsterutställning over jul och nyår — 40 handtuftade fiskar flyttade ut ur ateljén till en stor låda i världen utanför, för att även akvariefiskar ibland vill se snö.",
    ],
    pieces: [
      {
        title: "Fiskar",
        year: "2026",
        size: "40 delar (10–100 cm breda)",
        technique: "Punch needle, akrylgarn",
        workId: "fiskar",
      },
      {
        title: "Skyltfönsterinstallation",
        year: "2025–2026",
        image: PROJ + "akvariefiskar-1.jpg",
      },
    ],
  },
  {
    id: "sandviken",
    kind: "Serie",
    title: "52 timmar i Sandviken",
    years: "2025",
    venue: "Sandvikens konsthall (utställningen Sotstoft)",
    description: [
      "En serie på sju textila dokumentationer från en 52 timmar lång studieresa till Sandviken — vardagsögonblick och små händelser i handsydd punch needle.",
    ],
    pieces: [
      {
        title: "Det gick att köpa färdiga bakpotatisar i färdigrättsdisken",
        year: "2025",
        size: "53 × 43 cm",
        technique: "Handsydd (punch needle), akrylgarn på juteväv",
        image: PROJ + "sandviken-1.jpg",
      },
      {
        title: "Vacker död talgoxe",
        year: "2025",
        size: "40 × 40 cm",
        technique: "Handsydd (punch needle), akrylgarn på juteväv",
        image: PROJ + "sandviken-2.jpg",
      },
      {
        title: "Fina (och giftiga?) oljetunnor",
        year: "2025",
        size: "70 × 50 cm",
        technique: "Handsydd (punch needle), akrylgarn på juteväv",
        image: PROJ + "sandviken-3.jpg",
      },
      {
        title: "Kissade på det finaste utedasset jag någonsin varit på",
        year: "2025",
        size: "122 × 78 cm",
        technique: "Handsydd (punch needle), akrylgarn på juteväv",
        image: PROJ + "sandviken-4.jpg",
      },
      {
        title:
          "Träffade en kille på ett kareokeställe som fler än en gång tog av sig sina byxor för att visa sin tatuering",
        year: "2025",
        size: "77 × 39 cm",
        technique: "Handsydd (punch needle), akrylgarn på juteväv",
        image: PROJ + "sandviken-5.jpg",
      },
      {
        title:
          "Såg en man i rullstol som var jättenöjd över att ha köpt jättemycket toapapper",
        year: "2025",
        size: "77 × 77 cm",
        technique: "Handsydd (punch needle), akrylgarn på juteväv",
        image: PROJ + "sandviken-6.jpg",
      },
    ],
  },
  {
    id: "sjalv-men-aldrig-ensam",
    kind: "Utställning",
    title: "Själv men aldrig ensam",
    years: "2025",
    venue: "Skyltfönster, Umeå",
    description: [
      "Utställning i skyltfönster som utforskar ensamhet och närvaro i vardagen — ofta är man själv men aldrig ensam så länge man har sin egen skugga.",
    ],
    pieces: [
      {
        title: "Själv men aldrig ensam",
        year: "2025",
        size: "125 × 90 cm",
        technique: "Punch needle, akrylgarn",
        workId: "sjalv",
      },
    ],
  },
  {
    id: "who-let-the-dogs-in",
    kind: "Utställning",
    title: "Who Let the Dogs In?",
    years: "2024",
    venue: "Galleri Verso, Stockholm",
    description: [
      "Separatutställning där hundarna släpps in i Stockholm — textila verk och skulpturala objekt där hundar imiterar mänskliga situationer. Utställningen inkluderade verk från kandidatexamen och tidigare hundverk i olika material.",
    ],
    pieces: [],
  },
];

export const cvSections: CvSection[] = [
  {
    title: "Separatutställningar",
    entries: [
      { year: "2026", text: "”Även akvariefiskar vill se snö ibland” – Skyltfönster, Umeå" },
      { year: "2025", text: "”Själv men aldrig ensam” – Skyltfönster, Umeå" },
      { year: "2024", text: "”Who Let the Dogs In?” – Galleri Verso, Stockholm" },
      { year: "2024", text: "”En badvakts dagbok” – Skyltfönster, Umeå" },
    ],
  },
  {
    title: "Samlingsutställningar",
    entries: [
      { year: "2026", text: "”Of Love and Care” – Bildmuseet, Umeå" },
      { year: "2025", text: "”Sotstoft” – Sandvikens konsthall, Sandviken" },
      { year: "2025", text: "”Year one” – Galleri Verso, Stockholm" },
      { year: "2025", text: "”Unstable Grounds” – Galleri Alva (Umeå konsthögskola), Umeå" },
      { year: "2024", text: "”Dog Show” – Galleri Redan, Malmö" },
      { year: "2024", text: "”Bothniasalong” – Västerbottens museum, Umeå" },
      { year: "2024", text: "”Vulkaner och andra utbrott” – Examensutställning, Umeå konsthögskola, Umeå" },
      { year: "2024", text: "”I det lilla formatet” – Vita kuben, Umeå" },
      { year: "2023", text: "”Drivor och diken” – Galleri Verkligheten (Umeå konsthögskola), Umeå" },
      { year: "2022", text: "”DÅ” – Galleri Alva (Umeå konsthögskola), Umeå" },
      { year: "2020", text: "”Vårutställning” – Gerlesborgs konstskola, Stockholm" },
    ],
  },
  {
    title: "Övriga konstnärliga projekt",
    entries: [
      { year: "2025", text: "”Ensamheten tur och retur” – Scenografi och smink, Ögonblicksteatern, Umeå" },
      { year: "2023", text: "”The Death of Klinghoffer” – Sminkör, performance, Norrlandsoperan, Umeå" },
      { year: "2022", text: "”Hoffmans äventyr” – Peruk- och sminkassistent, Norrlandsoperan, Umeå" },
    ],
  },
  {
    title: "Stipendier",
    entries: [
      { year: "2026", text: "Stipendium från Umeå kommun" },
      { year: "2025", text: "Estrid Ericssons stiftelse" },
      { year: "2021", text: "Konstsällskapet Våga Se" },
    ],
  },
  {
    title: "Representerad i",
    entries: [
      {
        year: "",
        text: "Västernorrlands län, Jönköpings län, Västerbottens län, Västmanlands län, Sandvikens kommun",
      },
    ],
  },
];

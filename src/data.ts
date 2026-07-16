export type Work = {
  id: string;
  title: string;
  technique: string;
  size: string;
  year: string;
  image: string;
  sold?: boolean;
  hero?: boolean;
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
        technique: "Punch needle. Akrylgarn",
        size: "40 delar (10–100 cm breda)",
        year: "2026",
        image: IMG + "TinAling-Fiskar-4684.jpg",
      },
      {
        id: "strompilen",
        title: "Har gråtit och ätit korv på bryggan vid strömpilen",
        technique: "Punch needle. Akrylgarn",
        size: "150 × 150 cm",
        year: "2024",
        image: IMG + "TinAling-Har-gratit-och-atit-korv-pa-bryggan-vid-strompilen-4688.jpg",
      },
      {
        id: "baywatch",
        title: "Har levt baywatchliv på utebad",
        technique: "Punch needle. Akrylgarn",
        size: "150 × 150 cm",
        year: "2024",
        image: IMG + "TinAling-Har-levt-baywatchliv-pa-utebad-4690.jpg",
      },
      {
        id: "svanar",
        title: "Jag önskar svanar var lika snälla som de är vackra",
        technique: "Punch needle. Akrylgarn",
        size: "125 × 90 cm",
        year: "2026",
        image: IMG + "TinAling-Jag-onskar-svanar-var-lika-snalla-som-de-ar-vackra-4691.jpg",
      },
      {
        id: "kollega",
        title: "Har gått hem med en kollega som sen visade sig ha partner",
        technique: "Punch needle. Akrylgarn",
        size: "140 × 140 cm",
        year: "2023",
        image: IMG + "TinAling-Har-gatt-hem-med-en-kollega-som-sen-visade-sig-ha-partner-4689.jpg",
      },
      {
        id: "vegan",
        title: "Born to be a perfect vegan, forced to love mejeriprodukter",
        technique: "Punch needle. Akrylgarn",
        size: "90 × 125 cm",
        year: "2024",
        image: IMG + "TinAling-Born-to-be-a-perfect-vegan-forced-to-love-mejeriprodukter-4445.jpg",
      },
      {
        id: "fiskmasar",
        title: "Fiskmåsar",
        technique: "Punch needle. Akrylgarn",
        size: "80 × 80 cm",
        year: "2026",
        image: IMG + "TinAling-Fiskmasar-4685.jpg",
      },
      {
        id: "andungar",
        title: "Det tråkigaste med vintern är att det inte finns några andungar",
        technique: "Punch needle. Akrylgarn",
        size: "80 × 80 cm",
        year: "2025",
        image: IMG + "TinAling-Det-trakigaste-med-vintern-ar-att-det-inte-finns-nagra-andungar-4487.jpg",
      },
      {
        id: "storstadsdjungel",
        title: "Storstadsdjungel",
        technique: "Punch needle. Akrylgarn",
        size: "80 × 80 cm",
        year: "2025",
        image: IMG + "TinAling-Storstadsdjungel-4448.jpg",
      },
      {
        id: "akvariet",
        title: "Akvariet",
        technique: "Punch needle. Akrylgarn",
        size: "140 × 140 cm",
        year: "2023",
        image: IMG + "TinAling-Akvariet-4447.jpg",
      },
      {
        id: "sjalv",
        title: "Själv men aldrig ensam",
        technique: "Punch needle. Akrylgarn",
        size: "125 × 90 cm",
        year: "2025",
        image: IMG + "TinAling-Sjalv-men-aldrig-ensam-4449.jpg",
      },
      {
        id: "handhundar",
        title: "Handhundar",
        technique: "Punch needle. Akrylgarn",
        size: "80 × 80 cm",
        year: "2025",
        image: IMG + "TinAling-Handhundar-4686.jpg",
      },
      {
        id: "ridtur",
        title: "Fin dag för en ridtur",
        technique: "Punch needle. Akrylgarn",
        size: "25 × 25 cm",
        year: "—",
        image: IMG + "TinAling-Fin-dag-for-en-ridtur-4683.jpg",
      },
      {
        id: "vinden",
        title: "Känner vinden blåsa i pälsen",
        technique: "Punch needle. Akrylgarn",
        size: "40 × 60 cm",
        year: "2022",
        image: IMG + "TinAling-Kanner-vinden-blasa-i-palsen-4692.jpg",
      },
      {
        id: "drink",
        title: "Drink och luftmadrass",
        technique: "Punch needle. Akrylgarn",
        size: "30 × 36 cm",
        year: "2023",
        image: IMG + "TinAling-Drink-och-luftmadrass-4488.jpg",
      },
      {
        id: "gran-canaria",
        title: "Längtan till Gran Canaria",
        technique: "Punch needle. Akrylgarn",
        size: "90 × 90 cm",
        year: "2021",
        sold: true,
        image: IMG + "TinAling-Langtan-till-Gran-Canaria-4444.jpg",
      },
      {
        id: "rotfyllning",
        title: "Jag vill inte göra en till rotfyllning",
        technique: "Punch needle. Akrylgarn",
        size: "80 × 80 cm",
        year: "2025",
        sold: true,
        image: IMG + "TinAling-Jag-vill-inte-gora-en-till-rotfyllning-4491.jpg",
      },
      {
        id: "bolesholmarna",
        title: "Har varit bakis på Bölesholmarna och blivit bestulen på en öppen popcornpåse av en mås",
        technique: "Punch needle. Akrylgarn",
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
        technique: "Punch needle. Akrylgarn",
        size: "40 × 40 cm",
        year: "2025",
        image: IMG + "TinAling-Handskugga-fagel-4489.jpg",
      },
      {
        id: "handskugga-2",
        title: "Handskugga fågel",
        technique: "Punch needle. Akrylgarn",
        size: "24 × 27 cm",
        year: "2025",
        image: IMG + "TinAling-Handskugga-fagel-4687.jpg",
      },
      {
        id: "huvud",
        title: "Huvud",
        technique: "Punch needle. Akrylgarn",
        size: "18 × 21 cm",
        year: "2024",
        image: IMG + "TinAling-Huvud-4490.jpg",
      },
      {
        id: "tva-skugga",
        title: "Två skugga",
        technique: "Punch needle. Akrylgarn",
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
        technique: "Punch needle. Akrylgarn",
        size: "29 × 29 cm",
        year: "2024",
        image: IMG + "TinAling-Portratt-stjarnor-4694.jpg",
      },
      {
        id: "cowboy",
        title: "Cowboy porträtt",
        technique: "Punch needle. Akrylgarn",
        size: "24 × 20 cm",
        year: "2023",
        image: IMG + "TinAling-Cowboy-portratt-4682.jpg",
      },
      {
        id: "portratt-liten-orange",
        title: "Porträtt liten orange",
        technique: "Punch needle. Akrylgarn",
        size: "15 × 14 cm",
        year: "2023",
        image: IMG + "TinAling-Portratt-liten-orange-4693.jpg",
      },
      {
        id: "portratt-iv",
        title: "Porträtt IV",
        technique: "Punch needle. Akrylgarn",
        size: "19 × 15 cm",
        year: "2023",
        image: IMG + "TinAling-Portratt-IV-4495.jpg",
      },
      {
        id: "portratt-i",
        title: "Porträtt I",
        technique: "Punch needle. Akrylgarn",
        size: "21 × 17 cm",
        year: "2023",
        sold: true,
        image: IMG + "TinAling-Portratt-I-4492.jpg",
      },
      {
        id: "portratt-ii",
        title: "Porträtt II",
        technique: "Punch needle. Akrylgarn",
        size: "29 × 18 cm",
        year: "2024",
        sold: true,
        image: IMG + "TinAling-Portratt-II-4493.jpg",
      },
      {
        id: "portratt-iii",
        title: "Porträtt III",
        technique: "Punch needle. Akrylgarn",
        size: "15 × 13 cm",
        year: "2024",
        sold: true,
        image: IMG + "TinAling-Portratt-III-4494.jpg",
      },
      {
        id: "portratt-v",
        title: "Porträtt V",
        technique: "Punch needle. Akrylgarn",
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
        technique: "Punch needle. Akrylgarn",
        size: "28 × 24 cm",
        year: "2023",
        image: IMG + "TinAling-Angel-I-4695.jpg",
      },
      {
        id: "angel-ii",
        title: "Ängel II",
        technique: "Punch needle. Akrylgarn",
        size: "25 × 15 cm",
        year: "2023",
        image: IMG + "TinAling-Angel-II-4696.jpg",
      },
      {
        id: "angel-iii",
        title: "Ängel III",
        technique: "Punch needle. Akrylgarn",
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
  "sjalv",
  "andungar",
  "fiskmasar",
  "vegan",
  "bolesholmarna",
  "fiskar",
];

export const heroWorks: Work[] = heroIds
  .map((id) => allWorks.find((w) => w.id === id))
  .filter((w): w is Work => Boolean(w));

// ── Home page: a small, still set of images with left/right arrows ──
export const homeSlides: string[] = [
  asset("home-1.jpg"),
  asset("home-2.webp"),
  asset("home-3.webp"),
];

export const aboutCloser = asset("about-closer.jpg");

// ── Work grouped by year (newest first). Works without a year fall into 2021. ──
export const worksByYear: { year: string; works: Work[] }[] = (() => {
  const groups = new Map<string, Work[]>();
  for (const w of allWorks) {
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

export const cvIntro: string[] = ["Born 1999 in Stockholm", "Lives and works in Umeå"];

export const educationEntries: CvEntry[] = [
  { year: "2024 – 2026", text: "Master’s Program in Fine Art – Umeå Academy of Fine Art, Umeå" },
  { year: "Summer 2025", text: "Art consultant – Umeå Academy of Fine Art, Umeå" },
  { year: "2021 – 2024", text: "Bachelor’s Program in Fine Art – Umeå Academy of Fine Art, Umeå" },
  { year: "2020 – 2021", text: "Foundation Year in Fine Art – Gerlesborg School of Fine Art, Stockholm" },
  { year: "2019 – 2020", text: "Foundation Year in Performing Art – Stockholm University of the Arts, Stockholm" },
  { year: "2019", text: "Art History 1 – Stockholm University, Stockholm" },
];

export const cvSections: CvSection[] = [
  {
    title: "Solo exhibitions",
    entries: [
      { year: "2026", text: "”Även akvariefiskar vill se snö ibland” – Shop window, Umeå" },
      { year: "2025", text: "”Själv men aldrig ensam” – The Shop window, Umeå" },
      { year: "2024", text: "”Who Let the Dogs In?” – Galleri Verso, Stockholm" },
      { year: "2024", text: "”En badvakts dagbok” – The Shop window, Umeå" },
    ],
  },
  {
    title: "Group exhibitions",
    entries: [
      { year: "2026", text: "”Of Love and Care” – Bildmuseet, Umeå" },
      { year: "2025", text: "”Sotstoft” – Sandvikens Konsthall, Sandviken" },
      { year: "2025", text: "”Year one” – Galleri Verso, Stockholm" },
      { year: "2025", text: "”Unstable Grounds” – Galleri Alva (Umeå Academy of Fine Arts), Umeå" },
      { year: "2024", text: "”Dog Show” – Galleri Redan, Malmö" },
      { year: "2024", text: "”Bothniasalong” – Västerbottens Museum, Umeå" },
      { year: "2024", text: "”Vulkaner och andra utbrott” – Graduation Exhibition, Umeå Academy of Fine Arts, Umeå" },
      { year: "2024", text: "”I det lilla formatet” – Vita Kuben, Umeå" },
      { year: "2023", text: "”Drivor och diken” – Galleri Verkligheten (Umeå Academy of Fine Arts), Umeå" },
      { year: "2022", text: "”DÅ” – Galleri Alva (Umeå Academy of Fine Arts), Umeå" },
      { year: "2020", text: "”Vårutställning” – Gerlesborg School of Fine Art, Stockholm" },
    ],
  },
  {
    title: "Other Artistic Projects",
    entries: [
      { year: "2025", text: "”Ensamheten tur och retur” – Scenography and Makeup, Ögonblicksteatern, Umeå" },
      { year: "2023", text: "”The Death of Klinghoffer” – Performance Makeup Artist, Norrlandsoperan, Umeå" },
      { year: "2022", text: "”Hoffmans äventyr” – Wig and Makeup Assistant, Norrlandsoperan, Umeå" },
    ],
  },
  {
    title: "Grants",
    entries: [
      { year: "2026", text: "Umeå municipality grant" },
      { year: "2025", text: "Estrid Ericssons stiftelse" },
      { year: "2021", text: "Konstsällskapet Våga Se" },
    ],
  },
  {
    title: "Represented",
    entries: [
      {
        year: "",
        text: "Västernorrland county, Jönköping county, Västerbotten county, Västmanland county, Sandviken municipality",
      },
    ],
  },
];

export type Lang = 'cs' | 'en'
export type T = Record<Lang, string>

export const profile = {
  name: 'Tomáš Musil',
  role: { cs: 'Full-Stack & Backend Developer', en: 'Full-Stack & Backend Developer' } as T,
  tagline: {
    cs: 'Zajímám se o desktopové aplikace, embedded systémy a ML/AI.',
    en: 'Interested in desktop apps, embedded systems & ML/AI.',
  } as T,
  intro: {
    cs: 'Student IT střední školy s praxí full-stack vývojáře. Pracuji hlavně s C#/.NET, Reactem a TypeScriptem a aktuálně stavím AI agenty, kteří automatizují právní workflow. Nejvíc mě ale táhne zdravotnictví: na hackathonech stavím nástroje, které lékařům šetří čas.',
    en: 'IT high school student with hands-on experience as a full-stack developer, working mainly with C#/.NET, React and TypeScript. Currently building AI agents that automate legal workflows. What draws me most is healthcare: at hackathons I build tools that save doctors time.',
  } as T,
  about: {
    cs: 'Technologie ke mně patřily odjakživa. Většinu volného času dnes trávím stavěním projektů s Arduinem a Raspberry Pi. Mimo techniku trénuji zápas a brazilské jiu-jitsu (BJJ).',
    en: 'Technology has always been a part of who I am. These days I spend most of my free time building projects with Arduino and Raspberry Pi. Outside of tech, I train wrestling and Brazilian Jiu-Jitsu (BJJ).',
  } as T,
  location: { cs: 'Brno, Česko', en: 'Brno, Czech Republic' } as T,
  // Kept in two parts and only joined in the browser (lib/email.ts), so the full address never appears
  // in the HTML or as one string in the bundle for address harvesters to pick up.
  email: { user: 'tomas.musilmt', domain: 'gmail.com' },
  github: 'https://github.com/TomasMusi',
  linkedin: 'https://www.linkedin.com/in/tom%C3%A1%C5%A1-musil-82755537b/',
  cv: '/Tomas_Musil_CV.pdf',
}

export type Job = {
  role: T
  company: string
  kind: T
  period: T
  place?: T
  points: T[]
  tech: string[]
  current?: boolean
}

export const jobs: Job[] = [
  {
    role: { cs: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    company: 'HAVEL & PARTNERS',
    kind: { cs: 'Částečný úvazek · hybridně', en: 'Part-time · hybrid' },
    period: { cs: '10/2025 – současnost', en: 'Oct 2025 – Present' },
    current: true,
    points: [
      {
        cs: 'Stavím AI agenty, kteří automatizují právní workflow.',
        en: 'Building AI agents that automate legal workflows.',
      },
      {
        cs: 'Vyvíjím frontend i backend interního softwaru, který používají právníci napříč celou firmou.',
        en: "Developing frontend and backend of the firm's internal legal software, used by lawyers across the entire firm.",
      },
    ],
    tech: ['C#', 'Python', 'React', 'MySQL', 'Azure'],
  },
  {
    role: { cs: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    company: 'eSports.cz',
    kind: { cs: 'Na volné noze', en: 'Contract' },
    period: { cs: '9/2025 – 2/2026', en: 'Sep 2025 – Feb 2026' },
    points: [
      { cs: 'Vyvinul jsem backend pro Chance Liga Fantasy.', en: 'Developed the backend for Chance Liga Fantasy.' },
      {
        cs: 'Menší webové aplikace pro různé sportovní týmy.',
        en: 'Built smaller web applications for various sports teams.',
      },
    ],
    tech: ['C#', 'TypeScript', 'React', 'Git'],
  },
  {
    role: { cs: 'Backend Developer', en: 'Backend Developer' },
    company: 'StanekTech',
    kind: { cs: 'Živnostník · na dálku', en: 'Contract · remote' },
    period: { cs: '1/2025 – 10/2025', en: 'Jan 2025 – Oct 2025' },
    points: [
      {
        cs: 'Webové a mobilní aplikace a e-shopy pro klienty.',
        en: 'Developed web and mobile applications and e-commerce stores for clients.',
      },
      {
        cs: 'Například React Native aplikace a web pro energetickou firmu Electree.',
        en: 'Example: React Native mobile app and website for the energy company Electree.',
      },
    ],
    tech: ['C#', 'TypeScript', 'React', 'React Native'],
  },
]

export type Project = {
  id: string
  name: string
  kicker: T
  period: T
  summary: T
  body: T[]
  steps?: { title: T; text: T }[]
  highlights: T[]
  tech: string[]
  accent: 'orange' | 'mint' | 'red'
  image?: { src: string; alt: T }
  // Logo shown first in the card (left on desktop, on top on phones) instead of an illustration.
  // `src` has a half-size "-sm" version; width/height are those of the full-size file.
  logo?: { src: string; alt: T; width: number; height: number }
  // Marked with a pin next to the kicker.
  pinned?: boolean
  // External pages about the project: who it was built for, the project's own site…
  links?: { href: string; label: T; lang?: Lang }[]
}

export const projects: Project[] = [
  {
    id: 'mira',
    pinned: true,
    links: [
      { href: 'https://www.mou.cz/', label: { cs: 'Masarykův onkologický ústav', en: 'Masaryk Memorial Cancer Institute' }, lang: 'cs' },
    ],
    name: 'MIRA',
    kicker: { cs: 'Hack jak Brno 2026 · zdravotnictví', en: 'Hack jak Brno 2026 · healthcare' },
    period: { cs: '27.–29. 11. 2026', en: '27–29 Nov 2026' },
    summary: {
      cs: 'MIRA zkontroluje každou sérii MR vyšetření prostaty před odesláním do PACS a případné chyby ohlásí radiologickému asistentovi, dokud pacient leží v přístroji.',
      en: 'MIRA checks every prostate MRI series before it is sent to PACS and reports any problems to the radiographer while the patient is still in the scanner.',
    },
    body: [
      {
        cs: 'Problém: špatné parametry nebo poškozený obraz se dnes často zjistí až při popisu radiologem. Pacient je už doma a vyšetření se musí opakovat — další termín, další čas na přístroji a pozdější diagnóza.',
        en: 'The problem: wrong parameters or a corrupted image are often discovered only when the radiologist reads the scan. The patient is already home and the exam has to be repeated — another appointment, more scanner time and a later diagnosis.',
      },
      {
        cs: 'Řešení: síťový DICOM uzel mezi MR přístrojem a PACS. Chybu najde pár sekund po dokončení sekvence, takže ji jde hned zopakovat. Nepoužívá neuronovou síť ani LLM a data neopouštějí nemocnici — u každé chyby ukazuje naměřenou hodnotu a limit.',
        en: 'The solution: a DICOM network node between the MRI scanner and PACS. It finds the problem seconds after a sequence finishes, so it can be repeated right away. It uses no neural network or LLM and the data never leaves the hospital — every finding shows the measured value and its limit.',
      },
      {
        cs: 'Vše vzniklo od nuly během víkendového hackathonu. Na 25 skutečných vyšetřeních MOÚ je verdikt vyšetření správně ve 100 % a verdikt série v 91 %, pohyb zachytí v 84 % při 9 % falešných poplachů.',
        en: 'Everything was built from scratch over the hackathon weekend. On 25 real exams from Masaryk Memorial Cancer Institute, the exam verdict is correct in 100% of cases and the series verdict in 91%; motion is caught in 84% with 9% false alarms.',
      },
    ],
    steps: [
      {
        title: { cs: 'Příjem', en: 'Receive' },
        text: {
          cs: 'MR přístroj posílá snímky přes DICOM (C-STORE). MIRA je drží jen v paměti, na disk je neukládá.',
          en: 'The scanner sends images over DICOM (C-STORE). MIRA keeps them in memory only and never writes them to disk.',
        },
      },
      {
        title: { cs: 'Kontrola parametrů', en: 'Parameter check' },
        text: {
          cs: 'DICOM tagy porovná s protokolem MOÚ (PI-RADS / PI-QUAL): tloušťka řezu, rozlišení, FOV, TE/TR, b-hodnoty a další.',
          en: 'DICOM tags are checked against the institute’s protocol (PI-RADS / PI-QUAL): slice thickness, resolution, FOV, TE/TR, b-values and more.',
        },
      },
      {
        title: { cs: 'Analýza obrazu', en: 'Image analysis' },
        text: {
          cs: 'V oblasti prostaty hledá 7 typů artefaktů: pohyb, šum, spike, zipper, kov, aliasing a nenávaznost slabů.',
          en: 'It looks for 7 artefact types in the prostate region: motion, noise, spike, zipper, metal, aliasing and slab discontinuity.',
        },
      },
      {
        title: { cs: 'Verdikt', en: 'Verdict' },
        text: {
          cs: 'Asistent u konzole hned vidí barevný stav, snímek s vyznačenou chybou a radu, co s tím.',
          en: 'At the console, the radiographer immediately sees a colour status, the image with the problem marked and advice on what to do.',
        },
      },
      {
        title: { cs: 'Odeslání do PACS', en: 'Send to PACS' },
        text: {
          cs: 'Bezchybné série jdou do PACS automaticky, vadné se zadrží a dají se ručně schválit. Nakonec vznikne PI-QUAL v2 a PDF report.',
          en: 'Clean series go to PACS automatically; faulty ones are held and can be approved manually. A PI-QUAL v2 score and a PDF report complete the exam.',
        },
      },
    ],
    highlights: [
      {
        cs: 'Živý test s nemocničním serverem: vyšetření prošlo kontrolou a zapsalo se do PACS i IRIS',
        en: 'Live test with a hospital server: the exam passed the checks and was written to both PACS and IRIS',
      },
      {
        cs: 'Výsledky bez jména a ID pacienta jako standardní FHIR R4 Observation v InterSystems IRIS for Health',
        en: 'Results stored without patient name or ID as standard FHIR R4 Observations in InterSystems IRIS for Health',
      },
      {
        cs: '153 testovacích vyšetření se simulovanými chybami vyhodnoceno se 100% úspěšností',
        en: '153 test exams with simulated faults evaluated with 100% accuracy',
      },
    ],
    tech: ['Python', 'FastAPI', 'pydicom', 'NumPy', 'SciPy', 'React', 'Electron', 'SQLite', 'FHIR R4'],
    accent: 'red',
    image: {
      src: 'mira',
      alt: {
        cs: 'MIRA — kamarád laboranta u magnetické rezonance: hlídá protokol a kvalitu snímku, ukáže chybu, spočítá PI-QUAL a pošle do PACS',
        en: "MIRA — the MRI radiographer's companion: checks the protocol and image quality, shows the problem, calculates PI-QUAL and sends to PACS",
      },
    },
  },
  {
    id: 'pillsken',
    pinned: true,
    links: [
      { href: 'https://www.mou.cz/', label: { cs: 'Masarykův onkologický ústav', en: 'Masaryk Memorial Cancer Institute' }, lang: 'cs' },
    ],
    name: 'Pill sken',
    kicker: { cs: 'Rakathon 2026 · AI ve zdravotnictví', en: 'Rakathon 2026 · AI in healthcare' },
    period: { cs: '2026', en: '2026' },
    summary: {
      cs: 'Pill sken převede fotku krabičky léku či poznámky pomocí AI na přehledný seznam medikací, který pacient bezpečně předá lékaři.',
      en: 'Pill sken uses AI to turn a photo of a medicine box or a handwritten note into a clear list of medications that the patient can safely hand over to their doctor.',
    },
    body: [
      {
        cs: 'Problém: Pacienti, zvlášť onkologičtí, často užívají mnoho léků od různých lékařů. V ordinaci si nepamatují přesné názvy, síly ani dávkování a lékař nemá úplný přehled. Ruční přepisování je pomalé a chybové a snadno se přehlédnou interakce i duplicity účinných látek.',
        en: "The problem: patients, especially oncology patients, often take many medicines prescribed by different doctors. At the appointment they don't remember exact names, strengths or dosages, so the doctor lacks the full picture. Manual transcription is slow and error-prone, and interactions or duplicate active substances are easy to miss.",
      },
      {
        cs: 'Řešení: mobilní webová aplikace, která z fotky udělá strukturovaný záznam o léku. Lékař dostane přehlednou tabulku s řazením a volitelnými moduly — interakce, souvislost s onkologickou léčbou a duplicita účinných látek — a každou automaticky vyplněnou hodnotu může upravit, takže AI a vytížený lékař spolupracují.',
        en: 'The solution: a mobile web app that turns a photo into a structured medication record. The doctor gets a clear, sortable table with optional modules — interactions, relation to oncology treatment and duplicate active substances — and can edit every auto-filled value, so AI and a busy doctor work together.',
      },
      {
        cs: 'Aplikaci jsme postavili od nuly, s využitím veřejně dostupných seznamů léků a knihovny obrázků krabiček.',
        en: 'We built the app from scratch, using only publicly available drug lists and a library of medicine-box images.',
      },
    ],
    steps: [
      {
        title: { cs: 'Sken', en: 'Scan' },
        text: {
          cs: 'Pacient vyfotí krabičku nebo ručně psanou poznámku. AI vytáhne název, sílu, dávkování a účinnou látku.',
          en: 'The patient snaps the box or a handwritten note. AI extracts the name, strength, dosage and active substance.',
        },
      },
      {
        title: { cs: 'Kontrola', en: 'Review' },
        text: {
          cs: 'Pacient údaje zkontroluje, případně opraví, a uloží do osobní knihovny léků.',
          en: 'The patient reviews and corrects the data, then saves it to a personal medicine library.',
        },
      },
      {
        title: { cs: 'Ruční přidání', en: 'Manual entry' },
        text: {
          cs: 'Bez krabičky lze lék zapsat ručně — aplikace zápis porovná s databází léků a upozorní na chyby.',
          en: 'No box at hand? Type it in — the app checks the entry against a drug database and flags mistakes.',
        },
      },
      {
        title: { cs: 'Knihovna', en: 'Library' },
        text: {
          cs: 'Léky lze procházet, hledat, řadit a filtrovat podle názvu, dávkování a dalších údajů.',
          en: 'Browse, search, sort and filter medicines by name, dosage and more.',
        },
      },
      {
        title: { cs: 'Export lékaři', en: 'Share with doctor' },
        text: {
          cs: 'Pacient vybere léky a vygeneruje QR kód s PINem platným jednu minutu. Lékař ho naskenuje nebo zadá PIN.',
          en: 'The patient picks medicines and generates a QR code with a PIN valid for one minute. The doctor scans it or enters the PIN.',
        },
      },
    ],
    highlights: [
      {
        cs: 'Anonymní účet — jen přezdívka, bez jména a data narození',
        en: 'Anonymous account — nickname only, no name or date of birth',
      },
      {
        cs: 'Data se předávají jen osobně, na vyžádání a krátce platným kódem',
        en: 'Data is shared only in person, on request, with a short-lived code',
      },
      {
        cs: 'Po skončení relace se data smažou ze serverů a zůstávají jen v zařízení pacienta',
        en: "After the session the data is deleted from the servers and stays only on the patient's device",
      },
    ],
    tech: [],
    accent: 'red',
    image: {
      src: 'pillsken',
      alt: {
        cs: 'Pill sken — ukázka mobilní aplikace a pohledu lékaře',
        en: "Pill sken — the mobile app and the doctor's view",
      },
    },
  },
  {
    id: 'yspace',
    logo: { src: 'yspace-logo', alt: { cs: 'Logo YSpace', en: 'YSpace logo' }, width: 960, height: 356 },
    links: [
      { href: 'https://www.yspace.cz/', label: { cs: 'Web YSpace', en: 'YSpace website' }, lang: 'en' },
      { href: 'https://www.vut.cz/en/yspace', label: { cs: 'YSpace na webu VUT', en: 'YSpace at BUT' }, lang: 'en' },
    ],
    name: 'YSpace · CIMER',
    kicker: { cs: 'Studentský satelit · FEKT VUT', en: 'Student satellite · FEKT VUT' },
    period: { cs: '2025 – 2026 · 5 měsíců', en: '2025 – 2026 · 5 months' },
    summary: {
      cs: 'Výzkum a vývoj satelitních technologií na Fakultě elektrotechniky a komunikačních technologií VUT v Brně.',
      en: 'Research and development of satellite technology at the Faculty of Electrical Engineering and Communication, Brno University of Technology.',
    },
    body: [
      {
        cs: 'Programoval jsem komunikační protokoly pro firmware satelitu.',
        en: "I programmed communication protocols for the satellite's firmware.",
      },
      {
        cs: 'Podílel jsem se na návrhových výzvách projektu a spolupracoval s týmem na řešeních pro družicový výzkum.',
        en: "I took part in the project's design challenges and worked with the team on solutions for satellite research.",
      },
    ],
    highlights: [
      {
        cs: 'CIMER vybrán do programu ESA Fly Your Satellite! Design Booster',
        en: 'CIMER selected for ESA Fly Your Satellite! Design Booster',
      },
      {
        cs: 'Mentoring, workshopy a testovací zázemí ESA',
        en: 'ESA mentoring, workshops and test facilities',
      },
    ],
    tech: ['C', 'C++', 'Firmware'],
    accent: 'mint',
  },
  {
    id: 'linearium',
    name: 'Lineárium',
    kicker: { cs: 'Starší projekt · bývalý vedoucí týmu', en: 'Past project · former team lead' },
    period: { cs: '2025 · již se nepodílím', en: '2025 · no longer involved' },
    summary: {
      cs: 'Pokračování prototypu z Hackathonu 2025 — matematické funkce jako hra pro školy. Jde o starší projekt, na kterém se již nepodílím.',
      en: 'The continuation of our Hackathon 2025 prototype — mathematical functions turned into a game for schools. This is a past project I am no longer involved in.',
    },
    body: [
      {
        cs: 'Cílem je zpřístupnit a zatraktivnit výuku matematiky pomocí herních mechanik, vizualizace a interaktivních úloh.',
        en: 'The goal is to make learning maths more accessible and engaging through game mechanics, visualisation and interactive tasks.',
      },
      {
        cs: 'Vedl jsem programátorský tým — koordinoval frontend i backend, rozděloval úkoly, řešil technickou architekturu a hlídal, aby vývoj byl plynulý, kvalitní a udržitelný.',
        en: 'I led the engineering team — coordinating frontend and backend, splitting work, owning the technical architecture and keeping development smooth, high-quality and sustainable.',
      },
      {
        cs: 'Projekt na hackathonu nadchl kreativního ředitele Bohemia Interactive, se kterým jsem pak úzce spolupracoval — pomáhal nám s vizuálním a uživatelským směrem hry.',
        en: 'At the hackathon the project caught the attention of the creative director of Bohemia Interactive, whom I then worked closely with on shaping the visual and user-experience direction of the game.',
      },
    ],
    highlights: [
      { cs: 'Tým se rozrostl o další vývojáře a designéry', en: 'Team grew with more developers and designers' },
      { cs: 'Směřoval ke školnímu a edukačnímu využití', en: 'Aimed at real use in schools' },
      {
        cs: 'Úzká spolupráce s kreativním ředitelem Bohemia Interactive',
        en: 'Close collaboration with the creative director of Bohemia Interactive',
      },
    ],
    tech: ['React', 'TypeScript', 'C#', '.NET'],
    accent: 'orange',
  },
]

export type Award = { name: string; result?: T; year?: string; note?: T }

export const awards: Award[] = [
  {
    name: 'Hack jak Brno',
    year: '2026',
    note: { cs: 'Výzva MR.buddy', en: 'MR.buddy challenge' },
  },
  {
    name: 'AT&T Hackathon Junior',
    year: '2026',
  },
  {
    name: 'Rakathon',
    year: '2026',
    note: { cs: 'Výzva PillGaze', en: 'PillGaze challenge' },
  },
  { name: 'ExxonMobil', year: '2026' },
  { name: 'Samsung Solve for Tomorrow', year: '2026' },
  { name: 'AT&T Hackathon Junior', year: '2025' },
]

// External links shown under a competition: the event's own site and the school's write-up about our team.
// 'post' is my own LinkedIn post about the event.
export type FeatureLink = { href: string; kind: 'event' | 'article' | 'post' }

export const hackJakBrno = {
  title: { cs: 'Hack jak Brno 2026', en: 'Hack jak Brno 2026' } as T,
  body: [
    {
      cs: 'Zdravotnický hackathon ve Fakultní nemocnici u sv. Anny, 27.–29. listopadu. Jako tým 404 Founders jsme řešili výzvu MR.buddy a za víkend postavili funkční systém MIRA, který hlídá kvalitu MR vyšetření prostaty.',
      en: "A healthcare hackathon at St. Anne's University Hospital in Brno, 27–29 November. As team 404 Founders we took on the MR.buddy challenge and built MIRA, a working system that checks the quality of prostate MRI exams, in one weekend.",
    },
  ] as T[],
  team: 'Davyd Steslavskyi · Tobiáš Trkan',
  links: [
    { href: 'https://www.hackjakbrno.cz/', kind: 'event' },
    { href: 'https://brno.educanet.cz/hack-jak-brno-2026/', kind: 'article' },
    { href: 'https://www.linkedin.com/posts/tom%C3%A1%C5%A1-musil-82755537b_hackjakbrno-hackathon-healthtech-ugcPost-7533463118354739200-V1-v/', kind: 'post' },
  ] as FeatureLink[],
}

export const rakathon = {
  title: { cs: 'Rakathon 2026 — až do finále', en: 'Rakathon 2026 — all the way to the final' },
  body: [
    {
      cs: 'S týmem jsme se probojovali až do finále v Praze. Úkolem bylo vyvinout aplikaci pro výzvu PillGaze — ve velmi krátkém čase zpracovat zadání, navrhnout řešení, rozdělit role a proměnit to ve funkční prototyp.',
      en: 'Our team made it all the way to the final in Prague. The task was to build an app for the PillGaze challenge — in very little time we had to digest the brief, design a solution, split roles and turn it into a working prototype.',
    },
    {
      cs: 'Pohybovali jsme se mezi lékaři a IT odborníky a mohli jsme řešení probrat s lidmi, kteří problematiku znají z praxe. Finále navíc navštívil premiér i ministr zdravotnictví.',
      en: 'We worked alongside doctors and IT experts and could discuss our solution with people who know the problem first-hand. The final was also attended by the Prime Minister and the Minister of Health.',
    },
  ] as T[],
  team: 'Davyd Steslavskyi · Jiří Pölzer · Tobiáš Trkan',
  links: [
    { href: 'https://www.rakathon.cz/', kind: 'event' },
    { href: 'https://brno.educanet.cz/rakathon-2026/', kind: 'article' },
    { href: 'https://www.linkedin.com/posts/tom%C3%A1%C5%A1-musil-82755537b_b%C4%9Bhem-hackathonu-rakathon-2026-jsme-se-spole%C4%8Dn%C4%9B-activity-7517907059548561408-z15F', kind: 'post' },
  ] as FeatureLink[],
}

export const attHack2026 = {
  title: { cs: 'AT&T Hackathon Junior 2026', en: 'AT&T Hackathon Junior 2026' } as T,
  category: { cs: 'Kategorie Best Representation & Idea', en: 'Best Representation & Idea category' } as T,
  body: {
    cs: 'Rok po prvním AT&T Hackathonu Junior jsme se vrátili — a tentokrát odjeli s výhrou v kategorii Best Representation & Idea. Porotu zaujal nápad i to, jak jsme ho dokázali odprezentovat.',
    en: 'A year after our first AT&T Hackathon Junior we came back — and this time we left as winners of the Best Representation & Idea category. The jury liked both the idea and the way we presented it.',
  } as T,
  team: 'Tomáš Adam · Davyd Steslavskyi · Jiří Pölzer · Michael Krahula',
  links: [
    { href: 'https://brno.educanet.cz/tym-penguins-z-educanetu-brno-bodoval-na-att-hackathon-junior/', kind: 'article' },
    { href: 'https://www.linkedin.com/posts/tom%C3%A1%C5%A1-musil-82755537b_b%C4%9Bhem-24-hodin-jsme-jako-t%C3%BDm-postavili-funk%C4%8Dn%C3%AD-activity-7528577342114492416-oQ_u', kind: 'post' },
  ] as FeatureLink[],
}

export const juniorHack = {
  title: { cs: 'AT&T Hackathon Junior 2025', en: 'AT&T Hackathon Junior 2025' },
  body: {
    cs: 'Skvělá zkušenost plná inspirace, intenzivního učení a týmové spolupráce. Výzva, ale i příležitost posunout naše dovednosti na další úroveň.',
    en: 'A great experience full of inspiration, intense learning and teamwork. A challenge, but also a chance to push our skills to the next level.',
  } as T,
  team: 'Tomáš Adam · Davyd Steslavskyi · Jiří Pölzer · Michael Krahula',
}

export const skills: { group: T; items: string[] }[] = [
  { group: { cs: 'Jazyky', en: 'Languages' }, items: ['C#', 'C', 'C++', 'TypeScript', 'Python'] },
  {
    group: { cs: 'Frameworky', en: 'Frameworks' },
    items: ['.NET', 'Entity Framework', 'React', 'React Native'],
  },
  { group: { cs: 'Databáze', en: 'Databases' }, items: ['MySQL', 'PostgreSQL'] },
  {
    group: { cs: 'Nástroje', en: 'Tools' },
    items: ['Git', 'Docker', 'Linux', 'CI/CD', 'SSMS', 'Azure'],
  },
  {
    group: { cs: 'Hardware', en: 'Hardware' },
    items: ['Arduino', 'Raspberry Pi'],
  },
]

export const education = {
  field: { cs: 'Informační technologie', en: 'Information Technology' } as T,
  school: { cs: 'EDUCAnet Brno — střední odborná škola', en: 'EDUCAnet Brno — Secondary Vocational School' } as T,
  period: { cs: '9/2023 – současnost', en: 'Sep 2023 – Present' } as T,
}


// `sm`: the real [width, height] of the "-sm" file, when it isn't the shape's default (720×480, tall 480×720, wide 1280×600).
export type Photo = { src: string; alt: T; tall?: boolean; wide?: boolean; sm?: [number, number] }

// Order matters: 3 tall (2 rows) + 5 wide (2 cols) + 14 regular photos = 30 cells, so the dense grid
// packs into exactly 10 full rows on desktop (3 columns) and 15 rows on mobile (2 columns).
export const gallery: Photo[] = [
  { src: 'hjb-hall', alt: { cs: 'Hack jak Brno 2026 — zahájení hackathonu', en: 'Hack jak Brno 2026 — kicking off the hackathon' }, wide: true },
  { src: 'hjb-opening', alt: { cs: 'Hack jak Brno 2026 — úvodní videopozdrav', en: 'Hack jak Brno 2026 — opening video message' } },
  { src: 'hjb-talk', alt: { cs: 'Hack jak Brno 2026 — přednáška v sále', en: 'Hack jak Brno 2026 — a talk in the hall' } },
  { src: 'hjb-mentor', alt: { cs: 'Hack jak Brno 2026 — konzultace během hackathonu', en: 'Hack jak Brno 2026 — a consultation during the hackathon' }, wide: true },
  { src: 'att-team', alt: { cs: 'AT&T Hackathon Junior 2025 — sledujeme prezentace', en: 'AT&T Hackathon Junior 2025 — watching the pitches' }, sm: [587, 382] },
  { src: 'pitch-2', alt: { cs: 'Prezentace řešení před porotou', en: 'Pitching our solution to the jury' } },
  { src: 'teamwork', alt: { cs: 'Práce v týmu během hackathonu', en: 'Teamwork during the hackathon' }, tall: true },
  { src: 'coding', alt: { cs: 'Programování v hledišti', en: 'Coding in the lecture hall' } },
  { src: 'group-1', alt: { cs: 'Všichni účastníci Rakathonu Brno', en: 'All Rakathon Brno participants' } },
  { src: 'finalists', alt: { cs: 'Týmy na pódiu', en: 'Teams on stage' }, tall: true, sm: [465, 720] },
  { src: 'exxon-2nd', alt: { cs: 'ExxonMobil 2026', en: 'ExxonMobil 2026' } },
  { src: 'audience', alt: { cs: 'Publikum při vyhlášení', en: 'The audience during the announcement' } },
  { src: 'pitch-1', alt: { cs: 'Pitch s mikrofonem', en: 'Pitching with the mic' } },
  { src: 'sprint-group', alt: { cs: 'Všichni účastníci Samsung Innovation Sprintu 2026', en: 'All Samsung Innovation Sprint 2026 participants' }, wide: true },
  { src: 'organizer', alt: { cs: 'Úvodní slovo organizátora', en: 'Opening words from the organiser' } },
  { src: 'crowd', alt: { cs: 'Účastníci a mentoři', en: 'Participants and mentors' }, sm: [602, 720] },
  { src: 'lecture-1', alt: { cs: 'Zahájení v aule VUT', en: 'Opening in the VUT auditorium' } },
  { src: 'hall-1', alt: { cs: 'Hosté finále', en: 'Guests at the final' } },
  { src: 'att-hall', alt: { cs: 'AT&T Hackathon Junior 2025 — programujeme do noci', en: 'AT&T Hackathon Junior 2025 — coding into the night' }, tall: true, sm: [540, 720] },
  { src: 'sprint-team', alt: { cs: 'Samsung Innovation Sprint 2026 — ladíme řešení v týmu', en: 'Samsung Innovation Sprint 2026 — fine-tuning our solution as a team' }, wide: true },
  { src: 'att-2026-pitch', alt: { cs: 'AT&T Hackathon Junior 2026 — prezentujeme naše řešení', en: 'AT&T Hackathon Junior 2026 — presenting our solution' } },
  { src: 'att-2026-awards', alt: { cs: 'AT&T Hackathon Junior 2026 — přebíráme cenu Best Representation & Idea', en: 'AT&T Hackathon Junior 2026 — collecting the Best Representation & Idea award' }, wide: true },
]

export const ui = {
  nav: {
    work: { cs: 'Praxe', en: 'Work' },
    projects: { cs: 'Projekty', en: 'Projects' },
    hackathons: { cs: 'Soutěže', en: 'Competitions' },
    gallery: { cs: 'Galerie', en: 'Gallery' },
    contact: { cs: 'Kontakt', en: 'Contact' },
  },
  hello: { cs: 'Ahoj, jsem', en: "Hi, I'm" },
  downloadCv: { cs: 'Stáhnout CV', en: 'Download CV' },
  contactMe: { cs: 'Napiš mi', en: 'Get in touch' },
  sections: {
    work: { cs: 'Pracovní zkušenosti', en: 'Work experience' },
    projects: { cs: 'Projekty', en: 'Projects' },
    hackathons: { cs: 'Hackathony a soutěže', en: 'Hackathons & competitions' },
    gallery: { cs: 'Ze zákulisí', en: 'Behind the scenes' },
    skills: { cs: 'Dovednosti', en: 'Skills' },
    about: { cs: 'Mimo kód', en: 'Off the keyboard' },
    contact: { cs: 'Pojďme něco postavit', en: "Let's build something" },
  },
  stats: {
    years: { cs: 'firmy, pro které jsem vyvíjel', en: 'companies I have shipped code for' },
    hacks: { cs: 'soutěže a hackathony', en: 'competitions & hackathons' },
    projects: { cs: 'projekty, na kterých jsem pracoval', en: 'projects I have worked on' },
    tech: { cs: 'technologií, se kterými pracuji', en: 'technologies I work with' },
  },
  team: { cs: 'Tým', en: 'Team' },
  education: { cs: 'Vzdělání', en: 'Education' },
  // `{name}` is replaced with the project's name.
  projectPage: { cs: 'Stránka projektu {name}', en: '{name} project page' },
  allProjects: { cs: 'Všechny projekty', en: 'All projects' },
  otherProjects: { cs: 'Další projekty', en: 'More projects' },
  allCompetitions: { cs: 'Všechny soutěže', en: 'All competitions' },
  moreAbout: { cs: 'Víc o projektu Pill sken', en: 'More about Pill sken' },
  moreAboutMira: { cs: 'Víc o projektu MIRA', en: 'More about MIRA' },
  photoStackHjb: { cs: 'Fotky z Hack jak Brno 2026: zahájení, přednáška a konzultace', en: 'Photos from Hack jak Brno 2026: the opening, a talk and a consultation' },
  howItWorks: { cs: 'Jak to funguje', en: 'How it works' },
  videoCaption: { cs: 'AT&T Hackathon Junior 2025 — odpočet do konce', en: 'AT&T Hackathon Junior 2025 — the final countdown' },
  videoCaption2026: { cs: 'AT&T Hackathon Junior 2026 — odpočet do konce', en: 'AT&T Hackathon Junior 2026 — the final countdown' },
  videoLabel2026: { cs: 'Video z AT&T Hackathonu Junior 2026 — odpočet do konce, bez řeči', en: 'Video from AT&T Hackathon Junior 2026 — the final countdown, no speech' },
  playVideo: { cs: 'Přehrát video', en: 'Play video' },
  close: { cs: 'Zavřít', en: 'Close' },
  prev: { cs: 'Předchozí', en: 'Previous' },
  next: { cs: 'Další', en: 'Next' },
  contactText: {
    cs: 'Hledáš vývojáře na backend, full-stack nebo něco s hardwarem? Ozvi se.',
    en: 'Looking for a backend, full-stack or hardware-minded developer? Say hi.',
  },
  copy: { cs: 'Kopírovat e-mail', en: 'Copy email' },
  copied: { cs: 'Zkopírováno', en: 'Copied' },
  emailAt: { cs: 'zavináč', en: 'at' },
  copyFailed: { cs: 'Kopírování se nepovedlo — napiš mi přímo na e-mail výše.', en: "Couldn't copy — just use the email address above." },
  skip: { cs: 'Přeskočit na obsah', en: 'Skip to content' },
  scroll: { cs: 'Posunout dolů', en: 'Scroll down' },
  primaryNav: { cs: 'Hlavní navigace', en: 'Primary' },
  menu: { cs: 'Menu', en: 'Menu' },
  language: { cs: 'Jazyk', en: 'Language' },
  pauseMotion: { cs: 'Pozastavit animace', en: 'Pause animations' },
  newTab: { cs: 'otevře se v nové kartě', en: 'opens in a new tab' },
  at: { cs: 've firmě', en: 'at' },
  galleryAside: { cs: 'Hack jak Brno 2026 · Samsung Innovation Sprint 2026 · AT&T Hackathon 2026 · Rakathon 2026 · AT&T Hackathon 2025 · ExxonMobil 2026', en: 'Hack jak Brno 2026 · Samsung Innovation Sprint 2026 · AT&T Hackathon 2026 · Rakathon 2026 · AT&T Hackathon 2025 · ExxonMobil 2026' },
  featureLink: {
    event: { cs: 'Web akce', en: 'Event website' },
    article: { cs: 'Článek na webu školy', en: 'School article (in Czech)' },
    post: { cs: 'Můj příspěvek na LinkedInu', en: 'My LinkedIn post (in Czech)' },
  },
  pinned: { cs: 'Připnutý projekt', en: 'Pinned project' },
  projectMore: { cs: 'Zobrazit více', en: 'Show more' },
  projectLess: { cs: 'Zobrazit méně', en: 'Show less' },
  projectsShowAll: { cs: 'Zobrazit další projekty', en: 'Show more projects' },
  projectsShowLess: { cs: 'Zobrazit méně', en: 'Show less' },
  galleryShowAll: { cs: 'Zobrazit všechny fotky', en: 'Show all photos' },
  galleryShowLess: { cs: 'Zobrazit méně', en: 'Show less' },
  galleryDialog: { cs: 'Fotka z galerie', en: 'Gallery photo' },
  photoStack: { cs: 'Fotky z Rakathonu 2026: pitch, práce v týmu a finalisté na pódiu', en: 'Photos from Rakathon 2026: pitching, teamwork and the finalists on stage' },
  videoLabel: { cs: 'Video z AT&T Hackathonu Junior 2025 — odpočet do konce, bez řeči', en: 'Video from AT&T Hackathon Junior 2025 — the final countdown, no speech' },
  portraitAlt: { cs: 'Tomáš Musil — portrét', en: 'Tomáš Musil — portrait' },
  consent: {
    text: {
      cs: 'Smím měřit návštěvnost přes Google Analytics? Ukládá cookies a data posílá Googlu. Bez souhlasu se nic nenačte.',
      en: 'May I measure visits with Google Analytics? It stores cookies and sends data to Google. Nothing loads without your consent.',
    },
    accept: { cs: 'Povolit', en: 'Allow' },
    reject: { cs: 'Odmítnout', en: 'Reject' },
    settings: { cs: 'Nastavení cookies', en: 'Cookie settings' },
    more: { cs: 'Více o ochraně soukromí', en: 'More about privacy' },
    // Shown inside the banner (GDPR art. 13). The contact line gets the e-mail address appended.
    privacy: [
      {
        cs: 'Správce: Tomáš Musil, Brno. Zpracovatel: Google Ireland Limited (Google Analytics 4).',
        en: 'Controller: Tomáš Musil, Brno. Processor: Google Ireland Limited (Google Analytics 4).',
      },
      {
        cs: 'Účel: statistika návštěvnosti webu. Právní základ: tvůj souhlas (čl. 6 odst. 1 písm. a GDPR), který můžeš kdykoli odvolat v „Nastavení cookies“ v patičce.',
        en: 'Purpose: website visit statistics. Legal basis: your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time via “Cookie settings” in the footer.',
      },
      {
        cs: 'Data: navštívené stránky, typ zařízení a prohlížeče, přibližná poloha, odkud jsi přišel a identifikátor v cookies (_ga, až 2 roky). IP adresu Google Analytics 4 neukládá. Data mohou být předána do USA v rámci EU-US Data Privacy Framework. Statistiky se uchovávají 2 měsíce.',
        en: 'Data: pages visited, device and browser type, approximate location, referrer and a cookie identifier (_ga, up to 2 years). Google Analytics 4 does not store IP addresses. Data may be transferred to the US under the EU-US Data Privacy Framework. Statistics are kept for 2 months.',
      },
      {
        cs: 'Máš právo na přístup, výmaz, omezení zpracování a stížnost u ÚOOÚ (uoou.gov.cz). Kontakt:',
        en: 'You have the right to access, erasure, restriction and to lodge a complaint with the Czech DPA (uoou.gov.cz). Contact:',
      },
    ] as T[],
  },
}

export const langNames: T = { cs: 'Čeština', en: 'English' }

export const meta = {
  title: {
    cs: 'Tomáš Musil — Full-Stack & Backend vývojář (Brno)',
    en: 'Tomáš Musil — Full-Stack & Backend Developer (Brno)',
  } as T,
  description: {
    cs: 'Tomáš Musil, full-stack a backend vývojář z Brna. C#/.NET, React, TypeScript, embedded systémy, AI agenti pro právní praxi a technologie pro zdravotnictví.',
    en: 'Tomáš Musil, full-stack and backend developer from Brno. C#/.NET, React, TypeScript, embedded systems, AI agents for legal work and healthcare technology.',
  } as T,
  ogImageAlt: { cs: 'Tomáš Musil, full-stack vývojář', en: 'Tomáš Musil, full-stack developer' } as T,
}

// Estonian translations for the landing page (/et).
//
// Mirrors the shapes exported by content.ts — useContent() in
// src/composables/useContent.ts picks this module when the route is
// /et. Everything the landing page renders is translated; three
// things deliberately stay English and are reused from content.ts:
//   - reference/source citations (titles of English-language sources),
//   - the SDK code sample,
//   - blog posts and archived news items (the posts themselves are
//     English; the section header is translated).
//
// Translation register: informal "sina", the Estonian startup
// convention. GDPR / BaaS / DSAR stay as acronyms — that is how
// Estonian developers and DPOs write them.
import {
  problem as problemEn,
  news as newsEn,
  market as marketEn,
  dsar as dsarEn,
  developer as developerEn,
  blog as blogEn,
  type NewsItem,
} from './content'

export const hero = {
  headline: 'Kas ehitad Euroopas?',
  headlineAnswer: 'Kasuta Euroopa BaaS-i!',
  subheadline:
    'Autentimine, andmebaas, failihoidla, reaalaeg ja funktsioonid, lisaks ühe klõpsuga DSAR-eksport, artikli 30 töötlemisregister ja võltsimiskindel auditilogi. Kõik töötab EL-is Euroopa jurisdiktsiooni all — ja sul endal pole midagi hallata.',
  tagline:
    'Päris Postgres, GDPR sisse ehitatud ja Euroopa omanik ülevalt alla. Registreeru minutiga, krediitkaarti pole vaja.',
  primaryCta: 'Alusta tasuta',
  secondaryCta: 'Tutvu platvormiga',
}

export const problem = {
  headline: 'Euroopa ehitab taristule, mida ta ise ei kontrolli',
  description:
    'Iga Euroopa rakendus, mis kasutab Firebase\'i, Supabase\'i, Vercelit või AWS Amplifyt, töötab USA omanduses oleval juhtimistasandil. Andmed võivad asuda Frankfurdis, aga ettevõte, kes platvormi haldab, võtmeid hoiab ja kohtukutsetele vastab, on USA korporatsioon. 2025. aastal lakkasid tagajärjed olemast teoreetilised.',
  stats: [
    { value: '~70%', label: 'Euroopa pilveturust kuulub USA hüperskaleritele', color: '#F9A825', footnote: 1 },
    { value: '~15%', label: 'on kõigi Euroopa pilvepakkujate osakaal kokku', color: '#F9A825', footnote: 1 },
    { value: '1 seadus', label: 'USA CLOUD Act ulatub iga USA omanduses pakkujani, kõikjal', color: '#F9A825', footnote: 2 },
  ],
  receipts: [
    {
      title: 'Üks USA sanktsioon, üleilmne pimendus',
      body: 'Veebruar 2025: USA kehtestas sanktsioonid Rahvusvahelise Kriminaalkohtu prokurörile Karim Khanile. Tema ametlik Microsofti postkast kustus peagi; RKK kolis seejärel Šveitsi Proton Maili ja loobus 2025. aasta oktoobriks Microsoft 365-st täielikult. Ükskõik, kas juhtme tõmbas välja Microsoft või RKK — suveräänsuse järeldus on sama.',
      footnote: 3,
    },
    {
      title: 'Microsoft vande all: garantiid pole',
      body: 'Prantsuse Senati kuulamisel (juuni 2025) tunnistas Microsoft France vande all, et ei saa garanteerida EL-i klientide andmete jäämist USA valitsuse haardeulatusest välja. CLOUD Acti eksterritoriaalne mõju kehtib endiselt; Euroopa Kohtus on menetluses teine Schremsi kaebus 2023. aasta andmekaitseraamistiku (DPF) vastu.',
      footnote: 4,
    },
  ],
  painPoints: [
    {
      icon: '⚖️',
      title: 'CLOUD Act järgib lippu, mitte andmeid',
      text: 'Frankfurdi või Dublini regioon ei kaota USA jurisdiktsiooni. Iga Firebase\'i, Supabase\'i, Verceli, Amplify või Neoni projekt jääb 18 U.S.C. §2703 kohtukutsete, FISA §702 kogumise ja presidendi korralduste alla — mida samad USA võimud saavad igal hetkel üle vaadata ja tühistada.',
      footnote: 2,
    },
    {
      icon: '📄',
      title: 'GDPR-vastavus, mida sa kontrollida ei saa',
      text: 'Schrems II tühistas Privacy Shieldi 2020. aastal. 2023. aasta andmekaitseraamistik on USA presidendi korraldus — selle järelevalvenõukogu (PCLOB) kaotas 2025. aasta jaanuaris kvoorumi. Sinu andmekaitseametnik vajab allkirjastatud andmetöötluslepingut, ajakohast volitatud töötlejate registrit ja kaitstavat töötlemisregistrit. Enamik BaaS-platvorme annab sulle PDF-i malli ja kasutajatoe piletijärjekorra.',
      footnote: 5,
    },
    {
      icon: '📥',
      title: 'Iga DSAR-taotlus on neljakohaline maks',
      text: 'GDPR-i artikkel 15 annab igale lõppkasutajale õiguse saada 30 päeva jooksul koopia oma isikuandmetest. Ekspordi ise ehitamine — SQL-päringud üle autentimise, failihoidla ja logide, lisaks PDF-i genereerimine ja õiguslik ülevaatus — võtab 8–12 tundi taotluse kohta konsultandi tunnihinnaga. Firebase, Supabase ja AWS Amplify annavad sulle dokumentatsiooni linnukese ja „tee ise" õpetuse.',
      footnote: 6,
    },
    {
      icon: '⚡',
      title: 'Tõsiseltvõetav EL-i alternatiiv puudub',
      text: 'Paljas hallatud Postgres Scalewaylt, OVHcloudilt või Aivenilt lahendab arvutusvõimsuse — mitte autentimist, failihoidlat, reaalaega, funktsioone, DSAR-eksporti ega andmetöötluslepingu paberitööd. Arenduskogemuse vahe „üks platvorm, üks SDK" ja „pane kuus teenust ise kokku" vahel ongi põhjus, miks EL-i tiimid valivad ka pärast Schrems II-te ikka USA pinu.',
      footnote: 7,
    },
  ],
  tradeoff: [
    'Vali maailmatasemel arenduskogemus — ja päri USA jurisdiktsioon',
    'Vali EL-i suveräänsus — ja ehita oma taustsüsteem kuuest tükist ise kokku',
  ],
  conclusion: 'Euroopa väärib mõlemat — esimesest päevast, tasuta paketis, ühe SDK-ga.',
  // Citations are titles of English-language sources — kept as-is.
  references: problemEn.references,
}

export const news = {
  headline: 'Uudised',
  description: 'Uued võimalused ja integratsioonid niipea, kui need valmivad.',
  items: [
    {
      ...newsEn.items[0]!,
      tag: 'Tooteuuendus',
      title: 'Mis on Eurobase\'is uut: kümme asja, mille oktoobrist saati valmis saime',
      paragraphs: [
        'Viimased viis nädalat olid tihedad. Sinu rakendus saab nüüd kutsuda andmebaasifunktsioone otse SDK-st, kontrollida kasutajate tokeneid omaenda serveris ja lasta kasutajatel sisse logida pääsuvõtmega (passkey). Ajastatud tööd käivad sinu ajavööndis ja sinu AI-assistent saab sinu eest juurutada servafunktsioone.',
        'Enamik sellest töötab juba täna, ilma et peaksid midagi muutma. Blogipostituses on iga võimaluse kohta lühike näide.',
      ],
      stepsTitle: 'Olulisemad',
      steps: [
        'Kutsu andmebaasifunktsioone db.rpc() kaudu',
        'Kontrolli kasutajate tokeneid omaenda serveris (ES256 + JWKS)',
        'Pääsuvõtmed (passkeys) sinu rakenduse kasutajatele',
        'Ajastatud tööd sinu ajavööndis, koos järgmiste käivitusaegadega',
        'Juuruta ja taasta servafunktsioone otse AI-assistendist',
        'Roteeri ainult salajast võtit, avalik jääb samaks',
      ],
      primaryLink: { label: 'Loe, mis on uut', href: newsEn.items[0]!.primaryLink.href },
    },
    // Archived items are not rendered — reuse the English data.
    ...newsEn.items.slice(1),
  ] as NewsItem[],
}

export const solution = {
  headline: 'Tutvu Eurobase\'iga',
  description:
    'Eurobase on täielikult Euroopas opereeritav taustsüsteemiplatvorm, mis annab arendajatele kõik tänapäevase rakenduse ehitamiseks vajaliku — ilma taristu keerukuseta ja ilma Euroopa-välise jurisdiktsioonita.',
  features: [
    { name: 'Autentimine', icon: '🔐', color: '#F9A825', description: '6 meetodit: e-post/parool, võlulingid, OAuth (Google, GitHub, LinkedIn, Apple), SMS-kood' },
    { name: 'Hallatud PostgreSQL', icon: '🗄️', color: '#1E88E5', description: 'REST API, SQL-redaktor, reatasemel turvalisus, skeemihaldus, täistekstiotsing' },
    { name: 'Failihoidla', icon: '📦', color: '#43A047', description: 'S3-ühilduv, allkirjastatud URL-ide, metaandmete ja kaustavaatega' },
    { name: 'Reaalaeg', icon: '🧩', color: '#8E24AA', description: 'WebSocketi tellimused INSERT/UPDATE/DELETE sündmustega ja serveripoolse reafiltriga' },
    { name: 'Servafunktsioonid', icon: '🔧', color: '#E65100', description: 'Deno käitusaeg koos andmebaasipäästikute, ajastamise ja versioonihaldusega' },
    { name: 'Võtmehoidla', icon: '🛡️', color: '#00897B', description: 'AES-256-GCM krüpteeritud võti-väärtus hoidla saladustele' },
    { name: 'Cron-tööd', icon: '⏰', color: '#C62828', description: 'SQL-i ja RPC ajastamine koos käivituslogidega' },
    { name: 'Veebihaagid', icon: '🔗', color: '#6A1B9A', description: 'Sündmustepõhine edastus korduskatsete ja HMAC-allkirjaga' },
    { name: 'Käsurea tööriist', icon: '⌨️', color: '#1565C0', description: '50+ käsku projektide, andmebaasi, failihoidla, võtmehoidla, funktsioonide ja migratsioonide jaoks' },
    { name: 'MCP-server', icon: '🤖', color: '#3949AB', description: 'AI-arenduskeskkondade tugi (Claude Code, Cursor, Codex, Windsurf): tabelid, SQL, võtmehoidla, funktsioonid' },
    { name: 'DSAR ja vastavus', icon: '📋', color: '#AD1457', description: 'Ühe klõpsuga GDPR artiklite 15 + 20 eksport, artikli 30 töötlemisregister, võltsimiskindel auditilogi, volitatud töötlejate register' },
    { name: 'Lähtekood GitHubis', icon: '🔍', color: '#546E7A', description: 'Kogu platvormi kood on avalik — auditeeri, saada parandusi, majuta sisekasutuseks ise. SDK + MCP on MIT; taustsüsteem BUSL → Apache 2.0 nelja aastaga.', href: 'https://github.com/STGime/euroback' },
    { name: 'Supabase\'i migratsioon', icon: '🔀', color: '#3ECF8E', description: 'Ühe käsuga impordid Supabase\'ist andmebaasi, kasutajad, failid ja servafunktsioonid — peagi tulekul', comingSoon: true },
  ],
  footer: ['Midagi pole hallata — ja suveräänsuses järeleandmisi pole.'],
}

export const differentiators = {
  headline: 'Miks tiimid valivad Eurobase\'i',
  items: [
    { title: '100% EL-i omanduses', description: 'EL-is majutatud, EL-i jurisdiktsioon. Null CLOUD Acti riski. Schrems II-kindel juba disainilt.', color: '#1565C0' },
    { title: 'Null DevOpsi', description: 'Postgres, autentimine, failihoidla, funktsioonid, cron, võtmehoidla — töövalmis sekunditega.', color: '#00897B' },
    { title: 'DSAR ühe klõpsuga', description: 'GDPR artiklite 15 + 20 eksport igas projektis. Auditeeritud, ainult EL-is. Ei mingeid omakirjutatud skripte.', color: '#7B1FA2' },
    { title: 'Suurkliendivalmis', description: 'Tiimirollid, krüpteeritud võtmehoidla, auditilogi, reatasemel turvalisus, päringupiirangud.', color: '#E65100' },
    { title: 'Avatud ja ülekantav', description: 'Standardne Postgres, S3-hoidla, REST API-d — ei mingit tarnijalukku.', color: '#C62828' },
  ],
}

export const dsar = {
  subtitle: 'Automaatne DSAR',
  headline: 'Artiklite 15 + 20 eksport ühe klõpsuga, igas projektis',
  description:
    'Kui kasutaja kirjutab „mis andmed teil minu kohta on?" (artikkel 15) või küsib lahkudes oma andmeid kaasa (artikkel 20), teeb Eurobase vastusest ühe klõpsuga konsooliekspordi. Ei mingit SQL-i kirjutamist. Ei mingit vahekihti, mida hooldada. 30-päevane tähtaeg jääb seadusesse; tööriistad lakkavad olemast pudelikael.',
  cost: {
    title: 'Mida „tee ise" DSAR maksab',
    description: 'Üks DSAR-taotlus maksab täitmisel umbes 1500 dollarit — ja taotluste maht on kahe aastaga kasvanud 246%. See kulu langeb sellele, kes parasjagu valves on.',
    stats: [
      { value: '$1 500', label: 'keskmine kulu ühe DSAR-i täitmisele', detail: '8–12 tundi inseneritööd taotluse kohta', color: '#E53935', footnote: 1 },
      { value: '246%', label: 'DSAR-ide mahu kasv kahe aastaga', detail: 'Valdkonna uuring, 2024', color: '#F9A825', footnote: 1 },
      { value: '30 päeva', label: 'seadusjärgne tähtaeg (GDPR art. 12)', detail: 'Ületamine = järelevalveasutuse risk', color: '#7B1FA2' },
      { value: '20 mln €', label: 'GDPR-i maksimaalne trahv', detail: 'või 4% ülemaailmsest aastakäibest', color: '#C62828' },
    ],
    footnoteSource: dsarEn.cost.footnoteSource,
  },
  gap: {
    title: 'Kas mujal on sisse ehitatud? Ei.',
    description:
      'Iga teine suurem BaaS jätab DSAR-i täitmise sulle koduseks tööks. Oma SQL üle iga tabeli, oma vahekiht, oma auditilogi. Igas projektis uuesti.',
    rows: [
      { name: 'Firebase', status: 'DSAR-i tuge pole', detail: 'Tee-ise Cloud Function üle Firestore\'i, Authi ja Storage\'i', supported: false },
      { name: 'Supabase', status: 'DSAR-i otspunkti pole', detail: 'Käsitöö üle auth.users\'i ja iga avaliku tabeli', supported: false },
      { name: 'AWS Amplify', status: 'DSAR-i tuge pole', detail: 'Tee-ise üle DynamoDB, Cognito ja S3 ämbrite', supported: false },
      { name: 'Eurobase', status: 'Üks klõps. Iga projekt. Iga pakett.', detail: 'Kasutajapõhine eksport + kogu projekti zip + auditilogi — karbist välja', supported: true },
    ],
  },
  solution: {
    title: 'Eurobase\'i vastus',
    description:
      'DSAR on platvormi esmaklassiline võimalus — mitte linnuke suurkliendipaketis ega lõik privaatsuspoliitikas. Ehitasime selle, sest väsisime vaatamast, kuidas väikesed EL-i tiimid iga taotlust tuletõrjeharjutusena võtavad.',
    bullets: [
      { title: 'Artiklid 15 + 20 ühe klõpsuga.', body: 'Kasutajapõhine eksport (iga rida, mis tema user_id-le viitab) ja kogu projekti eksport (iga tabel + autentimine + failimanifest) allalaaditava zipina.' },
      { title: 'Auditilogi talletab iga taotluse, täitmise ja vea.', body: 'Tegija e-post + IP, templiga igal toimingul. Sinu tõendusahel on sisse ehitatud, mitte külge poogitud.' },
      { title: 'Kõik baidid jäävad Scaleway fr-par regiooni.', body: 'Null CLOUD Acti riski. Allalaadimislingid aeguvad 7 päevaga. EL-i jurisdiktsioon otsast lõpuni.' },
      { title: 'API on avatud igas paketis.', body: 'Ka tasuta paketi projekt saab seadusjärgse tähtaja täita, kutsudes ekspordi otspunkti otse — me ei pane juriidilist kohustust maksumüüri taha.' },
    ],
    primaryCta: { label: 'Alusta tasuta', href: 'https://console.eurobase.app/login?signup=1' },
    secondaryCta: { label: 'Kuidas me selle ehitasime: DSAR + register + auditilogi ühes vaates', href: '/blog/compliance-tab-dsar-ropa-audit-log' },
  },
}

export const developer = {
  headline: 'Tuttav arenduskogemus, Euroopa seaduste all',
  description: 'Alusta projekti minutitega — @eurobase/sdk on npm-is.',
  code: developerEn.code, // the sample is code — stays as-is
  features: [
    'SQL-andmebaas reatasemel turvalisuse ja täistekstiotsinguga',
    '6 autentimismeetodit, sh OAuth ja SMS-kood',
    'Reaalaja WebSocketi tellimused reatasemel filtriga',
    'S3-ühilduv failihoidla allkirjastatud URL-idega',
    'Deno servafunktsioonid, koodist deklareeritud ajastatud tööd, andmebaasipäästikud',
    'Krüpteeritud võtmehoidla saladustele ja API-võtmetele',
    'Veebihaagid korduskatsete ja HMAC-allkirjaga',
    'GDPR-i iseteeninduslik andmeeksport lõppkasutajale (artiklid 15 / 20)',
    'Sisseehitatud vastavuspakett: andmetöötlusraport, auditilogi, andmeeksport',
    'Käsurida 50+ käsuga kogu platvormi juhtimiseks',
    'Tiimitöö rollidega omanik / admin / arendaja / vaataja',
  ],
  footer: ['Ei mingeid taristupileteid.', 'Ei mingit vastavusärevust.', 'Lihtsalt ehita.'],
}

export const enterprise = {
  headline: 'Taristu, millele sinu vastavustiim saab allkirja anda',
  description: 'Eurobase on ehitatud organisatsioonidele, kes vajavad kindlust.',
  features: [
    { name: 'Euroopa õigusraamistik', icon: '⚖️' },
    { name: 'Andmete asukoha garantiid', icon: '🏛️' },
    { name: 'Automaatsed andmetöötlusraportid ja volitatud töötlejate register', icon: '📋' },
    { name: 'Täielik auditilogi: tegija, toiming, IP, ajatempel', icon: '🔍' },
    { name: 'Tiimiliikmed rollidega omanik/admin/liige', icon: '🔑' },
    { name: 'AES-256 krüpteeritud võtmehoidla saladustele', icon: '🛡️' },
    { name: 'Reatasemel turvalisus valmispoliitikatega', icon: '🔒' },
  ],
  footer: 'Andmetöötlusleping, volitatud töötlejate register ja audititõendid — valmis, kui hange küsib.',
  valueProp: [
    { title: 'Arendajale', description: 'Käivita rakendus minutitega taristut puutumata — privaatsus esikohal ja EL-i põhine.', color: '#1565C0' },
    { title: 'Suurkliendile ja avalikule sektorile', description: 'Tänapäevane taustsüsteem, mis vastab EL-i rangetele regulatsiooni-, suveräänsus- ja vastavusnõuetele.', color: '#00695C' },
    { title: 'EL-i ökosüsteemile', description: 'Suveräänne pilve ehitusplokk, mis hoiab tundlikud andmed, AI-torustikud ja digiteenused EL-i kontrolli all.', color: '#4527A0' },
  ],
}

export const market = {
  headline: 'Euroopa pilveturg on liikumises',
  description: 'BaaS-i turg kasvab hoogsalt — ja Euroopal pole ühtegi suveräänset valikut.',
  stats: [
    { value: '8,4 mld $', label: 'üleilmne BaaS-i turg (2024)', detail: '→ 31,1 mld $ aastaks 2030', color: '#1565C0', footnote: 1 },
    { value: '24,3%', label: 'BaaS-i turu aastakasv', detail: 'kasvutempo 2024–2030', color: '#00897B', footnote: 1 },
    { value: '177 mld $', label: 'EL-i pilveturg (2025)', detail: '→ 525 mld $ aastaks 2032', color: '#7B1FA2', footnote: 2 },
    { value: '72%', label: 'EL-i ettevõtetest peab suveräänsust tähtsaks', detail: 'tarnija valikul', color: '#E65100', footnote: 3 },
  ],
  sources: marketEn.sources, // English source titles — kept as-is
  euGap: {
    headline: 'EL-i tühimik',
    text: 'USA hüperskalerid kontrollivad >70% Euroopa pilvetaristust. EL-i põhist BaaS-platvormi ei ole. Iga suurem valik — Firebase, Supabase, Amplify — on USA omanduses, USA-s majutatud ja CLOUD Acti all.',
    stat: '0',
    statLabel: 'EL-i põhist BaaS-platvormi on täna olemas',
  },
}

export const howItWorks = {
  headline: 'Registreerumisest toodanguni kolme sammuga',
  description: 'Arendaja jaoks on üks töölaud ja üks API.',
  steps: [
    { step: '01', title: 'Registreeru', description: 'Loo oma Eurobase\'i projekt sekunditega. Krediitkaarti pole vaja.', color: '#1565C0' },
    { step: '02', title: 'Ehita', description: 'Lisa SDK abil rakendusse autentimine, andmebaas, failihoidla, funktsioonid ja muu.', color: '#00897B' },
    { step: '03', title: 'Juuruta', description: 'Vii toodangusse EL-i taristul. Null DevOpsi.', color: '#7B1FA2' },
  ],
  layers: [
    'Autentimine (6 meetodit, sh OAuth ja SMS)',
    'Hallatud PostgreSQL reatasemel turvalisusega',
    'Reaalaja WebSocketi tellimused reatasemel filtriga',
    'S3-ühilduv failihoidla',
    'Deno serverivabad funktsioonid päästikutega',
    'Cron-ajastamine ja veebihaagid',
    'Krüpteeritud võtmehoidla ja auditilogi',
    'Arendaja käsurida ja SDK',
  ],
}

export const pricing = {
  headline: 'Tasuta alustamiseks, ennustatav kasvamiseks',
  description:
    'Tasuta isiklikele projektidele, õppimiseks ja arenduseks. Ärikasutuseks 25 €/kuus projekti kohta. Team-pakett VKE-pinule. Ei mingeid üllatusi ega sööta-ja-vaheta-trikke.',
  tiers: [
    {
      name: 'Free',
      price: 'Tasuta',
      description: 'Isiklikele projektidele, õppimiseks ja arenduseks — ainult mitteäriline kasutus. 5000 aktiivset kasutajat kuus, 512 MB hoidlat, 2 GB liiklust, 50 reaalaja ühendust. Kõik autentimismeetodid ja iga võimalus hinnas. Projekt läheb 30 päeva jõudeoleku järel pausile — üksainus päring äratab ta üles.',
      icon: '🚀',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '25 €/kuus',
      description: 'Ärikasutuseks — toodangurakendused, kõrvalprojektid, agentuuritöö, sisetööriistad. 100 000 aktiivset kasutajat kuus, 100 GB hoidlat, 250 GB liiklust, 10 000 reaalaja ühendust. Oma SMTP, eelisjärjekorras tugi. Ei lähe kunagi pausile. Hind projekti kohta.',
      icon: '⚡',
      highlighted: true,
    },
    {
      name: 'Team',
      price: '149 €/kuus',
      description: 'Hind organisatsiooni kohta: SSO (OIDC) koos organisatsiooniülese ainult-SSO lülitiga, organisatsioonid + e-postiga kutsed, organisatsioonitaseme admin/liige rollid, eelisjärjekorras tugi ning üks Team-taseme projekt pühendatud Postgresiga (PostgreSQL 16, 2 vCPU / 4 GB RAM, 50 GB Scaleway Block Storage, Prantsusmaa) ja otsese DATABASE_URL-iga. Lisaprojektid liituvad oma paketihinnaga (25 €/kuus Pro, 89 €/kuus lisa-Team, 0 € Free) ühe organisatsiooni all. Igapäevased varukoopiad 7-päevase säilitusega + hetktõmmised + 1 taaste kuus hinnas. Reguleeritud VKE-tarkvara tiimidele.',
      icon: '🏢',
      highlighted: false,
      closedBeta: true,
    },
    {
      name: 'Legal Team',
      price: 'Võta ühendust',
      description: 'Kõik Teami omadused + §50 BRAO / §257 HGB / §147 AO säilitusnõuded (WORM-lukk prefiksi kaupa, sihtotstarbelised säilituskäsud, 10-aastane auditilogi), allkirjastatud §203 StGB deklaratsioonid, GoBD menetlusdokumentatsioon. Suletud beeta valitud Saksa õigustehnoloogia klientidega.',
      icon: '⚖️',
      highlighted: false,
      closedBeta: true,
      learnMoreHref: '/security#de-legaltech',
      learnMoreLabel: 'Loe lähemalt',
    },
  ],
  builtFor: {
    lead: 'Ehitatud neile:',
    audiences: [
      { label: 'indie-arendajad' },
      { label: 'idufirmad' },
      { label: 'agentuurid' },
      { label: 'Saksa õigustehnoloogia idufirmad', href: '/security#de-legaltech' },
    ],
  },
  matrix: {
    heading: 'Võimaluste võrdlus',
    tiers: ['Free', 'Pro', 'Team', 'Legal Team'] as const,
    categories: [
      {
        title: 'Platvormi tuum',
        rows: [
          { feature: 'Postgres, autentimine, failihoidla, reaalaeg, funktsioonid', values: ['✓', '✓', '✓', '✓'] },
          { feature: 'DSAR-eksport (artiklid 15 + 20)', values: ['✓', '✓', '✓', '✓'] },
          { feature: 'Artikli 30 register + räsiahelaga auditilogi', values: ['✓', '✓', '✓', '✓'] },
          { feature: 'Oma SMTP, eelisjärjekorras tugi', values: [undefined, '✓', '✓', '✓'] },
          { feature: 'Kasutusteavitused e-postiga (80% / 90% / 100% kvoodist)', values: [undefined, '✓', '✓', '✓'] },
          { feature: 'Slacki / veebihaagi kvooditeavitused', values: [undefined, 'Peagi', 'Peagi', 'Peagi'] },
        ],
      },
      {
        title: 'Team',
        rows: [
          { feature: 'Pühendatud Postgres (otsene DATABASE_URL)', values: [undefined, undefined, 'Kutsetega beeta', 'Kutsetega beeta'] },
          { feature: 'Igapäevased varukoopiad + hetktõmmised', values: [undefined, undefined, '7-päevane säilitus', '30-päevane säilitus'] },
          { feature: 'SSO (OIDC) — Google Workspace, Microsoft Entra ID, Okta, Authentik', values: [undefined, undefined, '✓', '✓'] },
          { feature: 'Kohusta liikmeid SSO-d kasutama (paroolisessioonid org-projektidesse ei pääse)', values: [undefined, undefined, '✓', '✓'] },
          { feature: 'Organisatsioonid + kutsed (e-postiteavitusega)', values: [undefined, undefined, '✓', '✓'] },
          { feature: 'Organisatsioonitaseme rollid (admin / liige)', values: [undefined, undefined, '✓', '✓'] },
          { feature: 'Team / Pro / Free projektid läbisegi ühe organisatsiooni all', values: [undefined, undefined, '✓', '✓'] },
          { feature: 'Koondarve organisatsiooni kohta', values: [undefined, undefined, 'Peagi', 'Peagi'] },
          { feature: 'SSO (SAML)', values: [undefined, undefined, 'Peagi', 'Peagi'] },
          { feature: 'Projektipõhine RBAC (omanik / admin / arendaja / vaataja)', values: [undefined, undefined, 'Peagi', 'Peagi'] },
          { feature: 'SOC 2 Type II', values: [undefined, undefined, 'Peagi', 'Peagi'] },
        ],
      },
      {
        title: 'Saksa õigustehnoloogia säilitusnõuded',
        rows: [
          { feature: 'WORM-lukk prefiksi kaupa (failihoidla)', values: [undefined, undefined, undefined, 'Beeta'] },
          { feature: 'Sihtotstarbelised säilituskäsud (kirje / prefiksi kaupa)', values: [undefined, undefined, undefined, 'Beeta'] },
          { feature: 'DSAR-kustutus arvestab säilituskohustusi', values: [undefined, undefined, undefined, 'Beeta'] },
          { feature: 'Auditilogi säilitus', values: ['90 päeva', '90 päeva', '90 päeva', '10 aastat'] },
          { feature: '§50 BRAO (6 a) / §257 HGB (10 a raamatud, 6 a kirjad) / §147 AO valmidus', values: [undefined, undefined, undefined, 'Beeta'] },
        ],
      },
    ],
  },
}

export const cta = {
  headline: 'Ehita Euroopa pinnal',
  description: 'Registreeru minutiga, krediitkaarti pole vaja — Free-pakett on päriselt tasuta, Pro on 25 €/kuus projekti kohta.',
  primaryCta: 'Alusta tasuta',
  secondaryCta: 'Räägi asutajatega',
}

export const blog = {
  headline: 'Blogist',
  description: 'Mõtteid Euroopa andmesuveräänsusest, pilvetaristust ja arendajatele ehitamisest. Postitused on inglise keeles.',
  posts: blogEn.posts, // the posts themselves are English
}

export const nav = {
  links: [
    { label: 'Uudised', href: '#news' },
    { label: 'Probleem', href: '#problem' },
    { label: 'Lahendus', href: '#solution' },
    { label: 'Arendajale', href: '#developers' },
    { label: 'Hinnad', href: '#pricing' },
    { label: 'Blogi', href: '#blog' },
    // 'Dokumentatsioon' overflows the nav row at laptop widths; Estonian
    // developers read 'Docs' natively.
    { label: 'Docs', href: 'https://console.eurobase.app/docs' },
    { label: 'Usaldus', href: '/security' },
    { label: 'KKK', href: '/faq' },
  ],
}

// UI strings that used to be hardcoded in components (NavBar, Footer,
// sections, ContactWidget). content.ts exports the English `ui` with
// the same shape.
export const ui = {
  nav: { signIn: 'Logi sisse', signUp: 'Alusta tasuta', toggleAria: 'Vaheta keelt' },
  hero: {
    eyebrow: 'Firebase\'i / Supabase\'i EL-i regioon ei ole GDPR-kindel',
    checksLead: 'Pole veel valmis registreeruma? Proovi kõigepealt tasuta kontrolli:',
    check1: 'Milliste sinu tarnijateni USA võimud seaduslikult ulatuvad?',
    check1After: '(60 sekundit) või',
    check2: 'mõõda oma taustsüsteemi GDPR-riski',
    check2After: '(3 minutit, 10 küsimust). Kumbki ei küsi e-posti.',
    chips: ['Autentimine', 'Andmebaas', 'Failihoidla', 'Reaalaeg', 'Funktsioonid', 'Logid', 'Töölaud'],
  },
  problem: {
    receiptsTitle: 'Võõras jurisdiktsioon ei ole teoreetiline — 2025 tegi selle selgeks',
    tradeoffLead: 'Iga Euroopa tiim jõuab sama valikuni:',
    referencesLabel: 'Viited',
  },
  solution: { comingSoon: 'Peagi tulekul' },
  dsar: { costKicker: 'Hind', gapKicker: 'Tühimik', answerKicker: 'Vastus', colPlatform: 'Platvorm', colBuiltIn: 'DSAR sisse ehitatud?', colInstead: 'Mida sa selle asemel teed' },
  howItWorks: { underHood: 'Kapoti all pakub Eurobase:' },
  market: { sourcesLabel: 'Allikad' },
  enterprise: { modernize: 'Uuenda oma rakendusi, hoides tundlikud andmed Euroopa jurisdiktsioonis.' },
  pricing: {
    recommended: 'Soovitatud',
    comingSoon: 'Peagi tulekul',
    closedBeta: 'Suletud beeta',
    featureCol: 'Võimalus',
    learnMore: 'Loe lähemalt',
    closing: 'Tasuta pakett, krediitkaarti pole vaja. Pro-le saad konsoolist igal ajal üle minna.',
  },
  blog: { readMore: 'Loe edasi', dateLocale: 'et-EE' },
  news: { dateLocale: 'et-EE' },
  cta: { trustLine: '100% EL-i omanduses · GDPR-i põhine · null CLOUD Acti riski · Schrems II-kindel' },
  footer: {
    blurb: 'Suveräänne taustsüsteemiplatvorm Euroopale. Ehitatud privaatsus ja vastavus tuumas.',
    badgeEu: 'EL-i põhine',
    badgeGdpr: 'GDPR-valmis',
    product: 'Toode',
    features: 'Võimalused',
    pricing: 'Hinnad',
    docs: 'Dokumentatsioon',
    sovCheck: 'Suveräänsuskontroll (CLOUD Acti risk)',
    gdprQuiz: 'GDPR-valmiduse test',
    compare: 'Võrdle',
    faq: 'KKK',
    company: 'Ettevõte',
    enterprise: 'Suurkliendile',
    market: 'Turg',
    contact: 'Kontakt',
    legal: 'Õigusinfo',
    privacy: 'Privaatsuspoliitika',
    terms: 'Teenusetingimused',
    security: 'Turvalisus ja vastavus',
    dossier: 'Vastavustoimik (DE)',
    legalNotice: 'Õigusteave',
    rights: 'Kõik õigused kaitstud. Euroopa omanduses ja opereeritud.',
    layers: 'Kõik kihid EL-i omanduses või EL-is majutatud pakkujatelt — null USA CLOUD Acti riski.',
  },
  widget: {
    trigger: 'Võta ühendust',
    title: 'Saada meile sõnum',
    subtitle: 'Küsimused, tagasiside, hanked — loeme igaühte.',
    close: 'Sulge',
    name: 'Nimi',
    optional: '(valikuline)',
    email: 'E-post',
    message: 'Sõnum',
    messagePlaceholder: 'Mis sul mõttes on?',
    emailPlaceholder: 'sina@firma.eu',
    privacyLead: 'Saates nõustud meie',
    privacyLink: 'privaatsusteavitusega',
    send: 'Saada',
    sending: 'Saadan…',
    sentTitle: 'Sõnum saadetud — aitäh.',
    sentBody: 'Vastame sulle antud e-posti aadressil.',
    required: 'E-post ja sõnum on mõlemad kohustuslikud.',
    rateLimited: 'Liiga palju sõnumeid — proovi hiljem uuesti.',
    checkForm: 'Kontrolli vormi ja proovi uuesti.',
    genericError: 'Midagi läks valesti. Proovi uuesti.',
    networkError: 'Võrguviga — kontrolli ühendust ja proovi uuesti.',
  },
}

export const hrDepartments: Record<string, { name: string; kicker: string; description: string }> = {
  lobby: { name: "Predvorje", kicker: "Počni ovdje", description: "Upoznaj tim i otkrij kako hotel funkcionira kao jedinstveno povezano poslovanje." },
  rooms: { name: "Odjel smještaja", kicker: "Proizvodi smještaja", description: "Razumij kategorije soba, kapacitet, vrste kreveta, uključene usluge i nadogradnje." },
  revenue: { name: "Ured za upravljanje prihodima", kicker: "Određivanje cijena", description: "Nauči što su BAR, izvedene cijene, paketi, ograničenja i dinamičko određivanje cijena." },
  sales: { name: "Prodajni odjel", kicker: "Struktura poslovanja", description: "Uravnoteži individualne goste, poslovne goste, grupe, MICE, veleprodaju i izravnu potražnju." },
  distribution: { name: "Distribucijski centar", kicker: "Hotelska tehnologija", description: "Prati cijene i rezervacije kroz PMS, CRS, booking engine i channel manager." },
  housekeeping: { name: "Domaćinstvo", kicker: "Spremnost soba", description: "Savladaj statuse soba, prioritete, rublje i suradnju s recepcijom." },
  finance: { name: "Financije", kicker: "Hotelsko računovodstvo", description: "Razumij folije, knjige, depozite, priznavanje prihoda i noćnu obradu." },
  events: { name: "Događanja i banketi", kicker: "Sastanci i proslave", description: "Prati događaj od upita i ugovora do BEO-a, izvedbe i završnog računa." },
  "food-beverage": { name: "Hrana i piće", kicker: "Restorani, barovi i usluga", description: "Razumij hotelske prodajne točke, modele usluge, F&B prihod i osnove troška hrane." },
};

export const hrLessons: Record<string, { title: string; summary: string; blocks: Array<Record<string, unknown>> }> = {
  "welcome-to-riverside": { title: "Dobrodošli u Riverside", summary: "Tvoja prva smjena počinje sada.", blocks: [
    { text: "Dobrodošli u Riverside. Danas nisi ovdje da vodiš hotel — ovdje si kako bi naučio kako se svaka odluka prenosi kroz cijeli hotel." },
    { eyebrow: "Glavna ideja", title: "Hotel prodaje trenutke u vremenu", body: "Soba koja večeras ostane prazna ne može se prodati sutra. Ta kvarljiva zaliha oblikuje cijene, raspored zaposlenika, distribuciju i operacije." },
    { prompt: "Zašto je hotelska soba kvarljiva zaliha?", choices: ["Zahtijeva svakodnevno čišćenje", "Njezina vrijednost za određenu noć nestaje nakon te noći", "Gosti preferiraju novije sobe"], explanation: "Točno. Kada noć prođe, ta prodajna prilika zauvijek nestaje." },
  ] },
  "room-products": { title: "Što prodajemo?", summary: "Jedna soba može postati više komercijalnih proizvoda.", blocks: [
    { text: "Deluxe King i Deluxe Twin mogu pripadati istoj kategoriji, ali vrsta kreveta, kapacitet i očekivanja gostiju čine ih različitim proizvodima." },
    { eyebrow: "Logika soba", title: "Kategorija nije tarifni plan", body: "Kategorija opisuje fizički proizvod. Tarifni plan opisuje kako se prodaje: fleksibilno, unaprijed plaćeno, s doručkom ili u paketu." },
    { prompt: "Što je od navedenog tarifni plan?", choices: ["Deluxe King", "Obiteljski apartman", "Fleksibilna cijena s doručkom"], explanation: "Točno. Fleksibilna cijena s doručkom mijenja komercijalne uvjete i uključene usluge, a ne samu sobu." },
  ] },
  "bar-and-derived-rates": { title: "BAR i izvedene cijene", summary: "Zašto ista soba ima nekoliko cijena.", blocks: [
    { text: "Dva gosta danas su rezervirala istu Deluxe sobu. Jedan je platio 162 €, a drugi 189 €. Nije došlo do pogreške." },
    { eyebrow: "Cjenovno sidro", title: "BAR se mijenja s potražnjom", body: "Best Available Rate glavna je javno dostupna fleksibilna cijena hotela. Druge ponude mogu se izvesti iz nje postotkom, fiksnom prilagodbom ili uključenom uslugom." },
    { prompt: "BAR iznosi 200 €. Cijena za članove je BAR − 10 %. Koja se cijena prikazuje?", choices: ["180 €", "190 €", "220 €"], explanation: "Da. Popust od 10 % na 200 € iznosi 20 €, pa je cijena za članove 180 €." },
  ] },
  "rate-fences": { title: "Uvjeti i ograničenja cijena", summary: "Zaštiti vrijednost bez zbunjivanja gosta.", blocks: [
    { text: "Niža cijena treba imati razlog. Rana kupnja, članstvo ili ograničena fleksibilnost uvjeti su koji razdvajaju ponude." },
    { eyebrow: "Kontrola", title: "Ograničenja oblikuju potražnju", body: "Minimalna duljina boravka, zabrana dolaska određenog dana i uvjeti otkazivanja pomažu hotelu prihvatiti najvrjedniju kombinaciju rezervacija." },
    { prompt: "Što znači MinLOS 2?", choices: ["Rezervirati najmanje dvije sobe", "Boraviti najmanje dvije noći", "Rezervirati dva dana unaprijed"], explanation: "Točno. Minimalna duljina boravka 2 zahtijeva boravak od najmanje dvije noći." },
  ] },
  "market-segments": { title: "Upoznaj tržišne segmente", summary: "Zašto hoteli grupiraju goste prema ponašanju i svrsi putovanja.", blocks: [
    { text: "Poslovni putnik, par na vikend-putovanju i konferencijska grupa mogu kupiti istu sobu, ali rezerviraju iz vrlo različitih razloga." },
    { eyebrow: "Segmentacija", title: "Slične potrebe, različita vrijednost", body: "Hoteli segmentiraju potražnju prema svrsi, ponašanju pri rezervaciji, kanalu i komercijalnim uvjetima. Korisni segmenti olakšavaju određivanje cijena, prognoziranje i komunikaciju." },
    { prompt: "Koji segment obično rezervira prostor za sastanke zajedno sa sobama?", choices: ["MICE", "Individualni gosti bez rezervacije", "Samo posade"], explanation: "Točno. MICE obuhvaća sastanke, incentive putovanja, konferencije i izložbe te često kombinira sobe s prostorima i uslugama za događaje." },
  ] },
  "healthy-business-mix": { title: "Izgradi zdravu strukturu poslovanja", summary: "Zašto najveća popunjenost nije uvijek najbolji rezultat.", blocks: [
    { text: "Pun hotel i dalje može ostvariti slab rezultat ako su sve rezervacije snažno snižene ili skupe za pribavljanje." },
    { eyebrow: "Komercijalna ravnoteža", title: "Struktura štiti potražnju i dobit", body: "Zdrava struktura poslovanja uravnotežuje cijene, troškove pribavljanja, vrijeme rezervacije, otkazivanja te potražnju radnim danom i vikendom." },
    { prompt: "Zašto izravna rezervacija može biti profitabilnija od OTA rezervacije po istoj cijeni?", choices: ["Izravni gosti nikada ne otkazuju", "Hotel obično izbjegava OTA proviziju", "Izravni gosti uvijek ostaju dulje"], explanation: "Točno. Bruto cijena sobe može biti ista, ali distribucijska provizija smanjuje neto doprinos OTA rezervacije." },
  ] },
  "channel-manager": { title: "Channel manager", summary: "Prati raspoloživost, cijene i rezervacije između hotela i kanala.", blocks: [
    { text: "Bez channel managera netko bi možda morao ručno ažurirati svaki OTA kanal nakon svake rezervacije." },
    { eyebrow: "Distribucijski most", title: "Jedno ažuriranje, mnogo kanala", body: "Channel manager šalje cijene, raspoloživost i ograničenja povezanim kanalima te vraća rezervacije i otkazivanja u hotelske sustave." },
    { prompt: "Koji problem channel manager prvenstveno smanjuje?", choices: ["Sporo čišćenje soba", "Neusklađenu raspoloživost i prekomjerne rezervacije", "Pogrešne jelovnike"], explanation: "Točno. Brza sinkronizacija raspoloživosti smanjuje razlike i slučajne prekomjerne rezervacije među kanalima." },
  ] },
  "hotel-systems-stack": { title: "PMS, CRS i booking engine", summary: "Razumij odgovornosti ključnih hotelskih sustava.", blocks: [
    { text: "Hotelski sustavi djelomično se preklapaju, ali svaki ima posebnu ulogu u putu rezervacije." },
    { eyebrow: "Sustavi hotela", title: "PMS upravlja boravkom", body: "PMS podržava operacije u hotelu; CRS centralizira rezervacijsku raspoloživost; booking engine pretvara posjetitelje hotelske web-stranice u izravne rezervacije." },
    { prompt: "Koji sustav obično omogućuje rezervaciju na vlastitoj web-stranici hotela?", choices: ["Booking engine", "Ploča domaćinstva", "Noćna obrada"], explanation: "Točno. Booking engine prikazuje proizvode dostupne za rezervaciju i dovršava izravne internetske rezervacije." },
  ] },
  "room-status": { title: "Razumij status sobe", summary: "Objašnjenje statusa prljavo, čisto, pregledano, OOO i OOS.", blocks: [
    { text: "Soba nije spremna za gosta samo zato što izgleda čisto. Njezin status mora biti priopćen i potvrđen." },
    { eyebrow: "Zajednička istina", title: "Status koordinira operaciju", body: "Statusi govore recepciji i domaćinstvu je li soba zauzeta, prljava, čista, pregledana, izvan uporabe ili privremeno nedostupna." },
    { prompt: "Što obično znači OOO?", choices: ["Out of Order — izvan uporabe", "Samo jedan gost", "Zauzeto na opciji"], explanation: "Točno. Out of Order uklanja sobu iz prodajne raspoloživosti jer ozbiljan problem onemogućuje korištenje." },
  ] },
  "housekeeping-priorities": { title: "Odredi dnevne prioritete", summary: "Koordiniraj dolaske, odlaske i uslugu za goste koji ostaju.", blocks: [
    { text: "Važno je dobro očistiti svaku sobu. Jednako je važno čistiti prave sobe pravim redoslijedom." },
    { eyebrow: "Operativni tijek", title: "Prioriteti prate potrebe gostiju", body: "Rani dolasci, VIP gosti, odlasci i premještaji soba utječu na redoslijed rada. Komunikacija s recepcijom sprječava nepotrebno čekanje." },
    { prompt: "Koja soba obično ima hitan prioritet?", choices: ["Prazna soba za gosta koji je rano stigao i čeka", "Soba gosta koji je zatražio kasnu uslugu", "Već pregledana soba"], explanation: "Točno. Priprema sobe za gosta koji već čeka obično ima neposredan operativni učinak." },
  ] },
  "folios-and-ledgers": { title: "Foliji i knjige", summary: "Saznaj gdje se vode troškovi gosta i salda poduzeća.", blocks: [
    { text: "Rezervacija govori što bi se moglo dogoditi. Folio bilježi financijsku aktivnost koja se zaista dogodila." },
    { eyebrow: "Financijske evidencije", title: "Svaki trošak treba svoje mjesto", body: "Folio gosta prikazuje troškove i plaćanja. Guest ledger odnosi se na goste u hotelu, a city ledger na salda prenesena za kasnije podmirenje." },
    { prompt: "Gdje gost obično zajedno vidi troškove sobe, doručka i parkiranja?", choices: ["Na foliju", "U ljestvici cijena", "Na ploči statusa soba"], explanation: "Točno. Folio objedinjuje knjižene troškove, odobrenja i plaćanja gosta." },
  ] },
  "revenue-versus-cash": { title: "Prihod nije gotovina", summary: "Razumij depozite, podmirenje i noćnu obradu.", blocks: [
    { text: "Primanje novca i ostvarivanje prihoda povezani su, ali nisu uvijek isti događaj." },
    { eyebrow: "Priznavanje", title: "Vrijeme je važno", body: "Depozit se može primiti prije boravka, dok se prihod od sobe priznaje pružanjem usluge. Noćna obrada zatvara hotelski dan i knjiži ponavljajuće troškove." },
    { prompt: "Je li avansni depozit automatski prihod od sobe na dan primitka?", choices: ["Uvijek", "Ne nužno", "Samo za OTA rezervacije"], explanation: "Točno. Obično se vodi kao obveza dok hotel ne pruži boravak ili dok primjenjivi uvjeti ne odrede drukčije." },
  ] },
  "event-lifecycle": { title: "Životni ciklus događaja", summary: "Od prvog upita do završnog kontakta.", blocks: [
    { text: "Uspješan događaj počinje mnogo prije ulaska gostiju u dvoranu. Svako obećanje mora se prenijeti iz prodaje u operativu." },
    { eyebrow: "Cjelovit put", title: "Jedan događaj, mnogo primopredaja", body: "Životni ciklus obično obuhvaća upit, ponudu, ugovor, planiranje, operativnu primopredaju, izvedbu, obračun i praćenje. Jasno vlasništvo u svakoj fazi sprječava propuštena obećanja." },
    { prompt: "Što obično slijedi nakon što klijent prihvati ponudu i potpiše ugovor?", choices: ["Operativno planiranje i detaljna koordinacija", "Događaj se automatski smatra završenim", "Sobe se uklanjaju iz PMS-a"], explanation: "Točno. Potvrđeni događaj prelazi u detaljno planiranje vremena, postava, menija, opreme i odgovornosti." },
  ] },
  "beo-and-banquet-operations": { title: "BEO i banketne operacije", summary: "Pretvori prodajno obećanje u provediv plan događaja.", blocks: [
    { text: "Banketni tim ne može raditi prema nejasnom obećanju. Treba jedan pouzdan operativni dokument." },
    { eyebrow: "Banquet Event Order", title: "BEO je operativni nacrt", body: "BEO bilježi datum, prostore, vrijeme, broj gostiju, postav dvorane, menije, pića, AV potrebe, upute za naplatu i posebne zahtjeve." },
    { prompt: "Zašto je konačni zajamčeni broj gostiju važan?", choices: ["Određuje pripremu, osoblje i obveze naplate", "Zamjenjuje ugovor", "Kontrolira cijenu hotelske sobe"], explanation: "Točno. Jamstvo usmjerava nabavu, proizvodnju, postav i raspored osoblja te često određuje minimalnu količinu za naplatu." },
  ] },
  "food-and-beverage-outlets": { title: "F&B prodajna mjesta i modeli usluge", summary: "Doručak, restorani, barovi, room service i banketi.", blocks: [
    { text: "Hrana i piće nisu jedan proizvod. Doručak, koktel-bar, room service i svadbeni banket funkcioniraju različito." },
    { eyebrow: "Strategija prodajnih mjesta", title: "Svako prodajno mjesto ima svrhu", body: "Hotelski F&B može uključivati doručak, restorane, barove, minibare, room service, bankete i vanjski catering. Svaki ima vlastitu potražnju, stil usluge, potrebe za osobljem i profitabilnost." },
    { prompt: "Koja je F&B operacija najizravnije povezana s događanjima i banketima?", choices: ["Banketna usluga", "Dopunjavanje minibara", "Samo grab-and-go prodaja"], explanation: "Točno. Banketna usluga provodi planirani slijed hrane, pića i posluživanja za sastanke i društvena događanja." },
  ] },
  "food-cost-and-fb-revenue": { title: "Trošak hrane i F&B prihod", summary: "Razumij komercijalnu logiku iza menija.", blocks: [
    { text: "Popularno jelo nije automatski profitabilno. Važni su prodajna cijena, trošak namirnica, otpad i rad." },
    { eyebrow: "F&B ekonomika", title: "Prihod je samo pola priče", body: "Hoteli prate prosječan račun, broj gostiju, prihod prodajnog mjesta, postotak troška hrane i pića, otpad i rad. Menu engineering promatra popularnost i doprinos marži." },
    { prompt: "Ako trošak namirnica raste, a cijene na meniju ostanu iste, što se obično događa s postotkom troška hrane?", choices: ["Raste", "Pada", "Ne mijenja se"], explanation: "Točno. Veći trošak namirnica uz istu prodajnu cijenu povećava postotak troška hrane i smanjuje doprinos." },
  ] },
};

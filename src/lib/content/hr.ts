export const hrDepartments: Record<string, { name: string; kicker: string; description: string }> = {
  lobby: { name: "Predvorje", kicker: "Počni ovdje", description: "Upoznaj tim i otkrij kako hotel funkcionira kao jedinstveno povezano poslovanje." },
  rooms: { name: "Odjel smještaja", kicker: "Proizvodi smještaja", description: "Razumij kategorije soba, kapacitet, vrste kreveta, uključene usluge i nadogradnje." },
  revenue: { name: "Ured za upravljanje prihodima", kicker: "Određivanje cijena", description: "Nauči što su BAR, izvedene cijene, paketi, ograničenja i dinamičko određivanje cijena." },
  sales: { name: "Prodajni odjel", kicker: "Struktura poslovanja", description: "Uravnoteži individualne goste, poslovne goste, grupe, MICE, veleprodaju i izravnu potražnju." },
  distribution: { name: "Distribucijski centar", kicker: "Hotelska tehnologija", description: "Prati cijene i rezervacije kroz PMS, CRS, booking engine i channel manager." },
  housekeeping: { name: "Domaćinstvo", kicker: "Spremnost soba", description: "Savladaj statuse soba, prioritete, rublje i suradnju s recepcijom." },
  finance: { name: "Financije", kicker: "Hotelsko računovodstvo", description: "Razumij folije, knjige, depozite, priznavanje prihoda i noćnu obradu." },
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
};

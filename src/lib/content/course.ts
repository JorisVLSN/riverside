import type { Department } from "./types";
import type { Locale } from "@/lib/i18n/config";
import { hrDepartments, hrLessons } from "./hr";

export const departments: Department[] = [
  {
    id: "lobby", name: "The Lobby", kicker: "Start here", icon: "Bell", color: "#ed7b49", character: "emma", requiredXp: 0,
    description: "Meet the team and discover how a hotel works as one connected business.", position: { x: 51, y: 88 },
    lessons: [{ id: "welcome", slug: "welcome-to-riverside", title: "Welcome to Riverside", summary: "Your first shift starts now.", duration: 6, xp: 100, blocks: [
      { type: "dialogue", character: "alex", text: "Welcome to Riverside. You are not here to run the hotel today—you are here to learn how every decision travels through it." },
      { type: "concept", eyebrow: "The big idea", title: "A hotel sells moments in time", body: "A room left empty tonight can never be sold tomorrow. This perishable inventory shapes pricing, staffing, distribution and operations." },
      { type: "question", prompt: "Why is a hotel room perishable inventory?", choices: ["It requires daily cleaning", "Its value for a specific night disappears after that night", "Guests prefer newer rooms"], correct: 1, explanation: "Exactly. Once the night passes, that selling opportunity is gone forever." },
    ] }],
  },
  {
    id: "rooms", name: "Rooms Division", kicker: "Room products", icon: "BedDouble", color: "#4ba3c7", character: "emma", requiredXp: 100,
    description: "Decode room categories, occupancy, bedding, inclusions and upgrades.", position: { x: 26, y: 67 },
    lessons: [{ id: "room-products", slug: "room-products", title: "What are we selling?", summary: "One room can become many commercial products.", duration: 8, xp: 140, blocks: [
      { type: "dialogue", character: "emma", text: "A Deluxe King and a Deluxe Twin may share a category—but bedding, occupancy and guest expectations make them different products." },
      { type: "concept", eyebrow: "Room logic", title: "Category is not rate plan", body: "A category describes the physical product. A rate plan describes how it is sold: flexible, prepaid, breakfast-inclusive or packaged." },
      { type: "question", prompt: "Which item is a rate plan?", choices: ["Deluxe King", "Family Suite", "Flexible Bed & Breakfast"], correct: 2, explanation: "Correct. Flexible Bed & Breakfast changes the commercial conditions and inclusions, not the room itself." },
    ] }],
  },
  {
    id: "revenue", name: "Revenue Office", kicker: "Pricing", icon: "TrendingUp", color: "#8667d8", character: "david", requiredXp: 240,
    description: "Learn BAR, derived rates, packages, restrictions and dynamic pricing.", position: { x: 70, y: 64 },
    lessons: [
      { id: "bar", slug: "bar-and-derived-rates", title: "BAR & derived rates", summary: "Why the same room has several prices.", duration: 9, xp: 180, blocks: [
        { type: "dialogue", character: "david", text: "Two guests booked the same Deluxe Room today. One paid €162, the other €189. Nothing went wrong." },
        { type: "concept", eyebrow: "Pricing anchor", title: "BAR moves with demand", body: "Best Available Rate is the hotel’s main public flexible rate. Other offers can derive from it through a percentage, fixed adjustment or inclusion." },
        { type: "question", prompt: "BAR is €200. The member rate is BAR − 10%. What price is shown?", choices: ["€180", "€190", "€220"], correct: 0, explanation: "Yes. A 10% discount on €200 is €20, producing a €180 member rate." },
      ] },
      { id: "restrictions", slug: "rate-fences", title: "Rate fences & restrictions", summary: "Protect value without confusing the guest.", duration: 8, xp: 160, blocks: [
        { type: "dialogue", character: "david", text: "A lower price needs a reason. Advance purchase, membership or limited flexibility are fences that separate offers." },
        { type: "concept", eyebrow: "Control", title: "Restrictions shape demand", body: "Minimum length of stay, closed to arrival and cancellation conditions help the hotel accept the most valuable combination of bookings." },
        { type: "question", prompt: "What does MinLOS 2 mean?", choices: ["Book at least two rooms", "Stay at least two nights", "Book two days ahead"], correct: 1, explanation: "Correct. Minimum Length of Stay 2 requires a stay of at least two nights." },
      ] },
    ],
  },
  { id: "sales", name: "Sales Lounge", kicker: "Business mix", icon: "Users", color: "#e45d79", character: "olivia", requiredXp: 580, description: "Balance leisure, corporate, groups, MICE, wholesale and direct demand.", position: { x: 22, y: 42 }, lessons: [
    { id: "segments", slug: "market-segments", title: "Meet the market segments", summary: "Learn why hotels group guests by booking behaviour and purpose.", duration: 8, xp: 110, blocks: [
      { type: "dialogue", character: "olivia", text: "A corporate traveller, a weekend couple and a conference group may buy the same room, but they book for very different reasons." },
      { type: "concept", eyebrow: "Segmentation", title: "Similar needs, different value", body: "Hotels segment demand by purpose, booking behaviour, channel and commercial conditions. Useful segments help teams price, forecast and communicate more effectively." },
      { type: "question", prompt: "Which segment usually books meeting space together with guestrooms?", choices: ["MICE", "Walk-in leisure", "Crew only"], correct: 0, explanation: "Correct. MICE covers meetings, incentives, conferences and exhibitions, often combining rooms with event space and services." },
    ] },
    { id: "mix", slug: "healthy-business-mix", title: "Build a healthy business mix", summary: "Why the highest occupancy is not always the best result.", duration: 8, xp: 110, blocks: [
      { type: "dialogue", character: "olivia", text: "A full hotel can still produce a disappointing result if every booking is heavily discounted or expensive to acquire." },
      { type: "concept", eyebrow: "Commercial balance", title: "Mix protects demand and profit", body: "A healthy business mix balances rates, acquisition costs, booking windows, cancellation behaviour and demand across weekdays and weekends." },
      { type: "question", prompt: "Why might a direct booking be more profitable than an OTA booking at the same room rate?", choices: ["Direct guests never cancel", "The hotel usually avoids OTA commission", "Direct guests always stay longer"], correct: 1, explanation: "Exactly. The gross room rate may match, but distribution commission reduces the OTA booking's net contribution." },
    ] },
  ] },
  { id: "distribution", name: "Distribution Hub", kicker: "Hotel technology", icon: "Network", color: "#1f9d8a", character: "david", requiredXp: 800, description: "Follow rates and reservations through PMS, CRS, booking engine and channel manager.", position: { x: 77, y: 39 }, lessons: [
    { id: "channel", slug: "channel-manager", title: "The channel manager", summary: "Follow availability, rates and bookings between hotel and channels.", duration: 9, xp: 130, blocks: [
      { type: "dialogue", character: "david", text: "Without a channel manager, someone might need to update every OTA manually after each booking." },
      { type: "concept", eyebrow: "Distribution bridge", title: "One update, many channels", body: "A channel manager distributes rates, availability and restrictions to connected channels, then returns reservations and cancellations to the hotel systems." },
      { type: "question", prompt: "What problem does a channel manager primarily reduce?", choices: ["Slow room cleaning", "Inconsistent channel inventory and overbookings", "Incorrect restaurant menus"], correct: 1, explanation: "Correct. Fast inventory synchronisation reduces discrepancies and accidental overbooking across channels." },
    ] },
    { id: "stack", slug: "hotel-systems-stack", title: "PMS, CRS & booking engine", summary: "Understand the responsibilities of the core hotel systems.", duration: 9, xp: 120, blocks: [
      { type: "dialogue", character: "david", text: "Hotel systems overlap, but each has a distinct job in the reservation journey." },
      { type: "concept", eyebrow: "System landscape", title: "The PMS runs the stay", body: "The PMS supports on-property operations; the CRS centralises reservation inventory; the booking engine converts direct website visitors into reservations." },
      { type: "question", prompt: "Which system normally powers booking on the hotel's own website?", choices: ["Booking engine", "Housekeeping board", "Night audit"], correct: 0, explanation: "Correct. The booking engine displays bookable products and completes direct online reservations." },
    ] },
  ] },
  { id: "housekeeping", name: "Housekeeping", kicker: "Room readiness", icon: "Sparkles", color: "#36a874", character: "sofia", requiredXp: 1050, description: "Master room status, priorities, linen and the front office handshake.", position: { x: 30, y: 19 }, lessons: [
    { id: "status", slug: "room-status", title: "Read the room status", summary: "Dirty, clean, inspected, OOO and OOS explained.", duration: 8, xp: 130, blocks: [
      { type: "dialogue", character: "sofia", text: "A room is not ready for a guest simply because it looks clean. Its status must be communicated and verified." },
      { type: "concept", eyebrow: "Shared truth", title: "Status coordinates the operation", body: "Room statuses tell Front Office and Housekeeping whether a room is occupied, dirty, clean, inspected, out of order or temporarily out of service." },
      { type: "question", prompt: "What does OOO normally mean?", choices: ["Out of Order", "Only One Occupant", "Occupied on Option"], correct: 0, explanation: "Correct. Out of Order removes a room from sellable inventory because a significant issue prevents its use." },
    ] },
    { id: "priority", slug: "housekeeping-priorities", title: "Set daily priorities", summary: "Coordinate arrivals, departures and stay-over service.", duration: 8, xp: 120, blocks: [
      { type: "dialogue", character: "sofia", text: "Cleaning every room well matters. Cleaning the right rooms in the right order matters too." },
      { type: "concept", eyebrow: "Operational flow", title: "Priorities follow guest need", body: "Early arrivals, VIPs, departures and room moves influence the sequence of work. Live communication with Front Office prevents avoidable waits." },
      { type: "question", prompt: "Which room would usually receive urgent priority?", choices: ["A vacant room with an early-arriving guest waiting", "A stay-over guest who requested late service", "A room already inspected"], correct: 0, explanation: "Correct. Preparing the room for a guest who is already waiting usually has immediate operational impact." },
    ] },
  ] },
  { id: "finance", name: "Finance Suite", kicker: "Hotel accounting", icon: "Landmark", color: "#d7952a", character: "michael", requiredXp: 1300, description: "Understand folios, ledgers, deposits, revenue recognition and night audit.", position: { x: 69, y: 15 }, lessons: [
    { id: "folio", slug: "folios-and-ledgers", title: "Folios & ledgers", summary: "See where guest charges and company balances live.", duration: 9, xp: 130, blocks: [
      { type: "dialogue", character: "michael", text: "A reservation tells us what may happen. A folio records the financial activity that actually happens." },
      { type: "concept", eyebrow: "Financial records", title: "Charges need a home", body: "The guest folio itemises charges and payments. Guest ledger balances relate to in-house guests, while city ledger balances are transferred for later settlement." },
      { type: "question", prompt: "Where would a guest normally see room, breakfast and parking charges together?", choices: ["On the folio", "In the rate ladder", "On the room status board"], correct: 0, explanation: "Correct. The folio groups the guest's posted charges, credits and payments." },
    ] },
    { id: "cash", slug: "revenue-versus-cash", title: "Revenue is not cash", summary: "Understand deposits, settlement and night audit.", duration: 9, xp: 120, blocks: [
      { type: "dialogue", character: "michael", text: "Receiving money and earning revenue are related, but they are not always the same event." },
      { type: "concept", eyebrow: "Recognition", title: "Timing matters", body: "A deposit can be received before the stay, while room revenue is recognised as the service is delivered. Night audit closes the hotel day and posts recurring charges." },
      { type: "question", prompt: "Is an advance deposit automatically room revenue on the day it is received?", choices: ["Always", "Not necessarily", "Only for OTA bookings"], correct: 1, explanation: "Correct. It is generally held as a liability until the hotel delivers the stay or applicable conditions determine otherwise." },
    ] },
  ] },
  { id: "events", name: "Events & Banqueting", kicker: "Meetings and celebrations", icon: "CalendarDays", color: "#c05a9d", character: "olivia", requiredXp: 1550, description: "Follow an event from enquiry and contract to BEO, service and final billing.", position: { x: 14, y: 9 }, lessons: [
    { id: "event-life", slug: "event-lifecycle", title: "The event lifecycle", summary: "From first enquiry to final follow-up.", duration: 9, xp: 125, blocks: [
      { type: "dialogue", character: "olivia", text: "A successful event begins long before guests enter the function room. Every promise must travel from Sales to Operations." },
      { type: "concept", eyebrow: "End-to-end journey", title: "One event, many handoffs", body: "The event lifecycle normally covers enquiry, proposal, contract, planning, operational handover, delivery, billing and follow-up. Clear ownership at every stage prevents missed promises." },
      { type: "question", prompt: "What usually happens after a client accepts the proposal and signs the agreement?", choices: ["Operational planning and detailed coordination", "The event is automatically completed", "The bedrooms are removed from the PMS"], correct: 0, explanation: "Correct. The confirmed event moves into detailed planning, where timings, layouts, menus, equipment and responsibilities are agreed." },
    ] },
    { id: "beo", slug: "beo-and-banquet-operations", title: "BEO & banquet operations", summary: "Turn a sales promise into an executable event plan.", duration: 10, xp: 125, blocks: [
      { type: "dialogue", character: "olivia", text: "The banquet team cannot work from a vague promise. They need one reliable operational document." },
      { type: "concept", eyebrow: "Banquet Event Order", title: "The BEO is the operational blueprint", body: "A BEO records the event date, spaces, timings, guest counts, room setup, menus, beverages, audiovisual needs, billing instructions and special requirements." },
      { type: "question", prompt: "Why is a final guaranteed guest count important?", choices: ["It determines preparation, staffing and charging commitments", "It replaces the event contract", "It controls the hotel's room rate"], correct: 0, explanation: "Correct. The guarantee guides purchasing, production, setup and staffing, and often establishes the minimum billable quantity." },
    ] },
  ] },
  { id: "food-beverage", name: "Food & Beverage", kicker: "Restaurants, bars and service", icon: "Utensils", color: "#b56b32", character: "alex", requiredXp: 1800, description: "Understand hotel outlets, service models, F&B revenue and food-cost fundamentals.", position: { x: 88, y: 9 }, lessons: [
    { id: "outlets", slug: "food-and-beverage-outlets", title: "F&B outlets & service models", summary: "Breakfast, restaurants, bars, room service and banquets.", duration: 9, xp: 125, blocks: [
      { type: "dialogue", character: "alex", text: "Food and Beverage is not one product. Breakfast, a cocktail bar, room service and a wedding banquet each operate differently." },
      { type: "concept", eyebrow: "Outlet strategy", title: "Every outlet serves a purpose", body: "Hotel F&B may include breakfast, restaurants, bars, minibars, room service, banquets and outside catering. Each outlet has its own demand pattern, service style, staffing needs and profitability." },
      { type: "question", prompt: "Which F&B operation is most directly linked to Events & Banqueting?", choices: ["Banquet service", "Minibar replenishment", "Grab-and-go retail only"], correct: 0, explanation: "Correct. Banquet service delivers the planned food, beverage and service sequence for meetings and social events." },
    ] },
    { id: "fb-economics", slug: "food-cost-and-fb-revenue", title: "Food cost & F&B revenue", summary: "Read the commercial logic behind the menu.", duration: 10, xp: 125, blocks: [
      { type: "dialogue", character: "alex", text: "A popular dish is not automatically a profitable dish. Selling price, ingredient cost, waste and labour all matter." },
      { type: "concept", eyebrow: "F&B economics", title: "Revenue is only half the story", body: "Hotels monitor average check, covers, outlet revenue, food cost percentage, beverage cost, waste and labour. Menu engineering considers both popularity and contribution margin." },
      { type: "question", prompt: "If ingredient costs rise while menu prices stay unchanged, what normally happens to food cost percentage?", choices: ["It increases", "It decreases", "It is unaffected"], correct: 0, explanation: "Correct. Higher ingredient cost against the same selling price increases the food cost percentage and reduces contribution." },
    ] },
  ] },
];

export const badges = [
  { id: "first-shift", name: "First Shift", description: "Complete your first lesson", icon: "Bell", earned: true },
  { id: "rate-reader", name: "Rate Reader", description: "Finish BAR & derived rates", icon: "BadgeEuro", earned: true },
  { id: "perfect-stay", name: "Perfect Stay", description: "Answer a lesson without mistakes", icon: "Sparkles", earned: false },
  { id: "hotel-polyglot", name: "Hotel Polyglot", description: "Learn in two languages", icon: "Languages", earned: false },
];

export function getDepartments(locale: Locale = "en"): Department[] {
  if (locale !== "hr") return departments;
  return departments.map((department) => {
    const translatedDepartment = hrDepartments[department.id];
    return {
      ...department,
      ...(translatedDepartment ?? {}),
      lessons: department.lessons.map((lesson) => {
        const translated = hrLessons[lesson.slug];
        if (!translated) return lesson;
        return {
          ...lesson,
          title: translated.title,
          summary: translated.summary,
          blocks: lesson.blocks.map((block, index) => ({ ...block, ...(translated.blocks[index] ?? {}) })) as typeof lesson.blocks,
        };
      }),
    };
  });
}

export function getLesson(slug: string, locale: Locale = "en") {
  for (const department of getDepartments(locale)) {
    const lesson = department.lessons.find((item) => item.slug === slug);
    if (lesson) return { lesson, department };
  }
}

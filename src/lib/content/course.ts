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
  { id: "sales", name: "Sales Lounge", kicker: "Business mix", icon: "Users", color: "#e45d79", character: "olivia", requiredXp: 580, description: "Balance leisure, corporate, groups, MICE, wholesale and direct demand.", position: { x: 22, y: 42 }, lessons: [] },
  { id: "distribution", name: "Distribution Hub", kicker: "Hotel technology", icon: "Network", color: "#1f9d8a", character: "david", requiredXp: 800, description: "Follow rates and reservations through PMS, CRS, booking engine and channel manager.", position: { x: 77, y: 39 }, lessons: [] },
  { id: "housekeeping", name: "Housekeeping", kicker: "Room readiness", icon: "Sparkles", color: "#36a874", character: "sofia", requiredXp: 1050, description: "Master room status, priorities, linen and the front office handshake.", position: { x: 30, y: 19 }, lessons: [] },
  { id: "finance", name: "Finance Suite", kicker: "Hotel accounting", icon: "Landmark", color: "#d7952a", character: "michael", requiredXp: 1300, description: "Understand folios, ledgers, deposits, revenue recognition and night audit.", position: { x: 69, y: 15 }, lessons: [] },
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

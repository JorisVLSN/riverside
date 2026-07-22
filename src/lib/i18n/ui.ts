import type { Locale } from "./config";

const en = {
  map: "Hotel map", progress: "My progress", badges: "Badges", certificate: "Certificate",
  streak: "day streak", rank: "Revenue Rookie", rankNote: "XP until your next rank",
  journey: "Your learning journey", hero: "Clock in. Explore the hotel. Learn by doing.",
  heroBody: "Each department brings new people, language and decisions. Complete missions to unlock the whole hotel.",
  currentRank: "Current rank", completion: "Hotel completion", welcome: "Welcome back",
  dashboard: "Your learner dashboard", nextShift: "Your next shift in Revenue is ready.",
  account: "Your account", profileTitle: "Profile & preferences", profileBody: "Choose how your name appears throughout Riverside Hotel Academy.",
  displayName: "Display name", language: "Course language", save: "Save profile", saving: "Saving…", signOut: "Sign out", saved: "Profile saved.",
};
const hr: Record<keyof typeof en, string> = {
  map: "Karta hotela", progress: "Moj napredak", badges: "Značke", certificate: "Certifikat",
  streak: "dana u nizu", rank: "Početnik u upravljanju prihodima", rankNote: "XP do sljedeće razine",
  journey: "Tvoj put učenja", hero: "Prijavi se. Istraži hotel. Uči kroz praksu.",
  heroBody: "Svaki odjel donosi nove ljude, pojmove i odluke. Dovrši zadatke kako bi otključao cijeli hotel.",
  currentRank: "Trenutačna razina", completion: "Dovršenost hotela", welcome: "Dobrodošli natrag",
  dashboard: "Tvoja nadzorna ploča", nextShift: "Tvoj sljedeći zadatak u odjelu prihoda je spreman.",
  account: "Tvoj račun", profileTitle: "Profil i postavke", profileBody: "Odaberi kako će se tvoje ime prikazivati u Riverside Hotel Academy.",
  displayName: "Ime za prikaz", language: "Jezik tečaja", save: "Spremi profil", saving: "Spremanje…", signOut: "Odjava", saved: "Profil je spremljen.",
};
export type UiCopy = Record<keyof typeof en, string>;
export function ui(locale: Locale): UiCopy { return locale === "hr" ? hr : en; }

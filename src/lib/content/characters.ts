import type { CharacterId } from "./types";

export const characters: Record<CharacterId, { name: string; role: string; initials: string; color: string }> = {
  emma: { name: "Emma", role: "Front Office Manager", initials: "EM", color: "bg-sky-500" },
  david: { name: "David", role: "Revenue Manager", initials: "DA", color: "bg-violet-500" },
  sofia: { name: "Sofia", role: "Executive Housekeeper", initials: "SO", color: "bg-emerald-500" },
  michael: { name: "Michael", role: "Financial Controller", initials: "MI", color: "bg-amber-500" },
  olivia: { name: "Olivia", role: "Sales Director", initials: "OL", color: "bg-rose-500" },
  alex: { name: "Alex", role: "General Manager", initials: "AL", color: "bg-orange-500" },
};


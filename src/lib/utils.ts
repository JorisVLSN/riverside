import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function levelFromXp(xp: number) {
  return Math.floor(xp / 500) + 1;
}

export function rankFromXp(xp: number, locale = "en") {
  const level = levelFromXp(xp);
  const names = locale === "hr"
    ? ["Hotelski početnik", "Istraživač operacija", "Hotelski stručnjak", "Stručnjak za hotelske operacije"]
    : ["Hotel Rookie", "Operations Explorer", "Hotel Specialist", "Hotel Operations Expert"];
  const name = names[Math.min(level - 1, names.length - 1)];
  const currentFloor = (level - 1) * 500;
  const nextThreshold = level * 500;
  return { name, level, nextThreshold, xpToNext: nextThreshold - xp, progressPercent: Math.max(0, Math.min(100, ((xp - currentFloor) / 500) * 100)) };
}

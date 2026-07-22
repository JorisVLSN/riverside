import { characters } from "@/lib/content/characters";
import type { CharacterId } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export function CharacterAvatar({ id, size = "md" }: { id: CharacterId; size?: "sm" | "md" | "lg" }) {
  const character = characters[id];
  return <div className={cn("grid shrink-0 place-items-center rounded-full border-4 border-white font-black text-white shadow-md", character.color, size === "sm" && "h-9 w-9 border-2 text-[10px]", size === "md" && "h-12 w-12 text-xs", size === "lg" && "h-20 w-20 text-xl")}>{character.initials}</div>;
}


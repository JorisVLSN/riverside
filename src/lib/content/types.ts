export type CharacterId = "emma" | "david" | "sofia" | "michael" | "olivia" | "alex";

export type LessonBlock =
  | { type: "dialogue"; character: CharacterId; text: string }
  | { type: "concept"; eyebrow: string; title: string; body: string }
  | { type: "question"; prompt: string; choices: string[]; correct: number; explanation: string };

export type Lesson = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  duration: number;
  xp: number;
  blocks: LessonBlock[];
};

export type Department = {
  id: string;
  name: string;
  kicker: string;
  description: string;
  character: CharacterId;
  icon: string;
  color: string;
  position: { x: number; y: number };
  lessons: Lesson[];
  requiredXp: number;
};


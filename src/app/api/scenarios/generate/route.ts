import { NextResponse } from "next/server";
import { z } from "zod";

const input = z.object({ lessonId: z.string().min(1), learningObjective: z.string().min(10), difficulty: z.enum(["intro", "intermediate", "advanced"]).default("intro"), locale: z.enum(["en","nl","fr","de","hr"]).default("en") });

export async function POST(request: Request) {
  const parsed = input.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid scenario request", details: parsed.error.flatten() }, { status: 400 });
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";
  if (!apiKey) return NextResponse.json({ error: "Gemini is not configured" }, { status: 503 });
  const prompt = `You are an instructional designer for Riverside Hotel Academy. Create one realistic hotel operations scenario in ${parsed.data.locale}. Learning objective: ${parsed.data.learningObjective}. Difficulty: ${parsed.data.difficulty}. Return valid JSON only with title, setup, three decisions, correctDecision (0-2), and explanation. Do not invent hotel policies or legal claims.`;
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.5 } }),
  });
  if (!response.ok) return NextResponse.json({ error: "Gemini could not generate a scenario" }, { status: 502 });
  const payload = await response.json();
  const raw = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) return NextResponse.json({ error: "Gemini returned an empty scenario" }, { status: 502 });
  try { return NextResponse.json({ mode: "gemini", scenario: JSON.parse(raw) }); }
  catch { return NextResponse.json({ error: "Gemini returned invalid JSON" }, { status: 502 }); }
}

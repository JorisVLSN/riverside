import { NextResponse } from "next/server";
import { z } from "zod";

const input = z.object({ lessonId: z.string().min(1), learningObjective: z.string().min(10), difficulty: z.enum(["intro", "intermediate", "advanced"]).default("intro"), locale: z.enum(["en","nl","fr","de"]).default("en") });

export async function POST(request: Request) {
  const parsed = input.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid scenario request", details: parsed.error.flatten() }, { status: 400 });
  if (!process.env.OPENAI_API_KEY) return NextResponse.json({ mode: "template", scenario: { title: "A busy Friday at Riverside", setup: "Demand has risen quickly and only three rooms remain.", decisions: ["Review the current BAR", "Check channel availability", "Protect high-value inventory"] } });
  return NextResponse.json({ mode: "ai-ready", message: "Provider adapter can be enabled with the approved model and content guardrails." }, { status: 501 });
}


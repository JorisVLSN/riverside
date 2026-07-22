import { NextResponse } from "next/server";
import { getLearnerProgress } from "@/lib/progress/repository";
export async function GET(){try{return NextResponse.json(await getLearnerProgress());}catch{return NextResponse.json({error:"Service not configured"},{status:503});}}

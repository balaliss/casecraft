import { NextResponse } from "next/server";
import { analyzeRepo } from "@/lib/github";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.url || typeof body.url !== "string") {
    return NextResponse.json({ error: "Missing GitHub URL" }, { status: 400 });
  }

  try {
    const analysis = await analyzeRepo(body.url, process.env.GITHUB_TOKEN);
    return NextResponse.json(analysis);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Analysis failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { xai } from "@ai-sdk/xai";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { parsePrefs, PREFS_COOKIE } from "@/lib/prefs";
import { tutorSystemPrompt } from "@/lib/tutor-prompt";
import { isUnlocked, UNLOCK_COOKIE } from "@/lib/unlock";

export async function POST(request: Request) {
  const jar = await cookies();
  if (!isUnlocked(jar.get(UNLOCK_COOKIE)?.value)) {
    return NextResponse.json({ error: "Payment required" }, { status: 402 });
  }

  if (!process.env.XAI_API_KEY) {
    return NextResponse.json({ error: "XAI_API_KEY is not set" }, { status: 500 });
  }

  const body = (await request.json().catch(() => null)) as { messages?: UIMessage[] } | null;
  if (!body?.messages) {
    return NextResponse.json({ error: "Missing messages." }, { status: 400 });
  }

  const prefs = parsePrefs(jar.get(PREFS_COOKIE)?.value);
  const result = streamText({
    model: xai(process.env.XAI_MODEL || "grok-4.7"),
    system: tutorSystemPrompt(prefs),
    messages: await convertToModelMessages(body.messages),
    maxOutputTokens: 500,
  });

  return result.toUIMessageStreamResponse();
}

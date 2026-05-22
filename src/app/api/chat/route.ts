import { NextRequest, NextResponse } from "next/server";
import { getChatProvider, type ChatMessage } from "@/lib/chat/provider";
import { z } from "zod";

// Simple rate limiter
const rateMap = new Map<string, { count: number; resetAt: number }>();
function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateMap.set(key, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 20) return true;
  entry.count += 1;
  return false;
}

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(2000),
      })
    )
    .min(1)
    .max(20),
});

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Troppe richieste. Attendi un momento." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body non valido" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dati non validi" }, { status: 400 });
  }

  try {
    const provider = getChatProvider();
    const result = await provider.send(parsed.data.messages as ChatMessage[], {
      signal: request.signal,
    });
    return NextResponse.json({ reply: result.reply });
  } catch (err) {
    console.error("Chat provider error:", err);
    return NextResponse.json(
      { error: "Servizio temporaneamente non disponibile." },
      { status: 503 }
    );
  }
}

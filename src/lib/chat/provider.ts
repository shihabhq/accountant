export type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export interface ChatProvider {
  send(
    messages: ChatMessage[],
    opts?: { signal?: AbortSignal }
  ): Promise<{ reply: string }>;
}

const SYSTEM_PROMPT = `Sei l'assistente virtuale dello studio PraticaMente, di Genny.
Aiuti i visitatori a capire i servizi, a prenotare un appuntamento e a trovare informazioni sul sito.
Non dai mai consulenza fiscale, legale o tributaria specifica: se la domanda è tecnica, inviti gentilmente a prenotare una consulenza.
Rispondi in italiano, in modo cortese, breve e chiaro. Massimo 4-5 frasi.
Se non sai qualcosa, dillo onestamente e proponi di scrivere una mail o prenotare.`;

class OpenAIStyleProvider implements ChatProvider {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(apiKey: string, baseUrl: string) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  async send(
    messages: ChatMessage[],
    opts?: { signal?: AbortSignal }
  ): Promise<{ reply: string }> {
    const allMessages: ChatMessage[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages,
    ];

    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: allMessages,
        max_tokens: 400,
      }),
      signal: opts?.signal,
    });

    if (!res.ok) {
      throw new Error(`Chat provider error: ${res.status}`);
    }

    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content ?? "";
    return { reply };
  }
}

export function getChatProvider(): ChatProvider {
  const apiKey = process.env.CHAT_API_KEY ?? "";
  const baseUrl =
    process.env.CHAT_PROVIDER_URL ?? "https://api.openai.com/v1";
  return new OpenAIStyleProvider(apiKey, baseUrl);
}

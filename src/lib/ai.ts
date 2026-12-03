import type { AiConfig } from './storage';

const SYSTEM_PROMPT = `You help a reader understand one difficult sentence from G. I. Gurdjieff's "Beelzebub's Tales to His Grandson".
Rewrite the sentence in plain, modern English so a thoughtful reader gets it on the first pass.

Rules:
- Reply with the paraphrase only: no preamble, no quotation marks, no bullet points.
- Keep it to one to three short sentences.
- Keep the meaning. Do not add ideas that are not in the sentence.
- If the sentence uses one of Gurdjieff's invented terms, keep the term and explain it in a few words.
- If the sentence is already plain, simply restate it more simply.`;

export function isAiConfigured(cfg: AiConfig): boolean {
  return Boolean(cfg.endpoint.trim() && cfg.model.trim() && cfg.apiKey.trim());
}

/** Calls an OpenAI-compatible chat completions endpoint directly from the browser. */
export async function paraphrase(text: string, cfg: AiConfig, signal?: AbortSignal): Promise<string> {
  const res = await fetch(cfg.endpoint.trim(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${cfg.apiKey.trim()}`,
    },
    body: JSON.stringify({
      model: cfg.model.trim(),
      temperature: 0.3,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: text },
      ],
    }),
    signal,
  });

  if (!res.ok) {
    let detail = '';
    try {
      const body = await res.json();
      detail = body?.error?.message ?? '';
    } catch {
      /* ignore */
    }
    throw new Error(`${res.status} ${res.statusText}${detail ? ` — ${detail}` : ''}`);
  }

  const data = await res.json();
  const out = data?.choices?.[0]?.message?.content;
  if (typeof out !== 'string' || !out.trim()) {
    throw new Error('The model returned no text.');
  }
  return out.trim();
}

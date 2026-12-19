// generate-cards: students upload notes and get flashcards back, made by the AI
// you chose in Settings. The API key stays on the server: this function reads it
// from the secrets table with the service key, which students never see.
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const fail = (error: string, status = 400) => json({ error }, status);

/** The project's key, whichever key system it uses: the older single key, or the newer keys list. */
function projectKey(legacy: string, list: string): string {
  const old = Deno.env.get(legacy);
  if (old) return old;
  const raw = Deno.env.get(list) ?? "";
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === "string") return parsed;
    const values = Object.values(parsed ?? {}).filter((v): v is string => typeof v === "string");
    return (parsed as Record<string, string>)?.default ?? values[0] ?? "";
  } catch {
    return raw;
  }
}

const MAX_TEXT = 120_000; // characters of notes
const MAX_PDF = 4 * 1024 * 1024; // bytes

type Agent = { name: string; service: string; model: string };

async function askModel(agent: Agent, key: string, prompt: string, pdf?: string): Promise<string> {
  let url: string;
  let headers: Record<string, string> = { "content-type": "application/json" };
  let body: unknown;
  if (agent.service === "anthropic") {
    url = "https://api.anthropic.com/v1/messages";
    headers = { ...headers, "x-api-key": key, "anthropic-version": "2023-06-01" };
    const content = pdf ? [{ type: "document", source: { type: "base64", media_type: "application/pdf", data: pdf } }, { type: "text", text: prompt }] : prompt;
    body = { model: agent.model, max_tokens: 8000, messages: [{ role: "user", content }] };
  } else if (agent.service === "gemini") {
    url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(agent.model)}:generateContent`;
    headers = { ...headers, "x-goog-api-key": key };
    const parts = pdf ? [{ inline_data: { mime_type: "application/pdf", data: pdf } }, { text: prompt }] : [{ text: prompt }];
    body = { contents: [{ role: "user", parts }], generationConfig: { maxOutputTokens: 8000 } };
  } else {
    url = agent.service === "openai" ? "https://api.openai.com/v1/chat/completions" : "https://openrouter.ai/api/v1/chat/completions";
    headers = { ...headers, authorization: `Bearer ${key}` };
    const content = pdf ? [{ type: "file", file: { filename: "notes.pdf", file_data: `data:application/pdf;base64,${pdf}` } }, { type: "text", text: prompt }] : prompt;
    body = { model: agent.model, messages: [{ role: "user", content }] };
  }
  const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(body) });
  const reply = await res.json().catch(() => null);
  if (!res.ok) {
    const err = reply?.error;
    throw new Error((err && (err.message || err.status)) || (typeof err === "string" ? err : `The AI service answered with HTTP ${res.status}`));
  }
  if (agent.service === "anthropic") return (reply.content ?? []).filter((b: { type: string }) => b.type === "text").map((b: { text: string }) => b.text).join("");
  if (agent.service === "gemini") return (reply.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("");
  const msg = reply.choices?.[0]?.message;
  return msg ? (typeof msg.content === "string" ? msg.content : (msg.content ?? []).map((p: { text?: string }) => p.text ?? "").join("")) : "";
}

type Card = { front: string; back: string; quote?: string; page?: number; box?: [number, number, number, number] };

// Each card says where it comes from, so the student's page can highlight it in the notes.
const TEXT_RULE = "In every card, right after </back>, add <source>the sentence from the notes this card comes from, copied word for word</source>.";
const PDF_RULE =
  'In every card, right after </back>, add <source page="P" box="TOP LEFT BOTTOM RIGHT">the words from the notes this card comes from, copied exactly as written</source>. ' +
  "P is the page number (1 is the first page). The box marks where those words are on that page, as whole numbers from 0 to 1000: TOP and BOTTOM measured down from the top edge, LEFT and RIGHT across from the left edge. Make the box cover just those lines.";

/** The prompt from Settings with {n}, {topic} and {notes} filled in, and the source rule put just before the notes. */
function fillPrompt(prompt: string, n: number, topic: string, notes: string, rule: string) {
  const lines = prompt.replace(/\{n\}/g, () => String(n)).replace(/\{topic\}/g, () => topic).split("\n");
  let at = lines.findIndex((l) => l.includes("{notes}"));
  if (at < 0) at = lines.length;
  else if (lines[at].trim() === "{notes}" && at > 0 && lines[at - 1].trim().endsWith(":")) at -= 1;
  lines.splice(at, 0, rule, "");
  return lines.join("\n").replace(/\{notes\}/g, () => notes);
}

function parseCards(out: string): Card[] {
  const cards: Card[] = [];
  const re = /<card>\s*<front>([\s\S]*?)<\/front>\s*<back>([\s\S]*?)<\/back>\s*(?:<source([^>]*)>([\s\S]*?)<\/source>\s*)?<\/card>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(out)) !== null) {
    if (!m[1].trim() || !m[2].trim()) continue;
    const card: Card = { front: m[1].trim(), back: m[2].trim() };
    const quote = (m[4] ?? "").replace(/\s+/g, " ").trim().replace(/^["“]|["”]$/g, "");
    if (quote) card.quote = quote.slice(0, 600);
    const attrs = m[3] ?? "";
    const page = Number(/page\s*=\s*["']?(\d+)/i.exec(attrs)?.[1]);
    if (page >= 1 && page <= 500) card.page = page;
    const nums = (/box\s*=\s*["']([^"']*)["']/i.exec(attrs)?.[1] ?? "").match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
    if (nums.length === 4) {
      const [t, l, b, r] = nums.map((v) => Math.max(0, Math.min(1000, v)));
      if (b > t && r > l) card.box = [t, l, b, r];
    }
    cards.push(card);
  }
  return cards;
}

// ---- Key points: the student checks them, cards are made to cover them, then gaps are filled.

// What "important in the long run" means; the website's src/lib/studentPrompts.jsx says the same.
const LONG_RUN =
  "Focus on what matters in the long run: the core concepts, definitions, relationships between ideas, and key formulas with when to use them, the things needed to understand later topics. Leave out trivia, one-off numbers, page layout and exact wording.";

const POINTS_PROMPT = [
  "List the key points of these study notes: the ideas, facts, definitions and formulas a student should still remember long after the exam.",
  LONG_RUN,
  "Leave out minor details and examples unless they are the point. Give at most {max} points, the most important first.",
  "Each point is one short sentence in your own words. Write maths in LaTeX between $ signs.",
  "Reply with the points only, one per line, in this format: <point>...</point>",
  "",
  "Notes:",
  "{notes}",
].join("\n");

function parsePoints(out: string): string[] {
  return [...out.matchAll(/<point[^>]*>([\s\S]*?)<\/point>/g)].map((m) => m[1].replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
}

function cardsPrompt(topic: string, points: string[], notes: string, rule: string, onePerPoint: boolean) {
  return [
    onePerPoint
      ? `Write one flashcard for each key point below, about "${topic}", based only on the notes. Reply with exactly one card per point, in the same order as the points.`
      : `Write flashcards about "${topic}" that together cover every key point below, based only on the notes. Write at least one card for each point, and two or three when a point has several parts.`,
    "Ask about understanding that lasts: why and how, what a term means, how ideas connect, when a formula applies. Do not ask about trivia or exact wording.",
    "Each card tests one idea. The question makes sense on its own. The answer is short and supported by the notes.",
    "Write maths in LaTeX between $ signs.",
    "Reply with the cards only, in this format: <card><front>question</front><back>answer</back><source>...</source></card>",
    rule,
    "",
    "Key points:",
    ...points.map((p, i) => `${i + 1}. ${p}`),
    "",
    "Notes:",
    notes,
  ].join("\n");
}

function coveragePrompt(points: string[], cards: { front: string; back: string }[]) {
  return [
    "Below are the key points of some study notes, and some flashcards made from the notes.",
    "For each key point, list the flashcards that test it. A flashcard tests a point when answering it needs that point.",
    'Reply with one line for every key point, in the same order, in this format: <point n="1">2, 5</point>, or <point n="1">none</point> when no flashcard tests it.',
    "",
    "Key points:",
    ...points.map((p, i) => `${i + 1}. ${p}`),
    "",
    "Flashcards:",
    ...cards.map((c, i) => `${i + 1}. Q: ${c.front.replace(/\s+/g, " ")} A: ${c.back.replace(/\s+/g, " ")}`),
  ].join("\n");
}

function parseCoverage(out: string, points: number, cards: number): number[][] {
  const result: number[][] = Array.from({ length: points }, () => []);
  for (const m of out.matchAll(/<point\s+n="?(\d+)"?\s*>([\s\S]*?)<\/point>/g)) {
    const i = Number(m[1]) - 1;
    if (i < 0 || i >= points) continue;
    result[i] = [...new Set((m[2].match(/\d+/g) ?? []).map((n) => Number(n) - 1).filter((n) => n >= 0 && n < cards))];
  }
  return result;
}

const cleanPoints = (v: unknown) => (Array.isArray(v) ? v : []).map((p) => String(p ?? "").replace(/\s+/g, " ").trim().slice(0, 400)).filter(Boolean).slice(0, 40);
const cleanCards = (v: unknown): Card[] =>
  (Array.isArray(v) ? v : []).slice(0, 120).flatMap((c) => {
    const front = String(c?.front ?? "").trim().slice(0, 2000);
    const back = String(c?.back ?? "").trim().slice(0, 4000);
    if (!front || !back) return [];
    const card: Card = { front, back };
    if (typeof c.quote === "string" && c.quote.trim()) card.quote = c.quote.trim().slice(0, 600);
    if (Number.isInteger(c.page) && c.page >= 1 && c.page <= 500) card.page = c.page;
    if (Array.isArray(c.box) && c.box.length === 4 && c.box.every((x: unknown) => typeof x === "number")) card.box = c.box.map((x: number) => Math.max(0, Math.min(1000, x))) as Card["box"];
    return [card];
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const db = createClient(Deno.env.get("SUPABASE_URL")!, projectKey("SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_SECRET_KEYS"));
  let participant = "";
  let fileName = "";
  let step = "save";
  // One row per AI request ("points", "cards", "check", "fill") and per saved set ("save").
  // Older sites send no action: their single request counts as a saved set.
  const log = (ok: boolean, cards: number, error = "") =>
    db.from("student_generations").insert({ participant_id: participant || "unknown", file_name: fileName.slice(0, 200), ok, cards, error: error.slice(0, 500), step });
  try {
    const body = await req.json();
    participant = String(body.participant ?? "").trim().toUpperCase();
    const action = String(body.action ?? "");
    if (action === "delete") {
      if (!/^[A-Z0-9_-]{4,24}$/.test(participant)) return fail("Missing student ID.");
      const { data: deck } = await db.from("student_decks").select("id, kind, notes").eq("id", String(body.id ?? "")).eq("participant_id", participant).maybeSingle();
      if (!deck) return fail("This set was not found.", 404);
      if (deck.kind === "pdf" && deck.notes) await db.storage.from("student-notes").remove([deck.notes]);
      await db.from("student_decks").delete().eq("id", deck.id);
      return json({ deleted: true });
    }
    step = ["points", "cards", "check", "fill", "save"].includes(action) ? action : "save";
    fileName = String(body.fileName ?? "notes");
    const text = typeof body.text === "string" ? body.text : "";
    const pdf = typeof body.pdf === "string" ? body.pdf : "";
    if (!/^[A-Z0-9_-]{4,24}$/.test(participant)) return fail("Missing student ID. Reload the page and try again.");
    if (action !== "check") {
      if (!text.trim() && !pdf) return fail("Upload your notes first.");
      if (text.length > MAX_TEXT) return fail("These notes are too long. Upload a shorter part (about 20,000 words at most).");
      if (pdf && pdf.length > (MAX_PDF * 4) / 3 + 8) return fail("This PDF is larger than 4 MB. Upload a smaller one.");
      if (!pdf && text.trim().length < 200) return fail("These notes are too short to make flashcards from.");
    }

    const { data: rows } = await db.from("settings").select("key, value");
    const set = Object.fromEntries((rows ?? []).map((r: { key: string; value: string }) => [r.key, r.value]));
    if ((set.student_cards ?? "yes") !== "yes") return fail("Making flashcards is switched off at the moment.", 403);

    // Limits: saved sets per student and for everyone, and AI requests per student (so unsaved tries can't run up costs).
    const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    const limit = Number(set.student_daily_limit ?? 5);
    const mine = await db.from("student_generations").select("id", { count: "exact", head: true }).eq("participant_id", participant).eq("ok", true).eq("step", "save").gte("created_at", since);
    if (mine.error) throw mine.error;
    if ((mine.count ?? 0) >= limit) return fail("You have reached today's limit. Try again tomorrow.", 429);
    const all = await db.from("student_generations").select("id", { count: "exact", head: true }).eq("ok", true).eq("step", "save").gte("created_at", since);
    if ((all.count ?? 0) >= Number(set.student_daily_total ?? 200)) return fail("Today's limit for everyone has been reached. Try again tomorrow.", 429);
    const calls = await db.from("student_generations").select("id", { count: "exact", head: true }).eq("participant_id", participant).neq("step", "save").gte("created_at", since);
    if (step !== "save" && (calls.count ?? 0) >= limit * 10) return fail("You have reached today's limit. Try again tomorrow.", 429);

    const topic = fileName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    const notesForPrompt = pdf ? "(the attached PDF)" : text;
    const rule = pdf ? PDF_RULE : TEXT_RULE;

    // Save: keep the set with its notes and key points, so the student can come back to it.
    if (action === "save") {
      const cards = cleanCards(body.cards);
      if (!cards.length) return fail("There are no flashcards to save.");
      const points = (Array.isArray(body.points) ? body.points : []).slice(0, 40).map((p: { text?: unknown; cards?: unknown; added?: unknown }) => ({
        text: String(p?.text ?? "").trim().slice(0, 400),
        cards: (Array.isArray(p?.cards) ? p.cards : []).filter((n: unknown) => Number.isInteger(n) && (n as number) >= 0 && (n as number) < cards.length),
        ...(p?.added ? { added: true } : {}),
      })).filter((p: { text: string }) => p.text);
      let notes = text;
      if (pdf) {
        const path = `${participant}/${crypto.randomUUID()}.pdf`;
        const bytes = Uint8Array.from(atob(pdf), (c) => c.charCodeAt(0));
        const up = await db.storage.from("student-notes").upload(path, bytes, { contentType: "application/pdf" });
        if (up.error) throw up.error;
        notes = path;
      }
      const saved = await db.from("student_decks").insert({ participant_id: participant, file_name: fileName.slice(0, 200), kind: pdf ? "pdf" : "text", notes, cards, points }).select("id").single();
      if (saved.error) throw saved.error;
      await log(true, cards.length);
      return json({ deckId: saved.data.id });
    }

    const { data: agent } = await db.from("agents").select("name, service, model").eq("name", set.student_agent ?? "").maybeSingle();
    if (!agent || agent.service === "manual" || !agent.model) return fail("Making flashcards is not set up yet. Please tell the research team.", 503);
    const { data: secret } = await db.from("secrets").select("api_key").eq("service", agent.service).maybeSingle();
    if (!secret?.api_key) return fail("Making flashcards is not set up yet. Please tell the research team.", 503);
    const n = Math.max(1, Math.min(30, Number(set.student_cards_n ?? 10) || 10));
    const ask = async <T>(prompt: string, attach: boolean, read: (out: string) => T, count: (x: T) => number, what: string): Promise<Response> => {
      try {
        const result = read(await askModel(agent, secret.api_key, prompt, attach && pdf ? pdf : undefined));
        if (!count(result)) {
          await log(false, 0, `no ${what} in reply`);
          return fail(`No ${what} came back. Please try again.`, 502);
        }
        await log(true, count(result));
        return json({ [what]: result });
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        await log(false, 0, msg);
        return fail(`The AI could not answer right now (${msg}).`, 502);
      }
    };

    if (action === "points") return await ask(POINTS_PROMPT.replace("{max}", String(n)).replace("{notes}", () => notesForPrompt), true, (o) => parsePoints(o).slice(0, n), (p) => p.length, "points");
    if (action === "cards" || action === "fill") {
      const points = cleanPoints(body.points);
      if (!points.length) return fail("Choose at least one key point.");
      return await ask(cardsPrompt(topic, points, notesForPrompt, rule, action === "fill"), true, (o) => parseCards(o).slice(0, action === "fill" ? points.length : 90), (c) => c.length, "cards");
    }
    if (action === "check") {
      const points = cleanPoints(body.points);
      const cards = cleanCards(body.cards);
      if (!points.length || !cards.length) return fail("Nothing to check.");
      return await ask(coveragePrompt(points, cards), false, (o) => parseCoverage(o, points.length, cards.length), (c) => c.length, "coverage");
    }

    // No action: older sites ask for a fixed number of cards in one request.
    const prompt = fillPrompt(
      String(set.prompt || "Write {n} flashcards about \"{topic}\" from these notes. Reply as <card><front>question</front><back>answer</back></card>.\n\nNotes:\n{notes}"),
      n,
      topic,
      notesForPrompt,
      rule,
    );
    let cards: Card[];
    try {
      cards = parseCards(await askModel(agent, secret.api_key, prompt, pdf || undefined));
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      await log(false, 0, msg);
      return fail(`Flashcards could not be made right now (${msg}).`, 502);
    }
    if (!cards.length) {
      await log(false, 0, "no cards in reply");
      return fail("No flashcards came back. Please try again.", 502);
    }
    await log(true, cards.length);
    let deckId: string | null = null;
    try {
      let notes = text;
      if (pdf) {
        const path = `${participant}/${crypto.randomUUID()}.pdf`;
        const bytes = Uint8Array.from(atob(pdf), (c) => c.charCodeAt(0));
        const up = await db.storage.from("student-notes").upload(path, bytes, { contentType: "application/pdf" });
        if (up.error) throw up.error;
        notes = path;
      }
      const saved = await db.from("student_decks").insert({ participant_id: participant, file_name: fileName.slice(0, 200), kind: pdf ? "pdf" : "text", notes, cards }).select("id").single();
      if (saved.error) throw saved.error;
      deckId = saved.data.id;
    } catch (e) {
      console.error("could not save the set", e);
    }
    return json({ cards, deckId });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    await log(false, 0, msg).catch(() => undefined);
    return fail(`Something went wrong (${msg}).`, 500);
  }
});

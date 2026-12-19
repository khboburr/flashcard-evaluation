// fetch-url: lets signed-in researchers download note pages and PDFs from sites
// that block requests from the browser (MIT OpenCourseWare, most student sites).
// Only accounts in the admins table can use it.
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const MAX_BYTES = 30 * 1024 * 1024;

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


function toBase64(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, projectKey("SUPABASE_ANON_KEY", "SUPABASE_PUBLISHABLE_KEYS"), {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    });
    const { data: isAdmin } = await supabase.rpc("is_admin");
    if (isAdmin !== true) return json({ error: "Only researcher accounts can use this." }, 403);

    const { url } = await req.json();
    let target: URL;
    try {
      target = new URL(String(url));
    } catch {
      return json({ error: "That is not a web address." }, 400);
    }
    if (!/^https?:$/.test(target.protocol) || /^(localhost|127\.|10\.|192\.168\.|169\.254\.|0\.|\[)/i.test(target.hostname)) {
      return json({ error: "Only public http(s) addresses can be fetched." }, 400);
    }
    const res = await fetch(target, { redirect: "follow", headers: { "User-Agent": "FlashcardEvaluation/1.0 (research; notes collector)" } });
    if (!res.ok) return json({ error: `HTTP ${res.status} for ${target}` }, 502);
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.length > MAX_BYTES) return json({ error: "The file is larger than 30 MB." }, 413);
    return json({ contentType: res.headers.get("content-type") ?? "", finalUrl: res.url, base64: toBase64(bytes) });
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : String(e) }, 500);
  }
});

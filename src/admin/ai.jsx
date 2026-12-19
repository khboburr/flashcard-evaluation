const S = /^\s*(?:[-*+•·▪●◦]|\d+[.)])\s+/;
const g = /^\s*\|.*\|\s*$/;
const T = /^#{1,4}\s/;
function R(e, o) {
    return e.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)/g).map((n, t)=>{
        if (t % 2) {
            return n;
        }
        return o(n);
    }).join("");
}
function w(e) {
    let o = e.replace(/\r\n?/g, `
`).trim();
    o = o.replace(/^```(?:markdown|md)?\s*\n([\s\S]*?)\n```$/i, "$1");
    o = o.replace(/\\\[\s*([\s\S]+?)\s*\\\]/g, (a, l)=>`
$$${l}$$
`).replace(/\\\((.+?)\\\)/g, (a, l)=>`$${l.trim()}$`);
    o = o.replace(/^(\s*)[*+•·▪●◦]\s+/gm, "$1- ");
    o = R(o, (a)=>a.replace(/\\([*_#.\-!()[\]{}>`|+])/g, "$1").replace(/<br\s*\/?>/gi, `
`).replace(/&nbsp;/g, " "));
    const n = o.split(`
`);
    const t = [];
    let r = false;
    let c = false;
    const i = (a)=>a.trim() !== "" && !S.test(a) && !g.test(a) && !T.test(a.trim()) && !/^\s/.test(a) && !a.trim().startsWith("$$") && !a.trim().startsWith("```");
    for(let a = 0; a < n.length; a++){
        const l = n[a].replace(/\s+$/, "");
        const p = l.trim();
        if (p.startsWith("```")) {
            r = !r;
        } else if (!r && p.startsWith("$$") && !(p.length > 4 && p.endsWith("$$"))) {
            c = !c;
        }
        t.push(l);
        const h = n[a + 1];
        if (!r && !c && h !== undefined && i(l) && i(h)) {
            t.push("");
        }
        if (!r && !c && h !== undefined && S.test(l) && i(h)) {
            t.push("");
        }
        if (!r && !c && h !== undefined && h.trim() && !g.test(h) && (T.test(p) || g.test(l) && !g.test(h) || p.startsWith("$$") && p.endsWith("$$") && p.length > 2)) {
            t.push("");
        }
    }
    return t.join(`
`).replace(/\n{3,}/g, `

`).trim();
}
const SERVICES = {
    anthropic: {
        label: "Claude (Anthropic)",
        keyUrl: "https://console.anthropic.com/settings/keys",
        example: "claude-sonnet-5-5"
    },
    openai: {
        label: "OpenAI",
        keyUrl: "https://platform.openai.com/api-keys",
        example: "gpt-5"
    },
    gemini: {
        label: "Google Gemini",
        keyUrl: "https://aistudio.google.com/apikey",
        example: "a Flash model ID from AI Studio"
    },
    openrouter: {
        label: "OpenRouter (Llama, Mistral, DeepSeek and more)",
        keyUrl: "https://openrouter.ai/keys",
        example: "meta-llama/llama-3.3-70b-instruct"
    }
};
export const C = [
    "Convert these lecture notes into clean Markdown.",
    "Keep the author's own wording and all of the content: do not summarise, explain, add or leave out material.",
    "Use ## for section headings, - for bullet lists (never * or •), 1. for numbered steps and **bold** for defined terms.",
    "Put a blank line between paragraphs, lists, tables and formulas. Each separate statement or example is its own paragraph or bullet.",
    "Write tables as Markdown tables: | a | b | with a | --- | --- | line under the header.",
    "Write all maths in LaTeX: $...$ inline and $$...$$ on its own line. Never use \\( \\) or \\[ \\], HTML, or backslashes before ordinary characters.",
    "Leave out page numbers, running headers and footers, and website navigation. Where a figure was, write [Figure: its caption].",
    "Start your reply with one line: # <title of these notes>. Reply with the Markdown only."
].join(`
`);
export async function e(e) {
    const o = await new Promise((resolve, reject)=>{
        const fileReader = new FileReader;
        fileReader.onload = ()=>resolve(String(fileReader.result));
        fileReader.onerror = ()=>reject(fileReader.error);
        fileReader.readAsDataURL(new Blob([
            e
        ]));
    });
    return o.slice(o.indexOf(",") + 1);
}
class v extends Error {
}
class E extends Error {
    constructor(){
        super("Stopped.");
    }
}
export async function a(e, o, text, t, r = 8000, c = false, signal) {
    if (e.service === "manual") {
        throw new Error(`${e.name} is a manual agent: add its cards by hand.`);
    }
    if (!o) {
        throw new Error(`No API key for ${SERVICES[e.service].label}. Add it in Settings.`);
    }
    if (!e.model.trim()) {
        throw new Error(`${e.name} has no model name. Add it in Settings.`);
    }
    let a;
    let headers = {
        "content-type": "application/json"
    };
    let p;
    if (e.service === "anthropic") {
        a = "https://api.anthropic.com/v1/messages";
        headers = {
            ...headers,
            "x-api-key": o,
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-direct-browser-access": "true"
        };
        const s = t ? [
            {
                type: "document",
                source: {
                    type: "base64",
                    media_type: "application/pdf",
                    data: t
                }
            },
            {
                type: "text",
                text
            }
        ] : text;
        p = {
            model: e.model,
            max_tokens: r,
            messages: [
                {
                    role: "user",
                    content: s
                }
            ]
        };
    } else if (e.service === "gemini") {
        a = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(e.model)}:generateContent`;
        headers = {
            ...headers,
            "x-goog-api-key": o
        };
        p = {
            contents: [
                {
                    role: "user",
                    parts: t ? [
                        {
                            inline_data: {
                                mime_type: "application/pdf",
                                data: t
                            }
                        },
                        {
                            text
                        }
                    ] : [
                        {
                            text
                        }
                    ]
                }
            ],
            generationConfig: {
                maxOutputTokens: r
            }
        };
    } else {
        a = e.service === "openai" ? "https://api.openai.com/v1/chat/completions" : "https://openrouter.ai/api/v1/chat/completions";
        headers = {
            ...headers,
            authorization: `Bearer ${o}`
        };
        const s = t ? [
            {
                type: "file",
                file: {
                    filename: "notes.pdf",
                    file_data: `data:application/pdf;base64,${t}`
                }
            },
            {
                type: "text",
                text
            }
        ] : text;
        p = {
            model: e.model,
            messages: [
                {
                    role: "user",
                    content: s
                }
            ]
        };
    }
    let h;
    try {
        h = await fetch(a, {
            method: "POST",
            headers,
            body: JSON.stringify(p),
            signal
        });
    } catch  {
        throw signal != null && signal.aborted ? new E : new Error(`Could not reach ${SERVICES[e.service].label}. Check your internet connection.`);
    }
    const d = await h.json().catch(()=>null);
    if (!h.ok) {
        const s = d?.error;
        throw new Error(`${e.name}: ${s && (s.message || s.status) || (typeof s === "string" ? s : `HTTP ${h.status}`)}`);
    }
    let m;
    let f;
    if (e.service === "anthropic") {
        m = (d.content ?? []).filter((s)=>s.type === "text").map((s)=>s.text).join("");
        f = d.stop_reason ?? "";
    } else if (e.service === "gemini") {
        const s = d.candidates?.[0];
        m = (s?.content?.parts ?? []).filter((u)=>!u.thought).map((u)=>u.text ?? "").join("");
        f = s?.finishReason ?? d.promptFeedback?.blockReason ?? "";
    } else {
        const s = d.choices?.[0];
        const u = s?.message;
        m = u ? typeof u.content === "string" ? u.content : (u.content ?? []).map((_)=>_.text ?? "").join("") : "";
        f = s?.finish_reason ?? "";
    }
    if (/^(max_tokens|MAX_TOKENS|length)$/.test(f) && (c || !m.trim())) {
        throw new v(`${e.name} stopped before finishing: the reply was too long.`);
    }
    if (!m.trim()) {
        throw new Error(`${e.name} sent back an empty reply${f && !/^(end_turn|STOP|stop)$/.test(f) ? ` (${f})` : ""}.`);
    }
    return m;
}
function parseSource(e, o) {
    const n = {};
    const t = o.replace(/\s+/g, " ").trim().replace(/^["“]|["”]$/g, "");
    if (t) {
        n.quote = t.slice(0, 600);
    }
    const r = Number(/page\s*=\s*["']?(\d+)/i.exec(e)?.[1]);
    if (r >= 1 && r <= 500) {
        n.page = r;
    }
    const c = (/box\s*=\s*["']([^"']*)["']/i.exec(e)?.[1] ?? "").match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
    if (c.length === 4) {
        const [p, h, d, m] = c.map((f)=>Math.max(0, Math.min(1000, f)));
        if (d > p && m > h) {
            n.box = [
                p,
                h,
                d,
                m
            ];
        }
    }
    return n;
}
export function p(e) {
    const o = [];
    const n = /<card>\s*<front>([\s\S]*?)<\/front>\s*<back>([\s\S]*?)<\/back>\s*(?:<source([^>]*)>([\s\S]*?)<\/source>\s*)?<\/card>/g;
    let t;
    while((t = n.exec(e)) !== null){
        if (!(!t[1].trim() || !t[2].trim())) {
            o.push({
                front: w(t[1]),
                back: w(t[2]),
                ...parseSource(t[3] ?? "", t[4] ?? "")
            });
        }
    }
    if (!o.length) {
        throw new Error("The reply had no cards in the <card> format. Check the prompt in Settings.");
    }
    return o;
}
const SOURCE_RULE = "In every card, right after </back>, add <source>the sentence from the notes this card comes from, copied word for word</source>.";
const PDF_SOURCE_RULE = 'In every card, right after </back>, add <source page="P" box="TOP LEFT BOTTOM RIGHT">the words from the notes this card comes from, copied exactly as written</source>. P is the page number (1 is the first page). The box marks where those words are on that page, as whole numbers from 0 to 1000: TOP and BOTTOM measured down from the top edge, LEFT and RIGHT across from the left edge. Make the box cover just those lines.';
export function f(e, o, n, t, r = SOURCE_RULE) {
    const c = e.replace(/\{n\}/g, ()=>String(o)).replace(/\{topic\}/g, ()=>n).split(`
`);
    let i = c.findIndex((a)=>a.includes("{notes}"));
    if (i < 0) {
        i = c.length;
    } else if (c[i].trim() === "{notes}" && i > 0 && c[i - 1].trim().endsWith(":")) {
        i -= 1;
    }
    c.splice(i, 0, r, "");
    return c.join(`
`).replace(/\{notes\}/g, ()=>t);
}
const POINTS_PROMPT = [
    "List the key points of these study notes: the ideas, facts, definitions and formulas a student should remember from them.",
    "Give at most {max} points, the most important first. Each point is one short sentence in your own words.",
    "Write maths in LaTeX between $ signs.",
    "Reply with the points only, one per line, in this format: <point>...</point>",
    "",
    "Notes:",
    "{notes}"
].join(`
`);
export function d(e) {
    const o = [
        ...e.matchAll(/<point[^>]*>([\s\S]*?)<\/point>/g)
    ].map((n)=>w(n[1]).replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
    if (!o.length) {
        throw new Error("The reply had no key points in the <point> format.");
    }
    return o;
}
export function c(e, o) {
    return [
        "Below are the key points of some study notes, and some flashcards made from the notes.",
        "For each key point, list the flashcards that test it. A flashcard tests a point when answering it needs that point.",
        'Reply with one line for every key point, in the same order, in this format: <point n="1">2, 5</point>, or <point n="1">none</point> when no flashcard tests it.',
        "",
        "Key points:",
        ...e.map((n, t)=>`${t + 1}. ${n}`),
        "",
        "Flashcards:",
        ...o.map((n, t)=>`${t + 1}. Q: ${n.front.replace(/\s+/g, " ")} A: ${n.back.replace(/\s+/g, " ")}`)
    ].join(`
`);
}
function parseCoverage(e, length, n) {
    const t = Array.from({
        length
    }, ()=>[]);
    for (const r of e.matchAll(/<point\s+n="?(\d+)"?\s*>([\s\S]*?)<\/point>/g)){
        const c = Number(r[1]) - 1;
        if (!(c < 0 || c >= length)) {
            t[c] = [
                ...new Set((r[2].match(/\d+/g) ?? []).map((i)=>Number(i) - 1).filter((i)=>i >= 0 && i < n))
            ];
        }
    }
    return t;
}
export function m(e, o, n) {
    return [
        `Write one flashcard for each key point below, about "${e}", based only on the notes.`,
        "Each card tests its point alone. The question makes sense on its own. The answer is short and supported by the notes.",
        "Write maths in LaTeX between $ signs.",
        "Reply with exactly one card per point, in the same order as the points, in this format:",
        "<card><front>question</front><back>answer</back><source>the sentence from the notes this card comes from, copied word for word</source></card>",
        "",
        "Key points:",
        ...o.map((t, r)=>`${r + 1}. ${t}`),
        "",
        "Notes:",
        n
    ].join(`
`);
}
export const h = Object.freeze(Object.defineProperty({
    __proto__: null,
    CONVERT_PROMPT: C,
    PDF_SOURCE_RULE,
    POINTS_PROMPT,
    SERVICES,
    SOURCE_RULE,
    Stopped: E,
    TooLong: v,
    askModel: a,
    coveragePrompt: c,
    fillPrompt: f,
    missedPrompt: m,
    parseCards: p,
    parseCoverage,
    parsePoints: d,
    parseSource,
    toBase64: e
}, Symbol.toStringTag, {
    value: "Module"
}));
export { POINTS_PROMPT as P, E as S, v as T, parseCoverage as b, SERVICES as g, w as t };

// Admin pages. Rebuilt from the v14 build.
import { c, b as b_1, r as r_1, S, N, B as B_1, a as Ht1, R as R_1, d as d_1, I as I_1, e as Oe, T, P, f as f_1, C as C_1, i as i_1, F, g, h as Ye, k as k_1, l as l_1, m as We1, w, D as D_1, n, o as o_1, p, q, s as Vn, t as Hn1, u, v as v_1, x, y, z, E } from "../main.jsx";
import { fetchNoteCards, DEFAULT_PROMPT, DEFAULT_SETTINGS } from "../data/demo.jsx";
import { t as t_1, a as a_1, C as C_2, p as p_1, f as f_2, b as b_2, c as c_1, m, P as P_1, d as d_2, e, S as S_1, T as T_1, g as g_2 } from "./ai.jsx";
import { Rr, $r, ha, ua } from "./xlsx-vendor.jsx";
const Pn1 = c("Eye", [
    [
        "path",
        {
            d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
            key: "1nclc0"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "3",
            key: "1v7zrd"
        }
    ]
]);
const Cr1 = c("LogOut", [
    [
        "path",
        {
            d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
            key: "1uf3rs"
        }
    ],
    [
        "polyline",
        {
            points: "16 17 21 12 16 7",
            key: "1gabdz"
        }
    ],
    [
        "line",
        {
            x1: "21",
            x2: "9",
            y1: "12",
            y2: "12",
            key: "1uyos4"
        }
    ]
]);
const Dr1 = c("MessageSquare", [
    [
        "path",
        {
            d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
            key: "1lielz"
        }
    ]
]);
const Et = c("Pencil", [
    [
        "path",
        {
            d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
            key: "1a8usu"
        }
    ],
    [
        "path",
        {
            d: "m15 5 4 4",
            key: "1mk7zo"
        }
    ]
]);
const Ur1 = c("Search", [
    [
        "circle",
        {
            cx: "11",
            cy: "11",
            r: "8",
            key: "4ej97u"
        }
    ],
    [
        "path",
        {
            d: "m21 21-4.3-4.3",
            key: "1qie3q"
        }
    ]
]);
const Gn1 = c("Square", [
    [
        "rect",
        {
            width: "18",
            height: "18",
            x: "3",
            y: "3",
            rx: "2",
            key: "afitv7"
        }
    ]
]);
const Hr1 = c("Star", [
    [
        "path",
        {
            d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
            key: "r04s7s"
        }
    ]
]);
const Rt = c("Upload", [
    [
        "path",
        {
            d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
            key: "ih7n3h"
        }
    ],
    [
        "polyline",
        {
            points: "17 8 12 3 7 8",
            key: "t8dd8p"
        }
    ],
    [
        "line",
        {
            x1: "12",
            x2: "12",
            y1: "3",
            y2: "15",
            key: "widbto"
        }
    ]
]);
const Ge = c("X", [
    [
        "path",
        {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }
    ],
    [
        "path",
        {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }
    ]
]);
function mr(e) {
    return String(e).replace(/<(script|style|nav|header|footer|noscript|svg)[\s\S]*?<\/\1>/gi, " ").replace(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/gi, " $$$1$ ").replace(/<br\s*\/?>/gi, `
`).replace(/<\/(p|div|h[1-6]|li|tr|section|article|pre)>/gi, `
`).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/[ \t]+/g, " ").replace(/\n\s*\n\s*\n+/g, `

`).trim();
}
async function xn(e) {
    const e_name = e.name;
    if (/\.pdf$/i.test(e_name) || e.type === "application/pdf") {
        return {
            kind: "pdf",
            bytes: new Uint8Array(await e.arrayBuffer()),
            name: e_name,
            url: ""
        };
    }
    const t = await e.text();
    if (/\.tex$/i.test(e_name)) {
        return {
            kind: "tex",
            text: t,
            name: e_name,
            url: ""
        };
    }
    if (/\.html?$/i.test(e_name)) {
        return {
            kind: "html",
            text: mr(t),
            name: e_name,
            url: ""
        };
    }
    return {
        kind: "markdown",
        text: t,
        name: e_name,
        url: ""
    };
}
function yn(body, name, t = "") {
    body = body.replace(/^\s*```(?:markdown|md)?\s*\n([\s\S]*?)\n```\s*$/i, "$1").trim();
    let title = t.trim();
    const l = body.match(/^#\s+(.+)\n?/);
    if (l) {
        if (!title) {
            title = l[1].trim();
        }
        body = body.slice(l[0].length).trim();
    }
    if (!title) {
        title = name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/^./, (o)=>o.toUpperCase());
    }
    return {
        title,
        body
    };
}
function Ft(e) {
    let r = 0;
    for (const t of e){
        const h = t.match(/^E(\d+)$/i);
        if (h) {
            r = Math.max(r, parseInt(h[1], 10));
        }
    }
    return `E${String(r + 1).padStart(2, "0")}`;
}
function Le(e, r) {
    if (r.service === "manual") {
        return "";
    }
    return e.secrets.find((h)=>h.service === r.service)?.api_key ?? "";
}
function st(e, r) {
    if (e.service === "manual") {
        return "manual: add its cards by hand";
    }
    if (e.model.trim()) {
        if (Le(r, e)) {
            return null;
        }
        return "no API key";
    }
    return "no model name";
}
function fr(e) {
    const r = e.agents.filter((t)=>!st(t, e));
    return r.find((t)=>t.name === e.settings.import_agent) ?? r.find((t)=>t.enabled) ?? r[0] ?? null;
}
const Bt = 5;
const pr = C_2.replace(/\nStart your reply with one line: # <title of these notes>\./, `
These pages are a later part of the notes: do not add a # title line.`);
async function gr(bytes, r, t, h, l) {
    const { PDFDocument } = await import("pdf-lib");
    let s;
    try {
        s = await PDFDocument.load(bytes, {
            ignoreEncryption: true
        });
    } catch  {
        return t_1(await a_1(r, t, C_2, await e(bytes), 16000, true, l));
    }
    const i = s.getPageCount();
    const m = [];
    for(let f = 0; f < i; f += Bt){
        m.push([
            ...Array(Math.min(Bt, i - f)).keys()
        ].map((v)=>f + v));
    }
    const g = async (f)=>{
        if (f.length === i) {
            return e(bytes);
        }
        const v = await PDFDocument.create();
        (await v.copyPages(s, f)).forEach((y)=>v.addPage(y));
        return e(await v.save());
    };
    const x = async (f, v)=>{
        try {
            if (l != null && l.aborted) {
                throw new S_1;
            }
            return await a_1(r, t, v ? C_2 : pr, await g(f), 16000, true, l);
        } catch (error) {
            if (!(error instanceof T_1) || f.length === 1 || l != null && l.aborted) {
                throw error;
            }
            const k = Math.ceil(f.length / 2);
            return `${await x(f.slice(0, k), v)}

${await x(f.slice(k), false)}`;
        }
    };
    const c = new Array(m.length);
    let d = 0;
    h?.(0, m.length);
    const a = m.map((pages, i_2)=>({
            pages,
            i: i_2
        }));
    const b = async ()=>{
        for(let f = a.shift(); f && !(l != null && l.aborted); f = a.shift()){
            try {
                c[f.i] = (await x(f.pages, f.i === 0)).replace(/^\s*```(?:markdown|md)?\s*\n([\s\S]*?)\n```\s*$/i, "$1").trim();
            } catch (error) {
                throw error instanceof S_1 || l != null && l.aborted ? new S_1 : new Error(`Pages ${f.pages[0] + 1}–${f.pages.at(-1) + 1}: ${error instanceof Error ? error.message : error}`);
            }
            h?.(++d, m.length);
        }
    };
    await Promise.all([
        b(),
        b(),
        b()
    ]);
    if (l != null && l.aborted) {
        throw new S_1;
    }
    return t_1(c.join(`

`));
}
async function vn(e, data, t, h, l) {
    if (e.kind === "markdown") {
        return e.text;
    }
    const o = t ?? fr(data);
    if (!o) {
        throw new Error("Reading this file needs an AI. Add an API key in Settings, or upload a Markdown or text file.");
    }
    const s = Le(data, o);
    if (e.kind === "pdf") {
        return gr(e.bytes, o, s, h, l);
    }
    return t_1(await a_1(o, s, `${C_2}

Notes:
${e.text.slice(0, 150000)}`, undefined, 16000, false, l));
}
async function bn(data, r, t, h, l = false) {
    const o = p_1(await a_1(r, Le(data, r), f_2(data.settings.prompt, h, t.topic, t.notes)));
    if (l) {
        for (const s of data.cards.filter((i)=>i.set_id === t.id && i.agent === r.name)){
            await b_1.remove("cards", {
                id: s.id
            });
        }
    }
    await b_1.insert("cards", o.map((s)=>({
            set_id: t.id,
            agent: r.name,
            model: r.model,
            front: s.front,
            back: s.back,
            quote: s.quote ?? ""
        })));
    await b_1.insert("generation_log", [
        {
            set_id: t.id,
            agent: r.name,
            service: r.service,
            model: r.model,
            cards: o.length,
            prompt: data.settings.prompt
        }
    ]);
    return o.length;
}
const It = (data)=>Math.max(1, Math.min(50, parseInt(data.settings.cards_per_set, 10) || 10));
async function xr(data, agent, title, body, l, o) {
    return p_1(await a_1(agent, Le(data, agent), f_2(data.settings.prompt, l, title, body), undefined, 8000, false, o));
}
async function wn(data, r, t, h, l = 12) {
    const o = P_1.replace("{max}", String(l)).replace("{notes}", ()=>t.slice(0, 150000));
    return d_2(await a_1(r, Le(data, r), o, undefined, 4000, false, h)).slice(0, l);
}
async function Je(data, r, t, h, l) {
    if (t.length) {
        if (h.length) {
            return b_2(await a_1(r, Le(data, r), c_1(t, h), undefined, 4000, false, l), t.length, h.length);
        }
        return t.map(()=>[]);
    }
    return [];
}
async function _n(data, r, t, notes, l, o) {
    return p_1(await a_1(r, Le(data, r), m(t, l, notes.slice(0, 150000)), undefined, 8000, false, o)).slice(0, l.length);
}
function Kn1Component({ points, coverage, missed, onChange, onRemove, onAdd, disabled }) {
    const [i, setI] = r_1.useState("");
    const [g, setG] = r_1.useState(null);
    return <div><ol className="divide-y divide-line overflow-hidden rounded-xl ring-1 ring-line" aria-label="Key points">{points.map((c, d)=><li key={d} className={d_1("flex items-start gap-2 px-3 py-2", missed(d) && "bg-[#fdf3f1]")}><button type="button" disabled={disabled} onClick={()=>onChange(d, {
                important: !c.important
            })} aria-pressed={c.important} aria-label={`Important: ${c.text}`} title={c.important ? "Important (press to unmark)" : "Mark as important"} className={d_1("mt-0.5 shrink-0 rounded p-0.5", c.important ? "text-[#c98a00]" : "text-line-strong hover:text-muted")}><Hr1 className="h-4 w-4" fill={c.important ? "currentColor" : "none"}/></button><div className="min-w-0 flex-1 text-sm">{g === d ? <I_1 autoFocus aria-label={`Edit point ${d + 1}`} defaultValue={c.text} className="h-8" onBlur={(a)=>{
            if (a.target.value.trim()) {
                onChange(d, {
                    text: a.target.value.trim()
                });
            }
            setG(null);
        }} onKeyDown={(a)=>{
            if (a.key === "Enter") {
                a.target.blur();
            }
            if (a.key === "Escape") {
                setG(null);
            }
        }}/> : <button type="button" disabled={disabled} className="block w-full text-left" onClick={()=>setG(d)} title="Press to edit"><Oe text={c.text} className="prose-card text-ink"/></button>}<div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">{coverage(d)}</div></div><button type="button" disabled={disabled} onClick={()=>onRemove(d)} aria-label={`Remove point ${d + 1}`} title="Remove" className="shrink-0 rounded-full p-1 text-muted hover:bg-page hover:text-bad"><T className="h-4 w-4"/></button></li>)}</ol><form className="mt-2 flex gap-2" onSubmit={(c)=>{
        c.preventDefault();
        if (i.trim()) {
            onAdd(i.trim());
        }
        setI("");
    }}><I_1 aria-label="New key point" value={i} onChange={(c)=>setI(c.target.value)} placeholder="Add a point the AI missed" className="h-9" disabled={disabled}/><B_1 type="submit" size="sm" variant="outline" disabled={disabled || !i.trim()}><P className="h-4 w-4"/> Add point</B_1></form></div>;
}
function StComponent({ ok, children, title }) {
    return <span title={title} className={d_1("inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium", ok ? "bg-good-soft text-good" : "bg-bad-soft text-bad")}>{ok ? <C_1 className="h-3 w-3"/> : <Ge className="h-3 w-3"/>}{children}</span>;
}
const $t = (e)=>e.model || e.agent;
function Yr1Component({ data, reload, say, setId }) {
    const l = data.sets.find((j)=>j.id === setId);
    const o = r_1.useMemo(()=>data.agents.filter((j)=>!st(j, data)), [
        data
    ]);
    const [s, setS] = r_1.useState(()=>(o.find((D)=>D.enabled) ?? o[0])?.id ?? "");
    const m = o.find((j)=>j.id === s) ?? o[0];
    const [g, setG] = r_1.useState("");
    const [c, setC] = r_1.useState(true);
    const a = data.points.filter((j)=>j.set_id === setId);
    const b = data.cards.filter((j)=>j.set_id === setId);
    const f = new Set(b.map((j)=>j.id));
    const v = [
        ...new Set(b.map($t))
    ].sort();
    const y = (j, D)=>j.cards.filter((u)=>f.has(u) && $t(b.find((w)=>w.id === u)) === D);
    const k = m ? m.model || m.name : "";
    const _ = a.some((j)=>j.important);
    const A = a.filter((j)=>y(j, k).length === 0 && (!c || !_ || j.important));
    const I = async (j, D)=>{
        setG(j);
        try {
            say(await D());
        } catch (error) {
            say(f_1(error), true);
        } finally{
            setG("");
        }
    };
    const M = ()=>I("Finding the key points…", async ()=>{
            if (!m || !l) {
                throw new Error("Choose an AI first.");
            }
            const j = await wn(data, m, l.notes);
            const D = await Je(data, m, j, b);
            await b_1.insert("key_points", j.map((u, w)=>({
                    set_id: setId,
                    position: w + 1,
                    text: u,
                    important: false,
                    origin: "ai",
                    cards: (D[w] ?? []).map((C)=>b[C].id)
                })));
            await reload([
                "points"
            ]);
            return `${j.length} key points found. Star the important ones.`;
        });
    const R = ()=>I("Checking which cards cover each point…", async ()=>{
            if (!m) {
                throw new Error("Choose an AI first.");
            }
            const j = await Je(data, m, a.map((D)=>D.text), b);
            await Promise.all(a.map((D, u)=>b_1.update("key_points", {
                    id: D.id
                }, {
                    cards: (j[u] ?? []).map((w)=>b[w].id)
                })));
            await reload([
                "points"
            ]);
            return "Coverage checked again.";
        });
    const L = ()=>I(`${m?.name} is writing ${A.length} flashcards…`, async ()=>{
            if (!m || !l) {
                throw new Error("Choose an AI first.");
            }
            const j = await _n(data, m, l.topic, l.notes, A.map((w)=>w.text));
            const D = await b_1.insert("cards", j.map((w)=>({
                    set_id: setId,
                    agent: m.name,
                    model: m.model,
                    front: w.front,
                    back: w.back,
                    quote: w.quote ?? ""
                })));
            const u = jn(j, D);
            await Promise.all(A.map((w, C)=>{
                if (u[C]) {
                    return b_1.update("key_points", {
                        id: w.id
                    }, {
                        cards: [
                            ...w.cards,
                            u[C]
                        ]
                    });
                }
                return Promise.resolve();
            }));
            await b_1.insert("generation_log", [
                {
                    set_id: setId,
                    agent: m.name,
                    service: m.service,
                    model: m.model,
                    cards: D.length,
                    prompt: "one card per missed key point"
                }
            ]);
            await reload([
                "cards",
                "points"
            ]);
            return `${D.length} flashcards added, one for each missed point. Evaluators see them now.`;
        });
    const B = (j, D)=>void b_1.update("key_points", {
            id: a[j].id
        }, D).then(()=>reload([
                "points"
            ])).catch((u)=>say(f_1(u), true));
    const onRemove = (j)=>void b_1.remove("key_points", {
            id: a[j].id
        }).then(()=>reload([
                "points"
            ])).catch((D)=>say(f_1(D), true));
    const onAdd = (j)=>void b_1.insert("key_points", [
            {
                set_id: setId,
                position: Math.max(0, ...a.map((D)=>D.position)) + 1,
                text: j,
                important: true,
                origin: "admin",
                cards: []
            }
        ]).then(()=>reload([
                "points"
            ])).catch((D)=>say(f_1(D), true));
    if (l) {
        return <Panel className="mt-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-base font-semibold text-ink">Key points of {l.id} {l.topic}</h3><p className="mt-0.5 max-w-[70ch] text-sm text-muted">The main ideas of the notes. Star the ones that matter most. Each line shows which AI's flashcards test it.</p></div>{o.length > 0 && <label className="text-sm font-medium text-ink">AI for this<S aria-label="AI for key points" className="mt-1 h-9 w-auto" value={m?.id ?? ""} onChange={(j)=>setS(j.target.value)} disabled={!!g}>{o.map((j)=><option key={j.id} value={j.id}>{j.name} ({j.model})</option>)}</S></label>}</div>{o.length === 0 && <N tone="warn" className="mt-3">No AI is ready. Add an AI with its API key in Settings.</N>}{g && <p className="mt-3 flex items-center gap-2 text-sm text-ink" role="status"><span className="h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-brand-700" aria-hidden/> {g}</p>}{a.length === 0 ? <B_1 className="mt-3" variant="outline" disabled={!m || !!g || !l.notes.trim()} onClick={()=>void M()}><Ht1 className="h-4 w-4"/> Find key points</B_1> : <div className="mt-3"><Kn1Component points={a} disabled={!!g} missed={(j)=>v.every((D)=>y(a[j], D).length === 0)} coverage={(j)=>{
            if (v.length === 0) {
                return <span className="text-muted">No flashcards yet</span>;
            }
            return v.map((D)=>{
                const length = y(a[j], D).length;
                return <StComponent key={D} ok={length > 0} title={length ? `${length} of ${D}'s cards test this` : `No card from ${D} tests this`}>{D}{length > 1 ? ` ×${length}` : ""}</StComponent>;
            });
        }} onChange={B} onRemove={onRemove} onAdd={onAdd}/><div className="mt-3 flex flex-wrap items-center gap-2"><B_1 size="sm" variant="outline" disabled={!m || !!g || !b.length} onClick={()=>void R()}><R_1 className="h-4 w-4"/> Check coverage again</B_1><B_1 size="sm" variant="primary" disabled={!m || !!g || A.length === 0} onClick={()=>void L()}><Ht1 className="h-4 w-4"/> {A.length ? `${m?.name}: write ${A.length} card${A.length === 1 ? "" : "s"} for missed points` : `${m?.name ?? "This AI"} covers every point`}</B_1>{_ && <label className="inline-flex items-center gap-2 text-sm text-ink"><input type="checkbox" className="h-4 w-4 accent-[var(--brand-700)]" checked={c} onChange={(j)=>setC(j.target.checked)} disabled={!!g}/>Only starred points</label>}</div><p className="mt-2 text-xs text-muted">The AI chosen above checks the coverage. It may judge its own cards kindly, so evaluators also check coverage at the end of each set.</p></div>}</Panel>;
    }
    return null;
}
function jn(e, r) {
    const map = new Map;
    r.forEach((h)=>map.set(`${h.front}\0${h.back}`, [
            ...map.get(`${h.front}\0${h.back}`) ?? [],
            h.id
        ]));
    return e.map((h)=>map.get(`${h.front}\0${h.back}`)?.shift());
}
const vt = (e)=>e.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const vr = (e)=>e.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
function br(sets, title, name) {
    const h = new Set([
        vt(title),
        vt(vr(name))
    ].filter(Boolean));
    return sets.find((o)=>h.has(vt(o.topic)))?.id ?? "new";
}
function Wr1Component({ data, reload, say, onShow }) {
    const l = r_1.useMemo(()=>data.agents.filter((w)=>!st(w, data)), [
        data
    ]);
    const [o, setO] = r_1.useState(()=>(l.find((C)=>C.enabled) ?? l[0])?.id ?? "");
    const i = l.find((w)=>w.id === o) ?? l[0];
    const [m, setM] = r_1.useState(()=>It(data));
    const [x, setX] = r_1.useState("");
    const [d, setD] = r_1.useState("");
    const [b, setB] = r_1.useState("");
    const [v, setV] = r_1.useState([]);
    const [k, setK] = r_1.useState([]);
    const adding = k.some((w)=>w.status === "adding");
    const IRef = r_1.useRef(new Map);
    const M = (key)=>IRef.current.get(key)?.abort();
    const R = k.filter((w)=>w.status === "reading" || w.status === "writing");
    const L = (w, C)=>setK((E)=>E.map((H)=>{
                if (H.key === w) {
                    return {
                        ...H,
                        ...C
                    };
                }
                return H;
            }));
    const B = async (w)=>{
        const abortController = new AbortController;
        IRef.current.set(w.key, abortController);
        const abortController_signal = abortController.signal;
        try {
            L(w.key, {
                status: "reading",
                error: "",
                progress: null,
                points: null,
                pointsError: ""
            });
            const H = await vn(await xn(w.file), data, w.agent, (T, J)=>L(w.key, {
                    progress: [
                        T,
                        J
                    ]
                }), abortController_signal);
            const { title, body } = yn(H, w.file.name, w.name);
            if (body.length < 200) {
                throw new Error(`The AI found almost no text in this file${body.trim() ? ` (it sent: "${body.trim().slice(0, 120)}")` : ""}. If the PDF is a scan, try another AI model.`);
            }
            L(w.key, {
                status: "writing",
                title,
                notes: body,
                target: br(data.sets, title, w.file.name)
            });
            if (abortController_signal.aborted) {
                throw new S_1;
            }
            const cards = await xr(data, w.agent, title, body, m, abortController_signal);
            L(w.key, {
                status: "ready",
                cards
            });
            V(w.key, w.agent, body, cards);
        } catch (error) {
            const P = error instanceof S_1 || abortController_signal.aborted;
            L(w.key, {
                status: "error",
                error: P ? "Stopped. Nothing was added. Press Try again to start this file over." : f_1(error)
            });
        } finally{
            IRef.current.delete(w.key);
        }
    };
    const O = async ()=>{
        if (!i || !v.length) {
            return;
        }
        const w = v.filter(i_1);
        let C = v.filter((F)=>!i_1(F));
        if (w.length) {
            try {
                C = [
                    ...C,
                    await g(w)
                ];
            } catch (error) {
                say(f_1(error), true);
                return;
            }
        }
        const E = C.length === 1 ? b.trim() : "";
        const H = C.map((file, T)=>({
                key: `${Date.now()}-${T}`,
                file,
                status: "reading",
                error: "",
                title: "",
                notes: "",
                cards: [],
                target: "new",
                agent: i,
                name: E,
                subject: null,
                source: null,
                progress: null,
                points: null,
                pointsBusy: "",
                pointsError: ""
            }));
        setB("");
        setK((F)=>[
                ...H,
                ...F.filter((T)=>T.status !== "added")
            ]);
        setV([]);
        const P = [
            ...H
        ];
        const U = async ()=>{
            for(let F = P.shift(); F; F = P.shift()){
                await B(F);
            }
        };
        await Promise.all([
            U(),
            U()
        ]);
    };
    const V = async (key, agent, E, cards)=>{
        L(key, {
            pointsBusy: "Finding the key points of the notes…",
            pointsError: ""
        });
        try {
            const P = await wn(data, agent, E);
            L(key, {
                pointsBusy: "Checking which flashcards cover each point…"
            });
            const U = await Je(data, agent, P, cards);
            L(key, {
                points: P.map((F, T)=>({
                        text: F,
                        important: false,
                        origin: "ai",
                        cards: U[T] ?? []
                    })),
                pointsBusy: ""
            });
        } catch (error) {
            L(key, {
                pointsBusy: "",
                pointsError: f_1(error)
            });
        }
    };
    const j = async (job)=>{
        if (job.points) {
            L(job.key, {
                pointsBusy: "Checking which flashcards cover each point…",
                pointsError: ""
            });
            try {
                const C = await Je(data, job.agent, job.points.map((E)=>E.text), job.cards);
                setK((E)=>E.map((H)=>{
                        if (H.key === job.key && H.points) {
                            return {
                                ...H,
                                points: H.points.map((P, U)=>({
                                        ...P,
                                        cards: C[U] ?? []
                                    })),
                                pointsBusy: ""
                            };
                        }
                        return H;
                    }));
            } catch (error) {
                L(job.key, {
                    pointsBusy: "",
                    pointsError: f_1(error)
                });
            }
        }
    };
    const D = async (job, C)=>{
        if (!(!job.points || !C.length)) {
            L(job.key, {
                pointsBusy: `Writing ${C.length} flashcard${C.length === 1 ? "" : "s"} for the missed points…`,
                pointsError: ""
            });
            try {
                const E = await _n(data, job.agent, job.title, job.notes, C.map((H)=>job.points[H].text));
                setK((H)=>H.map((P)=>{
                        if (P.key !== job.key || !P.points) {
                            return P;
                        }
                        const length = P.cards.length;
                        const F = P.points.map((T, J)=>{
                            if (C.indexOf(J) >= 0 && E[C.indexOf(J)]) {
                                return {
                                    ...T,
                                    cards: [
                                        ...T.cards,
                                        length + C.indexOf(J)
                                    ]
                                };
                            }
                            return T;
                        });
                        return {
                            ...P,
                            cards: [
                                ...P.cards,
                                ...E
                            ],
                            points: F,
                            pointsBusy: ""
                        };
                    }));
            } catch (error) {
                L(job.key, {
                    pointsBusy: "",
                    pointsError: f_1(error)
                });
            }
        }
    };
    const u = async (job)=>{
        L(job.key, {
            status: "adding",
            error: ""
        });
        try {
            if (!job.cards.length) {
                throw new Error("There are no flashcards left to add.");
            }
            let E = job.target;
            if (E === "new") {
                if (!job.title.trim()) {
                    throw new Error("Give the new set a name first.");
                }
                if (job.notes.trim().length < 200) {
                    throw new Error("The notes are too short.");
                }
                E = Ft(data.sets.map((X)=>X.id).concat(k.filter((X)=>X.status === "added").map((X)=>X.target)));
                const position = Math.max(0, ...data.sets.map((X)=>X.position ?? 0)) + 1;
                const T = (X, le)=>le.find((fe)=>fe.toLowerCase() === X.toLowerCase()) ?? X;
                const subject = T((job.subject ?? x).trim(), data.sets.map((X)=>X.subject));
                const source = T((job.source ?? d).trim(), data.sets.map((X)=>X.source));
                if (!subject) {
                    throw new Error("Give the new set a subject first.");
                }
                await b_1.insert("sets", [
                    {
                        id: E,
                        topic: job.title.trim(),
                        subject,
                        source,
                        notes: job.notes.trim(),
                        url: "",
                        position
                    }
                ]);
            }
            const H = await b_1.insert("cards", job.cards.map((F)=>({
                    set_id: E,
                    agent: job.agent.name,
                    model: job.agent.model,
                    front: F.front,
                    back: F.back,
                    quote: F.quote ?? ""
                })));
            const P = jn(job.cards, H);
            let U = "";
            try {
                const F = data.points.filter((T)=>T.set_id === E);
                if (job.points?.length && !F.length) {
                    await b_1.insert("key_points", job.points.map((T, J)=>({
                            set_id: E,
                            position: J + 1,
                            text: T.text,
                            important: T.important,
                            origin: T.origin,
                            cards: T.cards.map((Q)=>P[Q]).filter((Q)=>!!Q)
                        })));
                    U = ` and ${job.points.length} key points`;
                } else if (F.length) {
                    const T = await Je(data, job.agent, F.map((J)=>J.text), job.cards);
                    await Promise.all(F.map((J, Q)=>{
                        var X;
                        if ((X = T[Q]) != null && X.length) {
                            return b_1.update("key_points", {
                                id: J.id
                            }, {
                                cards: [
                                    ...J.cards,
                                    ...T[Q].map((le)=>P[le]).filter((le)=>!!le)
                                ]
                            });
                        }
                        return Promise.resolve();
                    }));
                }
            } catch (error) {
                say(`The cards were added, but the key points could not be saved: ${f_1(error)}`, true);
            }
            await b_1.insert("generation_log", [
                {
                    set_id: E,
                    agent: job.agent.name,
                    service: job.agent.service,
                    model: job.agent.model,
                    cards: job.cards.length,
                    prompt: data.settings.prompt
                }
            ]);
            L(job.key, {
                status: "added",
                target: E
            });
            await reload(job.target === "new" ? [
                "sets",
                "cards",
                "points"
            ] : [
                "cards",
                "points"
            ]);
            onShow?.(E);
            say(`${job.cards.length} flashcards${U} added to set ${E}${job.target === "new" ? " (new)" : ""}. Evaluators see them now.`);
        } catch (error) {
            L(job.key, {
                status: "ready",
                error: f_1(error)
            });
        }
    };
    return <Panel className="mt-6"><h2 className="text-lg font-semibold text-ink">Make flashcards from a PDF</h2><p className="mt-0.5 max-w-[70ch] text-sm text-muted">The AI writes a text version of the notes and flashcards from it. Check both, then add them: they go into the set with the same topic, or into a new set. Students rate them with the other flashcards in that set.</p>{l.length === 0 ? <N tone="warn" className="mt-4">No AI is ready. Add an AI with a model name and its API key in Settings.</N> : <><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><label className="block text-sm font-medium text-ink">AI model<S aria-label="AI model" className="mt-1" value={i?.id ?? ""} onChange={(w)=>setO(w.target.value)}>{l.map((w)=><option key={w.id} value={w.id}>{w.name} ({w.model})</option>)}</S></label><label className="block text-sm font-medium text-ink">Flashcards per PDF<I_1 aria-label="Flashcards per PDF" className="mt-1" type="number" min={1} max={50} value={m} onChange={(w)=>setM(Math.max(1, Math.min(50, Number(w.target.value) || 1)))}/></label><label className="block text-sm font-medium text-ink">Subject <span className="font-normal text-muted">(for new sets)</span><I_1 aria-label="Subject for new sets" className="mt-1" value={x} placeholder="Physics" onChange={(w)=>setX(w.target.value)}/></label><label className="block text-sm font-medium text-ink">Source <span className="font-normal text-muted">(for new sets)</span><I_1 aria-label="Source for new sets" className="mt-1" value={d} placeholder="student notes" onChange={(w)=>setD(w.target.value)}/></label></div><label className="mt-3 block text-sm font-medium text-ink">Set name <span className="font-normal text-muted">(optional: leave empty to use the title in the notes; with several PDFs, name each one after reading. Several photos together make one set.)</span><I_1 aria-label="Set name" className="mt-1" value={b} placeholder="Discrete Structures: Logic and Proofs" disabled={v.filter((w)=>!i_1(w)).length + (v.some(i_1) ? 1 : 0) > 1} onChange={(w)=>setB(w.target.value)}/></label><div className="mt-3 flex flex-wrap items-center gap-3"><label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-line-strong px-4 py-3 hover:bg-page"><F className="h-5 w-5 shrink-0 text-brand-700"/><span className="min-w-0 truncate text-[15px] text-ink">{v.length ? v.map((w)=>w.name).join(", ") : "Choose PDFs, photos or screenshots of notes (or Markdown / text files)"}</span><input type="file" multiple accept=".pdf,.md,.markdown,.txt,.tex,.png,.jpg,.jpeg,.webp,image/*" className="sr-only" onChange={(w)=>{
        setV([
            ...w.target.files ?? []
        ]);
        w.target.value = "";
    }}/></label><B_1 variant="primary" size="lg" disabled={!v.length || !i} onClick={()=>void O()}>Make notes and flashcards</B_1></div></>}{R.length > 1 && <div className="mt-4 flex justify-end"><B_1 variant="outline" onClick={()=>R.forEach((w)=>M(w.key))}><Gn1 className="h-4 w-4"/> Stop all ({R.length})</B_1></div>}{k.map((job)=><RComponent key={job.key} job={job} sets={data.sets} defaults={{
            subject: x,
            source: d
        }} cardsIn={(C)=>data.cards.filter((E)=>E.set_id === C).length} adding={adding} onChange={(C)=>L(job.key, C)} onRetry={()=>void B(job)} onRecheck={()=>void j(job)} onFind={()=>void V(job.key, job.agent, job.notes, job.cards)} onFillGaps={(C)=>void D(job, C)} onStop={()=>M(job.key)} onAdd={()=>void u(job)} onDismiss={()=>setK((C)=>C.filter((E)=>E.key !== job.key))}/>)}</Panel>;
}
function RComponent({ job, sets, defaults, cardsIn, adding, onChange, onRetry, onRecheck, onFillGaps, onFind, onStop, onAdd, onDismiss }) {
    const a = job.status === "reading" || job.status === "writing";
    const [b, setB] = r_1.useState(false);
    const v = sets.find((y)=>y.id === job.target);
    return <section className="mt-5 rounded-xl border border-line p-4" aria-label={`Results for ${job.file.name}`}><div className="flex flex-wrap items-center justify-between gap-2"><p className="min-w-0 truncate text-[15px] font-semibold text-ink">{job.file.name} <span className="font-normal text-muted">· {job.agent.name} ({job.agent.model})</span></p>{!a && job.status !== "adding" && <button onClick={onDismiss} className="rounded-full p-1.5 text-muted hover:bg-page hover:text-ink" aria-label={`Close ${job.file.name}`} title="Close"><Ge className="h-4 w-4"/></button>}</div>{a && <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><p className="flex items-center gap-2 text-sm text-ink" role="status"><span className="h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-brand-700" aria-hidden/>{job.status === "reading" ? `Writing the text version of the notes${job.progress && job.progress[1] > 1 ? ` (part ${Math.min(job.progress[0] + 1, job.progress[1])} of ${job.progress[1]}, ${job.progress[0]} done)` : ""}…` : "Writing the flashcards…"}</p><B_1 size="sm" variant="outline" onClick={onStop} aria-label={`Stop ${job.file.name}`}><Gn1 className="h-3.5 w-3.5"/> Stop</B_1></div>}{job.error && <N tone="error" className="mt-3">{job.error}{job.status === "error" && <B_1 size="sm" variant="outline" className="ml-3" onClick={onRetry}><R_1 className="h-4 w-4"/> Try again</B_1>}</N>}{job.status === "added" && <p className="mt-3 flex items-center gap-2 text-sm text-good"><C_1 className="h-4 w-4"/> {job.cards.length} flashcards added to set {job.target}.</p>}{(job.status === "ready" || job.status === "adding") && <><div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="block text-sm font-medium text-ink">Add to<S aria-label={`Set for ${job.file.name}`} className="mt-1" value={job.target} onChange={(y)=>onChange({
            target: y.target.value
        })}><option value="new">A new set (with these notes)</option>{sets.map((y)=><option key={y.id} value={y.id}>{y.id} · {y.topic} ({y.subject || "no subject"})</option>)}</S></label>{job.target === "new" && <label className="block text-sm font-medium text-ink">New set name<I_1 aria-label={`New set name for ${job.file.name}`} className="mt-1" value={job.title} onChange={(y)=>onChange({
            title: y.target.value
        })}/></label>}</div>{job.target === "new" && <div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="block text-sm font-medium text-ink">Subject<I_1 aria-label={`Subject for ${job.file.name}`} className="mt-1" value={job.subject ?? defaults.subject} placeholder="Math" onChange={(y)=>onChange({
            subject: y.target.value
        })}/></label><label className="block text-sm font-medium text-ink">Source<I_1 aria-label={`Source for ${job.file.name}`} className="mt-1" value={job.source ?? defaults.source} placeholder="student notes" onChange={(y)=>onChange({
            source: y.target.value
        })}/></label></div>}{v && <p className="mt-2 text-sm text-muted">The cards join set {v.id}, which has {cardsIn(v.id)} flashcards. Its notes stay as they are; the text version below is not saved.</p>}<div className="mt-4 grid gap-4 lg:grid-cols-2"><div><div className="flex items-center justify-between gap-2"><h3 className="text-sm font-semibold text-ink">Text version of the notes {v ? <span className="font-normal text-muted">(not saved: the set keeps its notes)</span> : <span className="font-normal text-muted">as evaluators will see it</span>}</h3><B_1 size="sm" variant="ghost" onClick={()=>setB((y)=>!y)}>{b ? <><Pn1 className="h-4 w-4"/> Preview</> : <><Et className="h-4 w-4"/> Edit text</>}</B_1></div>{b ? <Ye aria-label={`Notes for ${job.file.name}`} className="mt-1 h-[28rem] font-mono text-[13px]" value={job.notes} onChange={(y)=>onChange({
            notes: y.target.value
        })}/> : <div className="mt-1 h-[28rem] overflow-y-auto rounded-lg bg-panel px-4 py-3 ring-1 ring-line" aria-label={`Preview of the notes for ${job.file.name}`}><Oe text={job.notes}/></div>}</div><div><h3 className="text-sm font-semibold text-ink">{job.cards.length} flashcards <span className="font-normal text-muted">as evaluators will see them</span></h3><ol className="mt-1 max-h-[28rem] space-y-2 overflow-y-auto pr-1">{job.cards.map((y, k)=><li key={k} className="flex gap-2 rounded-lg bg-page p-3"><span className="w-6 shrink-0 text-sm tabular-nums text-muted">{k + 1}</span><div className="min-w-0 flex-1 text-sm"><Oe text={y.front} className="prose-card font-semibold"/><Oe text={y.back} className="prose-card mt-1 text-muted"/>{y.quote && <p className="mt-1.5 border-l-2 border-line-strong pl-2 text-xs italic text-muted" title="Where the AI says this card comes from">Source: {y.quote}</p>}</div><button className="self-start rounded-full p-1.5 text-muted hover:bg-panel hover:text-bad" aria-label={`Remove flashcard ${k + 1}`} title="Remove" onClick={()=>onChange({
                cards: job.cards.filter((A, I)=>I !== k),
                points: job.points?.map((A)=>({
                        ...A,
                        cards: A.cards.filter((I)=>I !== k).map((I)=>{
                            if (I > k) {
                                return I - 1;
                            }
                            return I;
                        })
                    })) ?? null
            })}><T className="h-4 w-4"/></button></li>)}</ol></div></div><Kr1Component job={job} busy={adding} onChange={onChange} onRecheck={onRecheck} onFillGaps={onFillGaps} onFind={onFind}/><div className="mt-4 flex flex-wrap gap-2"><B_1 variant="primary" disabled={adding || !!job.pointsBusy || !job.cards.length} onClick={onAdd}><P className="h-4 w-4"/> {job.target === "new" ? "Add as a new set" : `Add to set ${job.target}`}</B_1><B_1 variant="outline" disabled={adding} onClick={onRetry}><R_1 className="h-4 w-4"/> Make again</B_1></div></>}</section>;
}
function Kr1Component({ job, busy, onChange, onRecheck, onFillGaps, onFind }) {
    const job_points = job.points;
    const i = job_points ? job_points.map((c, d)=>{
        if (c.cards.length === 0) {
            return d;
        }
        return -1;
    }).filter((c)=>c >= 0) : [];
    const m = job_points?.some((c)=>c.important) ?? false;
    const g = m ? i.filter((c)=>job_points[c].important) : i;
    const x = (c, d)=>job_points && onChange({
            points: job_points.map((a, b)=>{
                if (b === c) {
                    return {
                        ...a,
                        ...d
                    };
                }
                return a;
            })
        });
    return <section className="mt-5" aria-label={`Key points for ${job.file.name}`}><h3 className="text-sm font-semibold text-ink">Key points {job_points && <span className="font-normal text-muted">({job_points.length - i.length} of {job_points.length} covered by the flashcards)</span>}</h3><p className="text-xs text-muted">The main ideas the AI found in the notes. Star the ones that matter most, fix or add points, and fill any gaps before adding.</p>{job.pointsBusy && <p className="mt-2 flex items-center gap-2 text-sm text-ink" role="status"><span className="h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-brand-700" aria-hidden/> {job.pointsBusy}</p>}{job.pointsError && <N tone="error" className="mt-2">Key points: {job.pointsError}</N>}{job_points && <div className="mt-2"><Kn1Component points={job_points} disabled={busy || !!job.pointsBusy} missed={(c)=>job_points[c].cards.length === 0} coverage={(c)=>{
        if (job_points[c].cards.length) {
            return <StComponent ok>Card {job_points[c].cards.map((d)=>d + 1).join(", ")}</StComponent>;
        }
        return <StComponent ok={false}>Not covered</StComponent>;
    }} onChange={x} onRemove={(c)=>onChange({
            points: job_points.filter((d, a)=>a !== c)
        })} onAdd={(c)=>onChange({
            points: [
                ...job_points,
                {
                    text: c,
                    important: true,
                    origin: "admin",
                    cards: []
                }
            ]
        })}/><div className="mt-2 flex flex-wrap gap-2"><B_1 size="sm" variant="outline" disabled={busy || !!job.pointsBusy} onClick={onRecheck}><R_1 className="h-4 w-4"/> Check coverage again</B_1><B_1 size="sm" variant="primary" disabled={busy || !!job.pointsBusy || !g.length} onClick={()=>onFillGaps(g)}><Ht1 className="h-4 w-4"/> {g.length ? `Write ${g.length} card${g.length === 1 ? "" : "s"} for ${m ? "starred " : ""}missed points` : "Every point is covered"}</B_1></div></div>}{!job_points && !job.pointsBusy && job.pointsError && <B_1 size="sm" variant="outline" className="mt-2" onClick={onFind} disabled={busy}><R_1 className="h-4 w-4"/> Find key points again</B_1>}</section>;
}
function Jr1Component({ data, reload, say, onShow }) {
    const l = r_1.useMemo(()=>data.agents.filter((u)=>!st(u, data)), [
        data
    ]);
    const [o, setO] = r_1.useState(new Set);
    const [i, setI] = r_1.useState(new Set);
    const [g, setG] = r_1.useState("");
    const [c, setC] = r_1.useState("");
    const [a, setA] = r_1.useState(()=>It(data));
    const [f, setF] = r_1.useState([]);
    const [y, setY] = r_1.useState(false);
    const _ = r_1.useState({
        now: false
    })[0];
    const A = r_1.useMemo(()=>[
            ...new Set(data.sets.map((u)=>u.subject || "Other"))
        ].sort(), [
        data.sets
    ]);
    const I = r_1.useMemo(()=>{
        const map = new Map;
        data.cards.forEach((w)=>map.set(w.set_id, (map.get(w.set_id) ?? 0) + 1));
        return map;
    }, [
        data.cards
    ]);
    const M = r_1.useMemo(()=>new Set(data.cards.map((u)=>`${u.set_id}|${u.agent}`)), [
        data.cards
    ]);
    const R = r_1.useMemo(()=>{
        const u = c.trim().toLowerCase();
        return data.sets.filter((w)=>w.notes.trim() && (!g || (w.subject || "Other") === g) && (!u || `${w.id} ${w.topic}`.toLowerCase().includes(u)));
    }, [
        data.sets,
        g,
        c
    ]);
    const L = l.filter((u)=>o.has(u.id));
    const B = data.sets.filter((u)=>i.has(u.id));
    const O = L.flatMap((u)=>B.filter((w)=>!M.has(`${w.id}|${u.name}`)).map((set)=>({
                agent: u,
                set
            })));
    const V = L.length * B.length - O.length;
    const j = (u, w)=>{
        const C = new Set(u);
        if (C.has(w)) {
            C.delete(w);
        } else {
            C.add(w);
        }
        return C;
    };
    const D = async ()=>{
        if (O.length > 40 && !window.confirm(`This sends ${O.length} requests to the AI and adds about ${O.length * a} flashcards that evaluators will see straight away. Continue?`)) {
            return;
        }
        setY(true);
        _.now = false;
        setF([]);
        let u = 0;
        let w = "";
        const C = [
            ...O
        ];
        const E = async ()=>{
            for(let H = C.shift(); H && !_.now; H = C.shift()){
                const P = `${H.agent.name}|${H.set.id}`;
                const U = `${H.agent.name} · ${H.set.id} ${H.set.topic}`;
                setF((F)=>[
                        ...F,
                        {
                            key: P,
                            text: U,
                            status: "working"
                        }
                    ]);
                try {
                    const F = await bn(data, H.agent, H.set, a);
                    u += F;
                    w = H.set.id;
                    setF((T)=>T.map((J)=>{
                            if (J.key === P) {
                                return {
                                    ...J,
                                    text: `${U}: ${F} cards`,
                                    status: "done"
                                };
                            }
                            return J;
                        }));
                } catch (error) {
                    setF((T)=>T.map((J)=>{
                            if (J.key === P) {
                                return {
                                    ...J,
                                    text: `${U}: ${f_1(error)}`,
                                    status: "error"
                                };
                            }
                            return J;
                        }));
                }
            }
        };
        await Promise.all([
            E(),
            E(),
            E()
        ]);
        setY(false);
        await reload([
            "cards"
        ]);
        if (w) {
            onShow?.(w);
        }
        say(u ? `${u} flashcards made. Check them in the set list below.` : "No flashcards were made.", u === 0);
    };
    return <Panel><h2 className="text-lg font-semibold text-ink">Make AI flashcards for existing sets</h2><p className="mt-0.5 max-w-[70ch] text-sm text-muted">Choose the AIs and the sets. Each AI writes flashcards from each set's notes. Evaluators see them straight away, next to the set's other flashcards. A set that already has flashcards from an AI is skipped for that AI.</p>{l.length === 0 ? <N tone="warn" className="mt-4">No AI is ready. Add an AI with a model name and its API key in Settings.</N> : <><fieldset className="mt-4" disabled={y}><legend className="text-sm font-medium text-ink">1. AIs</legend><div className="mt-1.5 flex flex-wrap gap-2">{l.map((u)=><label key={u.id} className={d_1("inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-sm ring-1", o.has(u.id) ? "bg-brand-50 text-ink ring-brand-600" : "text-ink ring-line hover:bg-page")}><input type="checkbox" className="h-4 w-4 accent-[var(--brand-700)]" checked={o.has(u.id)} onChange={()=>setO((w)=>j(w, u.id))}/>{u.name} <span className="text-muted">{u.model}</span></label>)}</div></fieldset><fieldset className="mt-4" disabled={y}><legend className="text-sm font-medium text-ink">2. Sets <span className="font-normal text-muted">({i.size} chosen)</span></legend><div className="mt-1.5 flex flex-wrap items-center gap-2"><S aria-label="Show sets of subject" value={g} onChange={(u)=>setG(u.target.value)} className="h-9 w-auto"><option value="">All subjects</option>{A.map((u)=><option key={u} value={u}>{u}</option>)}</S><div className="relative"><Ur1 className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden/><I_1 aria-label="Search sets" value={c} onChange={(u)=>setC(u.target.value)} placeholder="Search topics" className="h-9 w-56 pl-8"/></div><B_1 size="sm" variant="outline" disabled={!R.length} onClick={()=>setI((u)=>new Set([
                ...u,
                ...R.map((w)=>w.id)
            ]))}>Choose all {R.length} shown</B_1><B_1 size="sm" variant="ghost" disabled={!i.size} onClick={()=>setI(new Set)}>Clear</B_1></div><ul className="mt-2 max-h-72 overflow-y-auto rounded-xl ring-1 ring-line" aria-label="Sets">{R.length === 0 && <li className="px-3 py-3 text-sm text-muted">No sets match.</li>}{R.map((u)=><li key={u.id} className="border-b border-line last:border-0"><label className="flex cursor-pointer items-center gap-3 px-3 py-2 text-sm hover:bg-page"><input type="checkbox" className="h-4 w-4 shrink-0 accent-[var(--brand-700)]" checked={i.has(u.id)} onChange={()=>setI((w)=>j(w, u.id))} aria-label={`${u.id} ${u.topic}`}/><span className="w-12 shrink-0 tabular-nums text-muted">{u.id}</span><span className="min-w-0 flex-1 truncate text-ink">{u.topic}</span><span className="hidden shrink-0 text-muted sm:inline">{u.subject || "Other"} · {u.source || "no source"}</span><span className="w-16 shrink-0 text-right tabular-nums text-muted">{I.get(u.id) ?? 0} cards</span></label></li>)}</ul></fieldset><div className="mt-4 flex flex-wrap items-end justify-between gap-3"><label className="block text-sm font-medium text-ink">3. Flashcards per set<I_1 aria-label="Flashcards per set" type="number" min={1} max={50} value={a} disabled={y} onChange={(u)=>setA(Math.max(1, Math.min(50, Number(u.target.value) || 1)))} className="mt-1 h-9 w-24"/></label>{y ? <B_1 variant="outline" onClick={()=>_.now = true}>Stop after these</B_1> : <div className="text-right"><B_1 variant="primary" size="lg" disabled={O.length === 0} onClick={()=>void D()}><Ht1 className="h-5 w-5"/>{O.length ? `Make about ${O.length * a} flashcards` : "Choose AIs and sets"}</B_1><p className="mt-1 text-xs text-muted">{O.length > 0 && `${B.length} set${B.length === 1 ? "" : "s"} × ${L.length} AI${L.length === 1 ? "" : "s"} = ${O.length} AI request${O.length === 1 ? "" : "s"}`}{V > 0 && ` (${V} skipped: already done)`}</p></div>}</div></>}{f.length > 0 && <ul className="mt-4 max-h-64 space-y-1 overflow-y-auto border-t border-line pt-3" aria-live="polite">{f.map((u)=><li key={u.key} className="flex items-start gap-2 text-sm"><span className="mt-0.5 shrink-0">{u.status === "done" ? <C_1 className="h-4 w-4 text-good"/> : u.status === "error" ? <Ge className="h-4 w-4 text-bad"/> : <span className="block h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-brand-700"/>}</span><span className={u.status === "error" ? "text-bad" : "text-ink"}>{u.text}</span></li>)}</ul>}</Panel>;
}
const Pt = {
    set: ""
};
function SrComponent({ data, reload, say, go }) {
    const [l, setL] = r_1.useState(()=>{
        const Pt_set = Pt.set;
        Pt.set = "";
        if (Pt_set && data.sets.some((a)=>a.id === Pt_set)) {
            return Pt_set;
        }
        const c = data.cards.reduce((acc, card)=>{
            if (!acc || (card.created_at ?? "") > (acc.created_at ?? "")) {
                return card;
            }
            return acc;
        }, null);
        return c?.set_id || data.sets[0]?.id || "";
    });
    const s = data.sets.find((x)=>x.id === l);
    const i = data.cards.filter((x)=>x.set_id === l);
    const m = r_1.useMemo(()=>[
            ...new Set([
                ...data.agents.map((x)=>x.name),
                ...data.cards.map((x)=>x.agent)
            ])
        ].sort(), [
        data
    ]);
    if (data.sets.length === 0) {
        return <><PageTitle title="Cards"/><Panel className="text-center"><p className="text-[15px] text-muted">No notes yet.</p><B_1 className="mt-3" variant="primary" onClick={()=>go("notes")}>Go to Notes</B_1></Panel></>;
    }
    const g = m.map((x)=>({
            name: x,
            cards: i.filter((c)=>c.agent === x)
        })).filter((x)=>x.cards.length > 0);
    return <><PageTitle title="Cards"/><Jr1Component data={data} reload={reload} say={say} go={go} onShow={setL}/><Wr1Component data={data} reload={reload} say={say} go={go} onShow={setL}/><div className="mt-8 flex flex-wrap items-center gap-3"><label htmlFor="pick-set" className="text-[15px] font-medium text-ink">Set</label><S id="pick-set" value={l} onChange={(x)=>setL(x.target.value)} className="h-10 w-auto min-w-[18rem] text-[15px]">{data.sets.map((x)=><option key={x.id} value={x.id}>{x.id} · {x.topic} ({data.cards.filter((c)=>c.set_id === x.id).length})</option>)}</S><span className="text-sm text-muted">{s?.subject} {s?.source && <>· source: {s.source}</>}</span></div>{s && <Yr1Component key={s.id} data={data} reload={reload} say={say} setId={s.id}/>}{g.length === 0 ? <Panel className="mt-4 text-center"><p className="text-[15px] text-muted">No flashcards in this set yet.</p></Panel> : g.map((x)=><NrComponent key={x.name} name={x.name} cards={x.cards} reload={reload} say={say}/>)}</>;
}
function NrComponent({ name, cards, reload, say }) {
    const [l, setL] = r_1.useState(false);
    const s = async ()=>{
        try {
            for (const i of cards){
                await b_1.remove("cards", {
                    id: i.id
                });
            }
            await reload([
                "cards"
            ]);
            say(`Deleted ${cards.length} cards from ${name}.`);
        } catch (error) {
            say(f_1(error), true);
        }
    };
    return <section className="mt-6"><div className="mb-2 flex flex-wrap items-center justify-between gap-2"><h3 className="text-[15px] font-semibold text-ink">{name} <span className="font-normal text-muted">· {cards.length} cards</span></h3>{l ? <span className="inline-flex items-center gap-1"><span className="text-sm text-bad">Delete all {cards.length}, with their scores?</span><B_1 size="sm" variant="danger" onClick={()=>void s()}>Delete</B_1><B_1 size="sm" variant="ghost" onClick={()=>setL(false)}>Cancel</B_1></span> : <B_1 size="sm" variant="ghost" onClick={()=>setL(true)}>Delete these cards</B_1>}</div><ol className="grid gap-2.5 md:grid-cols-2">{cards.map((i)=><li key={i.id} className="group relative rounded-xl bg-panel p-4 ring-1 ring-line"><div className="flex items-start justify-between gap-2"><Oe text={i.front} className="prose-card font-semibold text-ink"/><span className="flex shrink-0 opacity-60 group-hover:opacity-100"><B_1 size="icon" variant="ghost" aria-label={`Delete card ${i.id}`} onClick={()=>void b_1.remove("cards", {
                id: i.id
            }).then(()=>reload([
                    "cards"
                ])).then(()=>say(`Card ${i.id} deleted.`)).catch((m)=>say(f_1(m), true))}><T className="h-4 w-4"/></B_1></span></div><Oe text={i.back} className="prose-card mt-2 border-t border-line pt-2 text-muted"/>{i.quote && <p className="mt-2 border-l-2 border-line-strong pl-2 text-xs italic text-muted" title="Where the AI says this card comes from">Source: {i.quote}</p>}<span className="mt-2 block text-xs tabular-nums text-faint">{i.id}</span></li>)}</ol></section>;
}
function Cr(data) {
    const r = {
        format: "flashcards-export",
        version: 1,
        sets: data.sets.map((t)=>({
                key: t.id,
                topic: t.topic,
                subject: t.subject,
                source: t.source,
                notes: t.notes,
                url: t.url
            })),
        cards: data.cards.map((t)=>({
                set: t.set_id,
                agent: t.agent,
                front: t.front,
                back: t.back
            }))
    };
    return k_1(`flashcards-notes-and-cards-${l_1()}.json`, JSON.stringify(r, null, 1), "application/json");
}
function ArComponent({ data, reload, say, onClose }) {
    const [l, setL] = r_1.useState(null);
    const [s, setS] = r_1.useState("");
    const [m, setM] = r_1.useState(new Set);
    const [x, setX] = r_1.useState(false);
    const [d, setD] = r_1.useState("");
    const b = (key)=>l?.cards.filter((_)=>_.set === key).length ?? 0;
    const f = l?.cards.filter((k)=>m.has(k.set)).length ?? 0;
    const v = async (k)=>{
        setS("");
        try {
            const _ = JSON.parse(await k.text());
            if (_.format !== "flashcards-export" || !Array.isArray(_.sets)) {
                throw new Error("This is not a backup file from this website.");
            }
            setL(_);
            setM(new Set(_.sets.map((A)=>A.key)));
        } catch (error) {
            setS(f_1(error));
        }
    };
    const y = async ()=>{
        if (l) {
            setX(true);
            try {
                const k = data.sets.map((O)=>O.id);
                let _ = Math.max(0, ...data.sets.map((O)=>O.position + 1));
                const A = new Map;
                const I = new Set(data.sets.map((O)=>`${O.topic}|${O.source}|${O.url}`));
                const M = l.sets.filter((O)=>m.has(O.key) && I.has(`${O.topic}|${O.source}|${O.url ?? ""}`)).length;
                const R = l.sets.filter((O)=>m.has(O.key) && !I.has(`${O.topic}|${O.source}|${O.url ?? ""}`)).map((O)=>{
                    const V = Ft(k);
                    k.push(V);
                    A.set(O.key, V);
                    return {
                        id: V,
                        topic: O.topic,
                        subject: O.subject,
                        source: O.source,
                        notes: O.notes,
                        url: O.url ?? "",
                        position: _++
                    };
                });
                for(let O = 0; O < R.length;){
                    let V = 0;
                    let j = O;
                    while(j < R.length && (j === O || V + R[j].notes.length < 2000000)){
                        V += R[j++].notes.length;
                    }
                    await b_1.insert("sets", R.slice(O, j));
                    setD(`Saved ${j} of ${R.length} sets…`);
                    O = j;
                }
                const L = l.cards.filter((O)=>A.has(O.set)).map((O)=>({
                        set_id: A.get(O.set),
                        agent: O.agent,
                        front: O.front,
                        back: O.back
                    }));
                for(let O = 0; O < L.length; O += 500){
                    await b_1.insert("cards", L.slice(O, O + 500));
                    setD(`Saved ${Math.min(O + 500, L.length)} of ${L.length} cards…`);
                }
                const B = [
                    ...new Set(L.map((O)=>O.agent))
                ].filter((O)=>O && !data.agents.some((V)=>V.name === O));
                if (B.length) {
                    await b_1.insert("agents", B.map((O)=>({
                            name: O,
                            service: "manual",
                            model: "",
                            enabled: false
                        })));
                }
                await reload();
                say(`Imported ${R.length} sets and ${L.length} cards.${M ? ` ${M} sets were already here and were skipped.` : ""}`);
                onClose();
            } catch (error) {
                setS(`${f_1(error)}. Some sets may have been saved; importing again skips them.`);
                await reload().catch(()=>{});
            } finally{
                setX(false);
            }
        }
    };
    return <div className="badge-pad fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-[rgba(31,26,23,0.35)] p-4 sm:p-8" onMouseDown={(k)=>k.target === k.currentTarget && !x && onClose()}><div role="dialog" aria-modal="true" aria-labelledby="imp-title" className="w-full max-w-2xl rounded-2xl bg-panel p-6 shadow-xl ring-1 ring-line"><div className="flex items-start justify-between gap-3"><div><h2 id="imp-title" className="text-xl font-semibold text-ink">Import notes and flashcards</h2></div><B_1 size="icon" variant="ghost" aria-label="Close" disabled={x} onClick={onClose}><Ge className="h-5 w-5"/></B_1></div>{!l && <B_1 className="mt-5" variant="primary" disabled={x} onClick={()=>{
        setX(true);
        fetchNoteCards().then((k)=>{
            if (!k.sets.length) {
                throw new Error("notecards.json is missing from the website folder.");
            }
            setL({
                format: "flashcards-export",
                version: 1,
                ...k
            });
            setM(new Set(k.sets.map((_)=>_.key)));
        }).catch((k)=>setS(f_1(k))).finally(()=>setX(false));
    }}>{x ? "Loading…" : "Load the NoteCards collection"}</B_1>}{!l && <label className="mt-4 block cursor-pointer text-sm text-muted">or <span className="font-medium text-brand-700 underline">restore an exported backup</span> (.json)<input type="file" accept=".json,application/json" className="sr-only" onChange={(k)=>k.target.files?.[0] && void v(k.target.files[0])}/></label>}{s && <N tone="error" className="mt-4">{s}</N>}{l && <><div className="mt-5 flex flex-wrap items-center justify-between gap-2"><p className="text-[15px] text-ink"><b>{l.sets.length}</b> sets, <b>{l.cards.length}</b> flashcards</p><span className="flex gap-1"><B_1 size="sm" variant="ghost" onClick={()=>setM(new Set(l.sets.map((k)=>k.key)))}>Select all</B_1><B_1 size="sm" variant="ghost" onClick={()=>setM(new Set)}>Select none</B_1></span></div><ul className="scroll-slim mt-2 max-h-[22rem] overflow-y-auto rounded-xl ring-1 ring-line">{l.sets.map((k)=><li key={k.key} className="border-b border-line last:border-0"><label className="flex cursor-pointer items-center gap-3 px-3 py-2 hover:bg-page"><input type="checkbox" className="h-4 w-4 accent-[var(--brand-700)]" checked={m.has(k.key)} onChange={(_)=>setM((A)=>{
                const I = new Set(A);
                if (_.target.checked) {
                    I.add(k.key);
                } else {
                    I.delete(k.key);
                }
                return I;
            })}/><span className="min-w-0 flex-1 truncate text-[15px] text-ink">{k.topic}</span><span className="shrink-0 text-sm text-muted">{k.subject} · {k.source} · {b(k.key)} cards</span></label></li>)}</ul><div className="mt-5 flex items-center justify-end gap-2">{x && d && <span className="mr-auto text-sm text-muted" role="status">{d}</span>}<B_1 variant="ghost" disabled={x} onClick={onClose}>Cancel</B_1><B_1 variant="primary" disabled={x || m.size === 0} onClick={()=>void y()}>{x ? "Importing…" : `Import ${m.size} sets (${f} flashcards)`}</B_1></div></>}</div></div>;
}
const Er = [
    "MIT",
    "student notes",
    "textbook",
    "lecturer slides"
];
const agent = "By hand";
function IrComponent({ data, set, onClose, onSaved }) {
    const [l, setL] = r_1.useState(()=>({
            topic: set?.topic ?? "",
            subject: set?.subject ?? data.sets.at(-1)?.subject ?? "",
            source: set?.source ?? "student notes",
            url: set?.url ?? "",
            notes: set?.notes ?? ""
        }));
    const s = (w)=>setL((C)=>({
                ...C,
                ...w
            }));
    const i = set ? data.cards.filter((w)=>w.set_id === set.id).length : 0;
    const [m, setM] = r_1.useState(()=>{
        if (set) {
            return [];
        }
        return [
            {
                front: "",
                back: ""
            }
        ];
    });
    const x = data.agents.filter((w)=>!st(w, data));
    const [c, setC] = r_1.useState(()=>new Set(set ? [] : x.filter((w)=>w.enabled).map((w)=>w.id)));
    const [a, setA] = r_1.useState(It(data));
    const [f, setF] = r_1.useState(false);
    const [y, setY] = r_1.useState(false);
    const [_, set_] = r_1.useState(false);
    const [I, setI] = r_1.useState([]);
    const [R, setR] = r_1.useState("");
    const B = m.filter((w)=>w.front.trim() && w.back.trim());
    const O = m.some((w)=>!!w.front.trim() != !!w.back.trim());
    const V = i + B.length > 0 || c.size > 0;
    const j = l.topic.trim() && l.notes.trim() && l.subject.trim() && V && !O && !_;
    const D = async (w)=>{
        setY(true);
        setR("");
        try {
            const C = await vn(await xn(w), data);
            const { title, body } = yn(C, w.name, l.topic);
            s({
                notes: body,
                topic: l.topic || title
            });
        } catch (error) {
            setR(f_1(error));
        } finally{
            setY(false);
        }
    };
    const u = async ()=>{
        set_(true);
        setR("");
        setI([]);
        const w = (C)=>setI((E)=>[
                    ...E,
                    C
                ]);
        try {
            const C = {
                topic: l.topic.trim(),
                subject: l.subject.trim(),
                source: l.source.trim(),
                url: l.url.trim(),
                notes: l.notes
            };
            let E = set?.id ?? "";
            if (set) {
                await b_1.update("sets", {
                    id: E
                }, C);
            } else {
                E = Ft(data.sets.map((U)=>U.id));
                await b_1.insert("sets", [
                    {
                        id: E,
                        position: Math.max(0, ...data.sets.map((U)=>U.position + 1)),
                        ...C
                    }
                ]);
            }
            w({
                text: set ? "Notes saved" : `Notes saved as ${E}`,
                ok: true
            });
            if (B.length) {
                await b_1.insert("cards", B.map((U)=>({
                        set_id: E,
                        agent,
                        front: U.front.trim(),
                        back: U.back.trim()
                    })));
                w({
                    text: `${B.length} flashcard${B.length === 1 ? "" : "s"} saved`,
                    ok: true
                });
            }
            let H = 0;
            for (const U of x.filter((F)=>c.has(F.id))){
                try {
                    const F = await bn(data, U, {
                        id: E,
                        topic: C.topic,
                        notes: C.notes
                    }, a);
                    H += F;
                    w({
                        text: `${U.name}: ${F} flashcards`,
                        ok: true
                    });
                } catch (error) {
                    w({
                        text: `${U.name}: ${f_1(error)}`,
                        error: true
                    });
                }
            }
            const P = B.length + H;
            await onSaved(set ? `Set ${E} saved${P ? ` with ${P} new flashcards` : ""}.` : `Set ${E} added with ${P} flashcard${P === 1 ? "" : "s"}.`, E);
        } catch (error) {
            setR(f_1(error));
        } finally{
            set_(false);
        }
    };
    return <Panel title={set ? `Edit set ${set.id}` : "Add notes and flashcards"} className="mb-6"><div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]"><We1 label="Topic" htmlFor="set-topic"><I_1 id="set-topic" value={l.topic} onChange={(w)=>s({
            topic: w.target.value
        })}/></We1><We1 label="Subject" htmlFor="set-subject"><I_1 id="set-subject" value={l.subject} onChange={(w)=>s({
            subject: w.target.value
        })}/></We1><We1 label="Source" htmlFor="set-source" hint="Not shown to students"><I_1 id="set-source" list="set-sources" value={l.source} onChange={(w)=>s({
            source: w.target.value
        })}/><datalist id="set-sources">{Er.map((w)=><option key={w} value={w}/>)}</datalist></We1></div><section className="mt-6"><div className="mb-1 flex flex-wrap items-center justify-between gap-2"><h3 className="text-[15px] font-semibold text-ink">Notes</h3><span className="flex items-center gap-3 text-sm"><label className={d_1("inline-flex cursor-pointer items-center gap-1 font-medium text-brand-700", y && "pointer-events-none opacity-50")}><F className="h-4 w-4"/> {y ? "Reading…" : "Upload a file"}<input type="file" accept=".pdf,.md,.markdown,.txt,.tex,.html,.htm" className="sr-only" onChange={(w)=>{
        const C = w.target.files?.[0];
        if (C) {
            D(C);
        }
        w.target.value = "";
    }}/></label><button className="inline-flex items-center gap-1 font-medium text-brand-700" onClick={()=>setF((w)=>!w)}>{f ? <Et className="h-4 w-4"/> : <Pn1 className="h-4 w-4"/>} {f ? "Edit" : "Preview"}</button></span></div>{f ? <div className="max-h-[28rem] overflow-y-auto rounded-md border border-line-strong p-4 font-serif">{l.notes.trim() ? <Oe text={l.notes}/> : <p className="text-sm text-muted">Nothing yet.</p>}</div> : <Ye id="set-notes" aria-label="Notes" value={l.notes} onChange={(w)=>s({
            notes: w.target.value
        })} className="min-h-[14rem] font-mono text-[13px]"/>}<p className="mt-1 text-xs text-muted">{w(l.notes).toLocaleString()} words · Markdown, maths between $ signs</p><We1 label="Original link (optional)" htmlFor="set-url" className="mt-3"><I_1 id="set-url" type="url" value={l.url} onChange={(w)=>s({
            url: w.target.value
        })}/></We1></section><section className="mt-6"><h3 className="text-[15px] font-semibold text-ink">Flashcards</h3>{i > 0 && <p className="mt-1 text-sm text-muted">This set has {i} flashcards. Edit them on the Cards page, or add more here.</p>}<div className="mt-3 space-y-2">{m.map((w, C)=><div key={C} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_2.5rem]"><Ye aria-label={`Question ${C + 1}`} placeholder="Question" value={w.front} onChange={(E)=>setM((H)=>H.map((P, U)=>{
                    if (U === C) {
                        return {
                            ...P,
                            front: E.target.value
                        };
                    }
                    return P;
                }))} className="min-h-[3rem]"/><Ye aria-label={`Answer ${C + 1}`} placeholder="Answer" value={w.back} onChange={(E)=>setM((H)=>H.map((P, U)=>{
                    if (U === C) {
                        return {
                            ...P,
                            back: E.target.value
                        };
                    }
                    return P;
                }))} className="min-h-[3rem]"/><B_1 size="icon" variant="ghost" aria-label={`Remove flashcard ${C + 1}`} onClick={()=>setM((E)=>E.filter((H, P)=>P !== C))}><T className="h-4 w-4"/></B_1></div>)}</div><B_1 className="mt-2" size="sm" variant="ghost" onClick={()=>setM((w)=>[
                ...w,
                {
                    front: "",
                    back: ""
                }
            ])}><P className="h-4 w-4"/> Add a flashcard</B_1><div className="mt-4 rounded-xl bg-page p-4 ring-1 ring-line"><p className="text-sm font-medium text-ink">Also make flashcards with AI</p>{x.length === 0 ? <p className="mt-1 text-sm text-muted">No AI is set up. Add an API key and a model in Settings.</p> : <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">{x.map((w)=><label key={w.id} className="inline-flex cursor-pointer items-center gap-2 text-[15px] text-ink"><input type="checkbox" className="h-4 w-4 accent-[var(--brand-700)]" checked={c.has(w.id)} onChange={(C)=>setC((E)=>{
                const H = new Set(E);
                if (C.target.checked) {
                    H.add(w.id);
                } else {
                    H.delete(w.id);
                }
                return H;
            })}/>{w.name}</label>)}<label className="inline-flex items-center gap-2 text-sm text-muted"><I_1 type="number" aria-label="Flashcards from each AI" min={1} max={50} value={a} onChange={(w)=>setA(Math.max(1, Math.min(50, Number(w.target.value) || 1)))} className="h-8 w-16"/> each</label></div>}</div></section>{O && <p className="mt-3 text-sm text-warn">Each flashcard needs a question and an answer.</p>}{!V && l.notes.trim() && <p className="mt-3 text-sm text-warn">Add at least one flashcard, or tick an AI.</p>}{R && <N tone="error" className="mt-3">{R}</N>}{I.length > 0 && <ul className="mt-3 space-y-1" aria-live="polite">{I.map((w, C)=><li key={C} className={d_1("flex items-center gap-2 text-sm", w.error ? "text-bad" : "text-ink")}>{w.error ? <Ge className="h-4 w-4"/> : <C_1 className="h-4 w-4 text-good"/>} {w.text}</li>)}</ul>}<div className="mt-5 flex gap-2"><B_1 variant="primary" disabled={!j} onClick={()=>void u()}>{_ ? "Saving…" : "Save"}</B_1><B_1 variant="ghost" disabled={_} onClick={onClose}>Cancel</B_1></div></Panel>;
}
function TrComponent({ data, reload, say, go }) {
    const [l, setL] = r_1.useState(null);
    const [s, setS] = r_1.useState(false);
    const [m, setM] = r_1.useState(null);
    const x = r_1.useMemo(()=>{
        const map = new Map;
        data.cards.forEach((a)=>map.set(a.set_id, (map.get(a.set_id) ?? 0) + 1));
        return map;
    }, [
        data.cards
    ]);
    const c = (d)=>b_1.remove("sets", {
            id: d
        }).then(()=>reload()).then(()=>say(`Set ${d} deleted.`)).catch((a)=>say(f_1(a), true)).finally(()=>setM(null));
    return <><PageTitle title="Notes"><B_1 variant="ghost" onClick={()=>setS(true)}><Rt className="h-4 w-4"/> Import</B_1><B_1 variant="ghost" disabled={!data.sets.length} onClick={()=>void Cr(data).catch((d)=>say(f_1(d), true))}><D_1 className="h-4 w-4"/> Export</B_1><B_1 variant="primary" onClick={()=>{
        setL("new");
    }}><P className="h-4 w-4"/> Add notes and flashcards</B_1></PageTitle>{s && <ArComponent data={data} reload={reload} say={say} onClose={()=>setS(false)}/>}{l && <IrComponent key={l === "new" ? "new" : l.id} data={data} set={l === "new" ? null : l} onClose={()=>setL(null)} onSaved={async (d)=>{
        setL(null);
        await reload();
        say(d);
    }}/>}{data.sets.length === 0 ? <Panel className="mt-6 text-center"><p className="text-[15px] text-muted">No notes yet.</p><div className="mt-3 flex flex-wrap justify-center gap-2"><B_1 variant="primary" onClick={()=>setL("new")}><P className="h-4 w-4"/> Add notes and flashcards</B_1><B_1 variant="outline" onClick={()=>setS(true)}><Rt className="h-4 w-4"/> Import the NoteCards collection</B_1></div></Panel> : <div className="mt-6 overflow-x-auto rounded-2xl bg-panel ring-1 ring-line"><table className="w-full min-w-[720px] text-[15px]"><thead><tr className="border-b border-line text-left text-sm text-muted"><th className="px-4 py-2.5 font-medium">Set</th><th className="px-4 py-2.5 font-medium">Topic</th><th className="px-4 py-2.5 font-medium">Subject</th><th className="px-4 py-2.5 font-medium">Source</th><th className="px-4 py-2.5 text-right font-medium">Words</th><th className="px-4 py-2.5 text-right font-medium">Cards</th><th className="px-4 py-2.5"/></tr></thead><tbody>{data.sets.map((d)=><tr key={d.id} className="border-b border-line last:border-0"><td className="px-4 py-2.5 tabular-nums text-muted">{d.id}</td><td className="px-4 py-2.5 font-medium text-ink">{d.topic || <span className="text-faint">No topic</span>}{d.url && <a href={d.url} target="_blank" rel="noreferrer" className="ml-2 text-xs font-normal text-brand-700 underline">source</a>}</td><td className="px-4 py-2.5 text-muted">{d.subject || <span className="text-warn">missing</span>}</td><td className="px-4 py-2.5 text-muted">{d.source || <span className="text-warn">missing</span>}</td><td className="px-4 py-2.5 text-right tabular-nums text-muted">{w(d.notes).toLocaleString()}</td><td className="px-4 py-2.5 text-right tabular-nums"><button className={d_1("underline-offset-2 hover:underline", x.get(d.id) ? "text-ink" : "text-warn")} onClick={()=>go("cards")}>{x.get(d.id) ?? 0}</button></td><td className="whitespace-nowrap px-2 py-1.5 text-right">{m === d.id ? <span className="inline-flex items-center gap-1"><span className="text-sm text-bad">Delete with its cards and scores?</span><B_1 size="sm" variant="danger" onClick={()=>void c(d.id)}>Delete</B_1><B_1 size="sm" variant="ghost" onClick={()=>setM(null)}>Cancel</B_1></span> : <><B_1 size="icon" variant="ghost" aria-label={`Edit set ${d.id}`} title="Edit" onClick={()=>{
            setL(d);
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }}><Et className="h-4 w-4"/></B_1><B_1 size="icon" variant="ghost" aria-label={`Delete set ${d.id}`} title="Delete" onClick={()=>setM(d.id)}><T className="h-4 w-4"/></B_1></>}</td></tr>)}</tbody></table></div>}</>;
}
function SnComponent() {
    return <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden><rect x="2" y="6" width="28" height="21" rx="5" fill="var(--brand-700)"/><path d="M10.5 16.8l3.8 3.8 7.4-7.8" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
const Lt = (e)=>e.model || e.agent;
const Dr = {
    yes: 1,
    partly: 0.5,
    no: 0
};
function Nn(points, r, t, keepSet) {
    const map = new Map;
    r.forEach((g)=>map.set(g.set_id, [
            ...map.get(g.set_id) ?? [],
            g
        ]));
    const o = new Map(r.map((g)=>[
            g.id,
            Lt(g)
        ]));
    const map_1 = new Map;
    const i = (model)=>map_1.get(model) ?? map_1.set(model, {
            model,
            points: 0,
            aiCovered: 0,
            starred: 0,
            starredCovered: 0,
            evalScore: null,
            evalN: 0
        }).get(model);
    for (const g of points){
        if (!keepSet(g.set_id)) {
            continue;
        }
        const x = new Set((map.get(g.set_id) ?? []).map(Lt));
        for (const c of x){
            const d = i(c);
            const a = g.cards.some((b)=>o.get(b) === c);
            d.points++;
            if (a) {
                d.aiCovered++;
            }
            if (g.important) {
                d.starred++;
                if (a) {
                    d.starredCovered++;
                }
            }
        }
    }
    const map_2 = new Map;
    for (const g of t){
        if (keepSet(g.set_id)) {
            for (const [x, c] of Object.entries(g.coverage)){
                const d = i(x);
                d.evalN++;
                map_2.set(x, (map_2.get(x) ?? 0) + Dr[c]);
            }
        }
    }
    for (const g of map_1.values()){
        g.evalScore = g.evalN ? (map_2.get(g.model) ?? 0) / g.evalN : null;
    }
    return [
        ...map_1.values()
    ].sort((g, x)=>g.model.localeCompare(x.model));
}
function zr(points, r, keepSet) {
    const h = new Map(points.map((s)=>[
            s.id,
            s.important
        ]));
    const l = (s)=>r.filter((i)=>keepSet(i.set_id) && i.importance !== null && h.get(i.point_id) === s).map((i)=>i.importance);
    const o = (s)=>{
        if (s.length) {
            return s.reduce((acc, item)=>acc + item, 0) / s.length;
        }
        return null;
    };
    return {
        starred: o(l(true)),
        starredN: l(true).length,
        other: o(l(false)),
        otherN: l(false).length
    };
}
const Cn = (e, keepSet)=>e.filter((t)=>keepSet(t.set_id) && t.missing.trim());
const tn = p.map((e)=>e.key);
const $n = (e)=>{
    if (e.length) {
        return e.reduce((acc, item)=>acc + item, 0) / e.length;
    }
    return null;
};
const ma = (e)=>{
    const r = $n(e);
    if (r === null || e.length < 2) {
        return null;
    }
    return Math.sqrt(e.reduce((acc, item)=>acc + (item - r) ** 2, 0) / (e.length - 1));
};
function fa(e, r) {
    const warnings = [];
    const map = new Map;
    let l = 0;
    for (const a of e){
        const b = `${a.participant_id}|${a.card_id}`;
        const f = map.get(b);
        if (f) {
            l += 1;
        }
        if (!f || a.rated_at > f.rated_at) {
            map.set(b, a);
        }
    }
    if (l) {
        warnings.push(`${l} duplicate ratings (same participant and card). The latest one was kept.`);
    }
    const set = new Set;
    const s = [];
    for (const a of map.values()){
        const b = r.get(a.card_id);
        if (!b) {
            set.add(a.card_id);
            continue;
        }
        s.push({
            ...a,
            set_id: a.set_id || b.set_id,
            topic: a.topic || b.topic,
            agent: b.agent,
            model: b.model || b.agent,
            source: b.source,
            complete: tn.every((f)=>a.scores[f] !== null)
        });
    }
    if (set.size) {
        warnings.push(`${set.size} card IDs are not in the agent key and were left out: ${[
            ...set
        ].slice(0, 8).join(", ")}${set.size > 8 ? "…" : ""}. Check that the key belongs to this study.`);
    }
    s.sort((a, b)=>a.participant_id.localeCompare(b.participant_id) || a.set_id.localeCompare(b.set_id) || (a.position ?? 0) - (b.position ?? 0));
    const map_1 = new Map;
    s.forEach((a)=>map_1.set(a.participant_id, [
            ...map_1.get(a.participant_id) ?? [],
            a
        ]));
    const participants = [
        ...map_1
    ].map(([id, b])=>({
            id,
            rated: b.length,
            complete: b.filter((f)=>f.complete).length,
            last: b.map((f)=>f.rated_at).sort().at(-1) ?? ""
        }));
    const g = (a, b)=>{
        const mean = {};
        for (const y of tn){
            mean[y] = $n(b.map((k)=>k.scores[y]).filter((k)=>k !== null));
        }
        const v = b.map((y)=>y.scores.overall_quality).filter((y)=>y !== null);
        return {
            name: a,
            n: b.length,
            participants: new Set(b.map((y)=>y.participant_id)).size,
            mean,
            sd: ma(v)
        };
    };
    const agents = [
        ...new Set([
            ...r.values()
        ].map((a)=>a.agent))
    ].sort().map((a)=>g(a, s.filter((b)=>b.agent === a)));
    const sources = [
        ...new Set([
            ...r.values()
        ].map((a)=>a.source).filter(Boolean))
    ].sort().map((a)=>g(a, s.filter((b)=>b.source === a)));
    return {
        rows: s,
        warnings,
        participants,
        agents,
        sources,
        totalCards: r.size
    };
}
const ye = p.map((e)=>e.key);
const nn = {
    subject: "",
    source: "",
    agent: "",
    model: "",
    set: "",
    completeOnly: false
};
const pa = (rows, r)=>rows.filter((t)=>(!r.subject || t.subject === r.subject) && (!r.source || t.source === r.source) && (!r.agent || t.agent === r.agent) && (!r.model || t.model === r.model) && (!r.set || t.set_id === r.set) && (!r.completeOnly || t.complete));
const He = (e)=>{
    if (e.length) {
        return e.reduce((acc, item)=>acc + item, 0) / e.length;
    }
    return null;
};
const Pn = (e)=>{
    const r = He(e);
    if (r === null || e.length < 2) {
        return null;
    }
    return Math.sqrt(e.reduce((acc, item)=>acc + (item - r) ** 2, 0) / (e.length - 1));
};
const nt = (e, r)=>e.map((t)=>t.scores[r]).filter((t)=>t !== null);
const ut = (e)=>e.map((r)=>r.seconds).filter((r)=>typeof r === "number" && r > 0);
const Ln = (e)=>{
    if (!e.length) {
        return null;
    }
    const r = [
        ...e
    ].sort((h, l)=>h - l);
    const t = Math.floor(r.length / 2);
    if (r.length % 2) {
        return r[t];
    }
    return (r[t - 1] + r[t]) / 2;
};
const Mn = (e)=>{
    if (e === null) {
        return "–";
    }
    if (e < 60) {
        return `${Math.round(e)} s`;
    }
    return `${Math.floor(e / 60)} min ${Math.round(e % 60)} s`;
};
function De(e, r) {
    const map = new Map;
    for (const h of e){
        const l = r(h) || "(none)";
        map.set(l, [
            ...map.get(l) ?? [],
            h
        ]);
    }
    return [
        ...map
    ].map(([h, l])=>({
            name: h,
            ratings: l.length,
            students: new Set(l.map((o)=>o.participant_id)).size,
            cards: new Set(l.map((o)=>o.card_id)).size,
            mean: Object.fromEntries(ye.map((o)=>[
                    o,
                    He(nt(l, o))
                ])),
            sd: Object.fromEntries(ye.map((o)=>[
                    o,
                    Pn(nt(l, o))
                ])),
            seconds: Ln(ut(l))
        })).sort((h, l)=>h.name.localeCompare(l.name, undefined, {
            numeric: true
        }));
}
function Un(e, r) {
    const t = [
        0,
        0,
        0,
        0,
        0,
        0
    ];
    for (const h of nt(e, r)){
        t[h]++;
    }
    return t;
}
function Wn(e, r, t) {
    const map = new Map;
    for (const o of e){
        map.set(o.card_id, [
            ...map.get(o.card_id) ?? [],
            o
        ]);
    }
    const l = new Map(t.map((o)=>[
            o.id,
            o
        ]));
    return r.filter((o)=>map.has(o.id)).map((card)=>{
        const s = map.get(card.id);
        return {
            card,
            set: l.get(card.set_id),
            ratings: s.length,
            mean: Object.fromEntries(ye.map((i)=>[
                    i,
                    He(nt(s, i))
                ])),
            comments: s.map((i)=>i.comment.trim()).filter(Boolean)
        };
    });
}
const Ne = (e)=>({
        value: e,
        fontWeight: "bold"
    });
const ge = (e)=>{
    if (e == null || e === "") {
        return null;
    }
    if (typeof e === "number") {
        return {
            value: e,
            type: Number
        };
    }
    if (typeof e === "boolean") {
        return {
            value: e,
            type: Boolean
        };
    }
    return {
        value: e,
        type: String
    };
};
const Ue = (e)=>{
    if (e === null) {
        return null;
    }
    return Math.round(e * 1000) / 1000;
};
const je = (...e)=>e.map((width)=>({
            width
        }));
function $e(e, r) {
    return [
        [
            e,
            "ratings",
            "students",
            "cards",
            ...ye.map((t)=>`mean_${t}`),
            ...ye.map((t)=>`sd_${t}`),
            "median_seconds"
        ].map(Ne),
        ...r.map((t)=>[
                t.name,
                t.ratings,
                t.students,
                t.cards,
                ...ye.map((h)=>Ue(t.mean[h])),
                ...ye.map((h)=>Ue(t.sd[h])),
                t.seconds
            ].map(ge))
    ];
}
function ga(e, r, cards, sets, l, o) {
    let x;
    const s = [];
    const i = (c, d, cols)=>s.push({
            name: c,
            data: d,
            cols
        });
    i("about", [
        [
            Ne("Flashcard evaluation results")
        ],
        [
            ge("Downloaded"),
            ge(new Date().toISOString())
        ],
        [
            ge("Filters"),
            ge(l || "none (all ratings)")
        ],
        [
            ge("Ratings"),
            ge(e.length)
        ],
        [
            ge("Students"),
            ge(new Set(e.map((c)=>c.participant_id)).size)
        ],
        [
            ge("Scale"),
            ge("0 = very bad … 5 = very good. Means use every rating where that criterion was scored.")
        ]
    ], je(16, 70));
    i("all_ratings", [
        [
            "participant_id",
            "set_id",
            "subject",
            "topic",
            "source",
            "card_id",
            "agent",
            "model",
            "position",
            ...ye,
            "complete",
            "seconds",
            "comment",
            "rated_at"
        ].map(Ne),
        ...e.map((c)=>[
                c.participant_id,
                c.set_id,
                c.subject,
                c.topic,
                c.source,
                c.card_id,
                c.agent,
                c.model,
                c.position,
                ...ye.map((d)=>c.scores[d]),
                c.complete,
                c.seconds ?? null,
                c.comment,
                c.rated_at
            ].map(ge))
    ], je(14, 8, 16, 28, 14, 9, 16, 22, 9, 12, 12, 10, 9, 15, 15, 10, 40, 24));
    const m = je(22, 9, 9, 8, ...ye.map(()=>14), ...ye.map(()=>12));
    i("by_source", $e("source", De(e, (c)=>c.source)), m);
    i("by_model", $e("AI model", De(e, (c)=>c.model)), m);
    i("by_source_and_model", $e("source | AI model", De(e, (c)=>`${c.source} | ${c.model}`)), m);
    i("by_agent", $e("agent", De(e, (c)=>c.agent)), m);
    i("by_source_and_agent", $e("source | agent", De(e, (c)=>`${c.source} | ${c.agent}`)), m);
    i("by_subject", $e("subject", De(e, (c)=>c.subject)), m);
    i("by_set", $e("set", De(e, (c)=>`${c.set_id} ${c.topic}`)), je(36, 9, 9, 8, ...ye.map(()=>14), ...ye.map(()=>12)));
    i("score_counts", [
        [
            "AI model",
            "criterion",
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ].map(Ne),
        ...De(e, (c)=>c.model).flatMap((c)=>{
            const d = e.filter((a)=>(a.model || "(none)") === c.name);
            return p.map((a)=>[
                    c.name,
                    a.label,
                    ...Un(d, a.key)
                ].map(ge));
        })
    ], je(18, 18, 7, 7, 7, 7, 7, 7));
    i("by_card", [
        [
            "card_id",
            "set_id",
            "topic",
            "subject",
            "source",
            "agent",
            "model",
            "question",
            "answer",
            "ratings",
            ...ye.map((c)=>`mean_${c}`),
            "comments"
        ].map(Ne),
        ...Wn(e, cards, sets).map((c)=>[
                c.card.id,
                c.card.set_id,
                c.set?.topic,
                c.set?.subject,
                c.set?.source,
                c.card.agent,
                c.card.model || c.card.agent,
                c.card.front,
                c.card.back,
                c.ratings,
                ...ye.map((f)=>Ue(c.mean[f])),
                c.comments.join(" | ")
            ].map(ge))
    ], je(9, 8, 26, 14, 14, 16, 22, 40, 40, 8, ...ye.map(()=>14), 50));
    const map = new Map;
    e.forEach((c)=>map.set(c.participant_id, [
            ...map.get(c.participant_id) ?? [],
            c
        ]));
    i("students", [
        [
            "participant_id",
            "cards_rated",
            "cards_complete",
            "cards_in_study",
            "mean_overall_quality",
            "last_rated_at"
        ].map(Ne),
        ...[
            ...map
        ].map(([c, d])=>[
                c,
                d.length,
                d.filter((a)=>a.complete).length,
                r.totalCards,
                Ue(He(nt(d, "overall_quality"))),
                d.map((a)=>a.rated_at).sort().at(-1)
            ].map(ge))
    ], je(14, 12, 14, 14, 20, 24));
    if (o && o.points.length) {
        const c = new Map(o.points.map((a)=>[
                a.id,
                a
            ]));
        const d = new Map(sets.map((a)=>[
                a.id,
                a.topic
            ]));
        i("coverage_by_model", [
            [
                "AI model",
                "key_points",
                "ai_check_covered",
                "ai_check_share",
                "starred_points",
                "starred_covered",
                "evaluator_answers",
                "evaluator_coverage"
            ].map(Ne),
            ...Nn(o.points, cards, o.reviews, o.keepSet).map((a)=>[
                    a.model,
                    a.points,
                    a.aiCovered,
                    Ue(a.points ? a.aiCovered / a.points : null),
                    a.starred,
                    a.starredCovered,
                    a.evalN,
                    Ue(a.evalScore)
                ].map(ge))
        ], je(22, 11, 16, 14, 14, 15, 17, 18));
        i("key_points", [
            [
                "set_id",
                "topic",
                "position",
                "point",
                "starred",
                "added_by",
                "covering_cards"
            ].map(Ne),
            ...o.points.filter((a)=>o.keepSet(a.set_id)).map((a)=>[
                    a.set_id,
                    d.get(a.set_id),
                    a.position,
                    a.text,
                    a.important,
                    a.origin,
                    a.cards.join(" ")
                ].map(ge))
        ], je(8, 26, 9, 60, 9, 10, 30));
        i("point_reviews", [
            [
                "participant_id",
                "set_id",
                "point",
                "starred",
                "importance",
                "AI model",
                "coverage"
            ].map(Ne),
            ...o.reviews.filter((a)=>o.keepSet(a.set_id)).flatMap((a)=>{
                const b = c.get(a.point_id);
                const f = Object.entries(a.coverage);
                return (f.length ? f : [
                    [
                        "",
                        ""
                    ]
                ]).map(([v, y])=>[
                        a.participant_id,
                        a.set_id,
                        b?.text,
                        b?.important,
                        a.importance,
                        v,
                        y
                    ].map(ge));
            })
        ], je(14, 8, 60, 9, 11, 22, 10));
        i("missing_points", [
            [
                "participant_id",
                "set_id",
                "topic",
                "missing",
                "review_seconds"
            ].map(Ne),
            ...Cn(o.setReviews, o.keepSet).map((a)=>[
                    a.participant_id,
                    a.set_id,
                    d.get(a.set_id),
                    a.missing,
                    a.seconds
                ].map(ge))
        ], je(14, 8, 26, 70, 14));
    }
    if (o?.ownRatings?.length) {
        const keys = OWN_CRITERIA.map(([k])=>k);
        i("own_flashcards", [
            [
                "participant_id",
                "file_name",
                "deck_id",
                "card_number",
                "question",
                "answer",
                ...keys,
                "comment",
                "seconds",
                "rated_at"
            ].map(Ne),
            ...o.ownRatings.map((r)=>[
                    r.participant_id,
                    r.file_name,
                    r.deck_id,
                    r.card_index + 1,
                    r.front,
                    r.back,
                    ...keys.map((k)=>r[k] ?? null),
                    r.comment,
                    r.seconds ?? null,
                    r.rated_at
                ].map(ge))
        ], je(14, 24, 14, 8, 40, 40, ...keys.map(()=>10), 30, 9, 24));
    }
    if ((x = o?.followups) != null && x.length) {
        const c = new Map(sets.map((d)=>[
                d.id,
                d
            ]));
        i("followups", [
            [
                "participant_id",
                "set_id",
                "topic",
                "subject",
                "source",
                "studied_since",
                "importance",
                "still_remember",
                "flashcards_useful",
                "comment",
                "skipped",
                "answered_at"
            ].map(Ne),
            ...o.followups.filter((d)=>o.keepSet(d.set_id)).map((d)=>{
                const a = c.get(d.set_id);
                return [
                    d.participant_id,
                    d.set_id,
                    a?.topic,
                    a?.subject,
                    a?.source,
                    d.answers.studied,
                    d.answers.importance,
                    d.answers.remember,
                    d.answers.useful,
                    d.answers.comment,
                    !!d.answers.skipped,
                    d.created_at
                ].map(ge);
            })
        ], je(14, 8, 26, 14, 14, 13, 11, 14, 17, 40, 8, 24));
    }
    return ua(s.map((c)=>c.data), {
        sheets: s.map((c)=>c.name),
        columns: s.map((c)=>c.cols)
    });
}
const rn = [
    {
        id: "model",
        label: "AI model",
        key: (e)=>e.model,
        filter: "model"
    },
    {
        id: "source",
        label: "Notes source",
        key: (e)=>e.source,
        filter: "source"
    },
    {
        id: "subject",
        label: "Subject",
        key: (e)=>e.subject,
        filter: "subject"
    },
    {
        id: "set",
        label: "Set",
        key: (e)=>`${e.set_id} ${e.topic}`,
        filter: "set"
    }
];
const _e = (e, r = 2)=>{
    if (e === null) {
        return "–";
    }
    return e.toFixed(r);
};
function XaComponent({ data, say }) {
    const [t, setT] = r_1.useState(null);
    const [l, setL] = r_1.useState({
        points: [],
        sets: []
    });
    const [s, setS] = r_1.useState({
        people: [],
        answers: []
    });
    const [m, setM] = r_1.useState("");
    const [x, setX] = r_1.useState(null);
    const [d, setD] = r_1.useState(nn);
    const [b, setB] = r_1.useState("model");
    const [v, setV] = r_1.useState("overall_quality");
    const [own, setOwn] = r_1.useState([]);
    const k = r_1.useCallback(async ()=>{
        try {
            const [C, E, sets, people, answers] = await Promise.all([
                b_1.list("ratings"),
                b_1.list("point_reviews").catch(()=>[]),
                b_1.list("set_reviews").catch(()=>[]),
                b_1.list("participants").catch(()=>[]),
                b_1.list("followups").catch(()=>[]),
                b_1.list("student_card_ratings").catch(()=>[])
            ]).then((all)=>{
                setOwn(all[5]);
                return all;
            });
            setS({
                people,
                answers
            });
            setT(C);
            setL({
                points: E,
                sets
            });
            setX(new Date);
            setM("");
        } catch (error) {
            setM(f_1(error));
        }
    }, []);
    r_1.useEffect(()=>{
        k();
        const C = setInterval(()=>void k(), 30000);
        return ()=>clearInterval(C);
    }, [
        k
    ]);
    const _ = r_1.useMemo(()=>{
        if (!t) {
            return null;
        }
        const C = new Map(data.sets.map((U)=>[
                U.id,
                U
            ]));
        const E = new Map(data.cards.map((U)=>[
                U.id,
                {
                    agent: U.agent,
                    model: U.model,
                    source: C.get(U.set_id)?.source ?? "",
                    set_id: U.set_id,
                    topic: C.get(U.set_id)?.topic ?? ""
                }
            ]));
        const H = new Map(data.cards.map((U)=>[
                U.id,
                U.set_id
            ]));
        const P = t.map((U)=>{
            const F = C.get(H.get(U.card_id) ?? "");
            return {
                participant_id: U.participant_id,
                set_id: F?.id ?? "",
                subject: F?.subject ?? "",
                topic: F?.topic ?? "",
                card_id: U.card_id,
                position: U.position ?? null,
                scores: Object.fromEntries(q.map((T)=>[
                        T,
                        U[T]
                    ])),
                comment: U.comment ?? "",
                rated_at: U.rated_at ?? U.received_at,
                seconds: U.seconds ?? null
            };
        });
        return fa(P, E);
    }, [
        t,
        data
    ]);
    const A = r_1.useMemo(()=>{
        if (_) {
            return pa(_.rows, d);
        }
        return [];
    }, [
        _,
        d
    ]);
    const I = r_1.useMemo(()=>{
        const C = _?.rows ?? [];
        const E = (H)=>[
                ...new Set(C.map(H).filter(Boolean))
            ].sort((P, U)=>P.localeCompare(U, undefined, {
                    numeric: true
                }));
        return {
            subject: E((H)=>H.subject),
            source: E((H)=>H.source),
            agent: E((H)=>H.agent),
            model: E((H)=>H.model),
            set: E((H)=>H.set_id)
        };
    }, [
        _
    ]);
    const M = r_1.useMemo(()=>new Map(data.sets.map((C)=>[
                C.id,
                C.topic
            ])), [
        data.sets
    ]);
    const R = Object.entries(d).filter(([C, E])=>E && C !== "completeOnly").map(([C, E])=>`${C}: ${C === "set" ? `${E} ${M.get(E) ?? ""}` : E}`);
    if (d.completeOnly) {
        R.push("only fully rated cards");
    }
    const keepSet = r_1.useCallback((C)=>{
        const E = data.sets.find((H)=>H.id === C);
        return (!d.set || d.set === C) && (!d.subject || (E?.subject || "") === d.subject) && (!d.source || (E?.source || "") === d.source);
    }, [
        data.sets,
        d.set,
        d.subject,
        d.source
    ]);
    const B = (C)=>{
        if (!_) {
            return;
        }
        const E = `results-${l_1()}${R.length ? "-filtered" : ""}`;
        if (C === "xlsx") {
            ga(A, _, data.cards, data.sets, R.join(", "), {
                points: data.points,
                reviews: l.points,
                setReviews: l.sets,
                keepSet,
                followups: s.answers,
                ownRatings: own
            }).then((H)=>k_1(`${E}.xlsx`, H)).catch((H)=>say(f_1(H), true));
        } else {
            const H = [
                "participant_id",
                "set_id",
                "subject",
                "topic",
                "source",
                "card_id",
                "agent",
                "model",
                "position",
                ...q,
                "complete",
                "seconds",
                "comment",
                "rated_at"
            ];
            const P = A.map((U)=>[
                    U.participant_id,
                    U.set_id,
                    U.subject,
                    U.topic,
                    U.source,
                    U.card_id,
                    U.agent,
                    U.model,
                    U.position,
                    ...q.map((F)=>U.scores[F]),
                    U.complete ? "yes" : "no",
                    U.seconds ?? "",
                    U.comment,
                    U.rated_at
                ]);
            k_1(`${E}.csv`, v_1(H, P), "text/csv").catch((U)=>say(f_1(U), true));
        }
    };
    const O = A.map((C)=>C.scores.overall_quality).filter((C)=>C !== null);
    const size = new Set(A.map((C)=>C.participant_id)).size;
    const j = _ ? _.participants.filter((C)=>C.complete >= _.totalCards && _.totalCards > 0).length : 0;
    const D = rn.find((C)=>C.id === b);
    const groups = r_1.useMemo(()=>De(A, D.key), [
        A,
        D
    ]);
    const w = p.find((C)=>C.key === v);
    return <><PageTitle title="Results"><B_1 variant="ghost" onClick={()=>void k()}><Vn className="h-4 w-4"/> Refresh</B_1><B_1 variant="outline" disabled={!A.length} onClick={()=>B("csv")}><D_1 className="h-4 w-4"/> CSV</B_1><B_1 variant="primary" disabled={!A.length} onClick={()=>B("xlsx")}><D_1 className="h-4 w-4"/> Excel{R.length ? " (filtered)" : ""}</B_1></PageTitle>{m && <N tone="error">Could not load the scores: {m}</N>}{!_ && !m && <p className="text-muted" role="status">Loading…</p>}{_ && <><div className="flex flex-wrap items-center gap-2 rounded-2xl bg-panel p-3 ring-1 ring-line" role="group" aria-label="Filters">{[
        "model",
        "subject",
        "source",
        "set"
    ].map((C)=><S key={C} aria-label={`Filter by ${C}`} value={d[C]} onChange={(E)=>setD((H)=>({
                    ...H,
                    [C]: E.target.value
                }))} className={d_1("h-9 w-auto max-w-[15rem]", d[C] && "border-brand-600 text-brand-800")}><option value="">{C === "set" ? "All sets" : C === "model" ? "All AI models" : `All ${C === "subject" ? "subjects" : "sources"}`}</option>{I[C].map((E)=><option key={E} value={E}>{C === "set" ? `${E} · ${M.get(E) ?? ""}` : E}</option>)}</S>)}<label className="ml-1 inline-flex cursor-pointer items-center gap-2 text-sm text-ink"><input type="checkbox" className="h-4 w-4 accent-[var(--brand-700)]" checked={d.completeOnly} onChange={(C)=>setD((E)=>({
                ...E,
                completeOnly: C.target.checked
            }))}/>Only fully rated cards</label>{R.length > 0 && <B_1 size="sm" variant="ghost" className="ml-auto" onClick={()=>setD(nn)}><Ge className="h-4 w-4"/> Clear filters</B_1>}</div><dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"><VeComponent label="Students" value={String(size)} note={`${j} finished every card`}/><VeComponent label="Ratings" value={A.length.toLocaleString()} note={`${new Set(A.map((C)=>C.card_id)).size.toLocaleString()} of ${_.totalCards.toLocaleString()} cards`}/><VeComponent label="Overall quality" value={_e(He(O))} note={O.length > 1 ? `SD ${_e(Pn(O))}, 0 to 5` : "0 to 5"}/><VeComponent label="Fully rated" value={A.length ? `${Math.round(A.filter((C)=>C.complete).length / A.length * 100)}%` : "–"} note={`all ${p.length} points scored`}/><VeComponent label="Time per card" value={Mn(Ln(ut(A)))} note={ut(A).length ? `median of ${ut(A).length.toLocaleString()} timed ratings` : "not recorded yet"}/></dl><p className="mt-2 text-xs text-muted">Updated {x ? x.toLocaleTimeString() : "–"}{R.length ? `. Showing: ${R.join(", ")}` : ""}.</p>{A.length === 0 ? <Panel className="mt-6 text-center"><p className="text-[15px] text-muted">{_.rows.length ? "No ratings match these filters." : "No scores yet."}</p></Panel> : <><Panel className="mt-6"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold text-ink">Compare</h2><div className="flex flex-wrap items-center gap-2"><div className="inline-flex flex-wrap rounded-full bg-page p-1 ring-1 ring-line" role="tablist" aria-label="Compare by">{rn.map((C)=><button key={C.id} role="tab" aria-selected={b === C.id} onClick={()=>setB(C.id)} className={d_1("rounded-full px-3 py-1 text-sm font-medium", b === C.id ? "bg-panel text-ink shadow-sm ring-1 ring-line" : "text-muted hover:text-ink")}>{C.label}</button>)}</div><S aria-label="Criterion" value={v} onChange={(C)=>setV(C.target.value)} className="h-9 w-auto">{p.map((C)=><option key={C.key} value={C.key}>{C.label}</option>)}</S></div></div><p className="mt-1 text-sm text-muted">Mean {w.label.toLowerCase()} by {D.id === "model" ? "AI model" : D.label.toLowerCase()}, 0 to 5. {D.filter && "Click a bar to filter."}</p><YaComponent groups={groups} criterion={v} onPick={D.filter ? (C)=>setD((E)=>({
                ...E,
                [D.filter]: D.id === "set" ? C.split(" ")[0] : C
            })) : undefined}/><details className="mt-4 group"><summary className="inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-brand-700"><Hn1 className="h-4 w-4 transition-transform group-open:rotate-180"/> All {p.length} points as a table</summary><VaComponent label={D.label} groups={groups}/></details></Panel><KaComponent data={data} reviews={l} keepSet={keepSet}/><JaComponent data={data} ratings={t ?? []} follow={s} keepSet={keepSet} say={say}/><RatingTime rows={A}/><Panel className="mt-4"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold text-ink">How scores are spread</h2><span className="text-sm text-muted">{w.label}</span></div><Ba1Component counts={Un(A, v)}/></Panel><AComponent rows={A} data={data}/><Panel className="mt-4" title="Students"><div className="overflow-x-auto"><table className="w-full min-w-[520px] text-sm"><thead><tr className="border-b border-line text-left text-muted"><th className="py-2 pr-3 font-medium">ID</th><th className="py-2 pr-3 font-medium">Progress (whole study)</th><th className="py-2 pr-3 text-right font-medium">Complete</th><th className="py-2 pr-3 text-right font-medium">Their mean overall</th><th className="py-2 text-right font-medium">Last score</th></tr></thead><tbody className="tabular-nums">{[
        ..._.participants
    ].sort((C, E)=>E.last.localeCompare(C.last)).map((C)=>{
        const E = _.rows.filter((H)=>H.participant_id === C.id).map((H)=>H.scores.overall_quality).filter((H)=>H !== null);
        return <tr key={C.id} className="border-b border-line last:border-0"><td className="py-2 pr-3 font-semibold text-ink">{C.id}</td><td className="py-2 pr-3"><span className="block h-1.5 w-40 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-brand-700" style={{
            width: `${Math.min(100, C.complete / Math.max(1, _.totalCards) * 100)}%`
        }}/></span></td><td className="py-2 pr-3 text-right">{C.complete} / {_.totalCards}</td><td className="py-2 pr-3 text-right">{_e(He(E))}</td><td className="py-2 text-right text-muted">{u(C.last)}</td></tr>;
    })}</tbody></table></div></Panel>{_.warnings.length > 0 && <ul className="mt-3 list-disc pl-5 text-sm text-warn">{_.warnings.map((C)=><li key={C}>{C}</li>)}</ul>}</>}<StudentOwnRatings rows={own}/></>}</>;
}
function VeComponent({ label, value, note }) {
    return <div className="rounded-2xl bg-panel p-4 ring-1 ring-line"><dt className="text-sm text-muted">{label}</dt><dd className="mt-1 text-3xl font-bold tabular-nums text-ink">{value}</dd><dd className="mt-0.5 text-xs text-muted">{note}</dd></div>;
}
function YaComponent({ groups, criterion, onPick }) {
    const [h, setH] = r_1.useState(null);
    const o = groups.slice(0, 40);
    return <div className="mt-4"><div className="grid grid-cols-[min(16rem,40%)_minmax(0,1fr)_3.5rem] gap-3 px-1" aria-hidden><span/><span className="relative h-4 text-[11px] tabular-nums text-faint">{[
        0,
        1,
        2,
        3,
        4,
        5
    ].map((s)=><span key={s} className="absolute -translate-x-1/2" style={{
            left: `${s * 20}%`
        }}>{s}</span>)}</span><span/></div><ul className="mt-1 space-y-1">{o.map((s)=>{
        const i = s.mean[criterion];
        const M = onPick ? "button" : "div";
        return <li key={s.name} className="relative"><M {...onPick ? {
            onClick: ()=>onPick(s.name),
            type: "button"
        } : {}} onMouseEnter={()=>setH(s.name)} onMouseLeave={()=>setH(null)} onFocus={()=>setH(s.name)} onBlur={()=>setH(null)} className={d_1("grid w-full grid-cols-[min(16rem,40%)_minmax(0,1fr)_3.5rem] items-center gap-3 rounded-lg px-1 py-1.5 text-left", onPick && "hover:bg-page", h === s.name && "bg-page")} aria-label={`${s.name}: ${_e(i)} from ${s.ratings} ratings`}><span className="truncate text-[15px] text-ink">{s.name}</span><span className="relative h-5">{[
            1,
            2,
            3,
            4,
            5
        ].map((g)=><span key={g} className="absolute inset-y-0 w-px bg-line" style={{
                left: `${g * 20}%`
            }} aria-hidden/>)}<span className="absolute inset-y-0.5 left-0 z-[1] rounded-r bg-brand-700" style={{
            width: `${(i ?? 0) / 5 * 100}%`
        }}/></span><span className="text-right text-[15px] font-semibold tabular-nums text-ink">{_e(i)}</span></M>{h === s.name && <div className="pointer-events-none absolute right-16 top-full z-10 mt-1 rounded-lg bg-ink px-3 py-2 text-xs text-white shadow-lg">{s.ratings} ratings · {s.students} students · {s.cards} cards · SD {_e(s.sd[criterion])}</div>}</li>;
    })}</ul>{groups.length > o.length && <p className="mt-2 text-xs text-muted">Showing 40 of {groups.length}. Use the filters or the Excel file for the rest.</p>}</div>;
}
function VaComponent({ label, groups }) {
    return <div className="mt-3 overflow-x-auto rounded-xl ring-1 ring-line"><table className="w-full min-w-[760px] text-sm"><thead><tr className="border-b border-line text-left text-muted"><th className="px-3 py-2 font-medium">{label}</th><th className="px-3 py-2 text-right font-medium">Ratings</th><th className="px-3 py-2 text-right font-medium">Students</th>{p.map((t)=><th key={t.key} className="px-3 py-2 text-right font-medium">{t.label}</th>)}<th className="px-3 py-2 text-right font-medium" title="Median active time per card">Time</th></tr></thead><tbody className="tabular-nums">{groups.map((t)=><tr key={t.name} className="border-b border-line last:border-0"><td className="max-w-[18rem] truncate px-3 py-2 font-semibold text-ink">{t.name}</td><td className="px-3 py-2 text-right text-muted">{t.ratings}</td><td className="px-3 py-2 text-right text-muted">{t.students}</td>{p.map((h)=><td key={h.key} className={d_1("px-3 py-2 text-right", h.key === "overall_quality" && "font-semibold")}>{_e(t.mean[h.key])}</td>)}<td className="px-3 py-2 text-right text-muted">{Mn(t.seconds)}</td></tr>)}</tbody></table></div>;
}
function Ba1Component({ counts }) {
    const r = counts.reduce((acc, count)=>acc + count, 0);
    const t = Math.max(1, ...counts);
    return <div className="mt-4"><div className="flex h-44 items-end gap-3" role="img" aria-label={counts.map((h, l)=>`${l}: ${h}`).join(", ")}>{counts.map((h, l)=><div key={l} className="group relative flex h-full flex-1 flex-col justify-end" title={`${l} ${y[l].toLowerCase()}: ${h} (${r ? Math.round(h / r * 100) : 0}%)`}><span className="mb-1 text-center text-sm font-semibold tabular-nums text-ink">{h ? `${Math.round(h / r * 100)}%` : ""}</span><span className="block rounded-t" style={{
            height: `${h / t * 100}%`,
            minHeight: h ? 4 : 0,
            background: x[l]
        }}/></div>)}</div><div className="mt-2 flex gap-3 border-t border-line pt-2">{counts.map((h, l)=><div key={l} className="flex-1 text-center"><div className="text-sm font-semibold tabular-nums text-ink">{l}</div><div className="text-[11px] text-muted">{y[l]}</div><div className="text-[11px] tabular-nums text-faint">{h} {h === 1 ? "rating" : "ratings"}</div></div>)}</div></div>;
}
const wa = [
    {
        id: "low",
        label: "Lowest overall first"
    },
    {
        id: "high",
        label: "Highest overall first"
    },
    {
        id: "most",
        label: "Most ratings"
    },
    {
        id: "comments",
        label: "Most comments"
    }
];
function AComponent({ rows, data }) {
    const [t, setT] = r_1.useState("low");
    const [l, setL] = r_1.useState("");
    const [s, setS] = r_1.useState(null);
    const [m, setM] = r_1.useState(15);
    const x = r_1.useMemo(()=>Wn(rows, data.cards, data.sets), [
        rows,
        data
    ]);
    const c = r_1.useMemo(()=>{
        const d = l.trim().toLowerCase();
        const a = d ? x.filter((f)=>`${f.card.front} ${f.card.back} ${f.card.id} ${f.set?.topic ?? ""}`.toLowerCase().includes(d)) : x;
        const b = (f)=>f.mean.overall_quality ?? -1;
        return [
            ...a
        ].sort((f, v)=>{
            switch(t){
                case "low":
                    return b(f) - b(v);
                case "high":
                    return b(v) - b(f);
                case "most":
                    return v.ratings - f.ratings;
                default:
                    return v.comments.length - f.comments.length;
            }
        });
    }, [
        x,
        t,
        l
    ]);
    return <Panel className="mt-4"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold text-ink">Cards</h2><div className="flex flex-wrap gap-2"><I_1 aria-label="Search cards" placeholder="Search questions and answers" value={l} onChange={(d)=>{
        setL(d.target.value);
        setM(15);
    }} className="w-60"/><S aria-label="Sort cards" value={t} onChange={(d)=>setT(d.target.value)} className="w-auto">{wa.map((d)=><option key={d.id} value={d.id}>{d.label}</option>)}</S></div></div><p className="mt-1 text-sm text-muted">{c.length.toLocaleString()} rated</p><ul className="mt-3 divide-y divide-line rounded-xl ring-1 ring-line">{c.slice(0, m).map((d)=><li key={d.card.id}><button className="grid w-full grid-cols-[minmax(0,1fr)_7rem_3rem] items-center gap-3 px-3 py-2.5 text-left hover:bg-page" aria-expanded={s === d.card.id} onClick={()=>setS(s === d.card.id ? null : d.card.id)}><span className="min-w-0"><span className="block truncate text-[15px] text-ink">{d.card.front.replace(/\$+/g, "")}</span><span className="block truncate text-xs text-muted">{d.card.id} · {d.card.model || d.card.agent || "unknown"} · {d.set?.source || "no source"} · {d.set?.id} {d.set?.topic} · {d.ratings} {d.ratings === 1 ? "rating" : "ratings"}{d.comments.length > 0 && <> · <Dr1 className="inline h-3 w-3" aria-label="comments"/> {d.comments.length}</>}</span></span><span className="h-2 overflow-hidden rounded-full bg-line" aria-hidden><span className="block h-full rounded-full bg-brand-700" style={{
            width: `${(d.mean.overall_quality ?? 0) / 5 * 100}%`
        }}/></span><span className="text-right text-[15px] font-semibold tabular-nums text-ink">{_e(d.mean.overall_quality, 1)}</span></button>{s === d.card.id && <div className="grid gap-4 border-t border-line bg-page px-4 py-4 md:grid-cols-2"><div><Oe text={d.card.front} className="prose-card font-semibold text-ink"/><Oe text={d.card.back} className="prose-card mt-2 text-muted"/></div><div><dl className="grid grid-cols-[8rem_minmax(0,1fr)_2.5rem] items-center gap-x-3 gap-y-1.5 text-sm">{p.map((v)=><div key={v.key} className="contents"><dt className="text-ink">{v.label}</dt><dd className="h-1.5 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-brand-700" style={{
                width: `${(d.mean[v.key] ?? 0) / 5 * 100}%`
            }}/></dd><dd className="text-right font-semibold tabular-nums">{_e(d.mean[v.key], 1)}</dd></div>)}</dl>{d.comments.length > 0 && <ul className="mt-3 space-y-1.5">{d.comments.map((v, y)=><li key={y} className="rounded-lg bg-panel px-3 py-2 text-sm text-ink ring-1 ring-line">{v}</li>)}</ul>}</div></div>}</li>)}</ul>{c.length > m && <B_1 className="mt-3" variant="ghost" onClick={()=>setM((d)=>d + 30)}>Show more</B_1>}</Panel>;
}
function KaComponent({ data, reviews, keepSet }) {
    const h = r_1.useMemo(()=>Nn(data.points, data.cards, reviews.points, keepSet), [
        data.points,
        data.cards,
        reviews.points,
        keepSet
    ]);
    const l = r_1.useMemo(()=>zr(data.points, reviews.points, keepSet), [
        data.points,
        reviews.points,
        keepSet
    ]);
    const o = r_1.useMemo(()=>Cn(reviews.sets, keepSet), [
        reviews.sets,
        keepSet
    ]);
    const s = (m, g)=>{
        if (g) {
            return `${Math.round(m / g * 100)}%`;
        }
        return "–";
    };
    const size = new Set(data.points.filter((m)=>keepSet(m.set_id)).map((m)=>m.set_id)).size;
    return <Panel className="mt-4"><h2 className="text-lg font-semibold text-ink">Key points coverage</h2><p className="mt-1 text-sm text-muted">{size ? `${size} set${size === 1 ? "" : "s"} with key points. ` : "No set has key points yet: add them on the Cards page. "}The AI check is what an AI judged; evaluators judge it at the end of each set (yes = 1, partly = 0.5, no = 0).</p>{h.length > 0 && <div className="mt-3 overflow-x-auto rounded-xl ring-1 ring-line"><table className="w-full min-w-[640px] text-sm"><thead><tr className="border-b border-line text-left text-muted"><th className="px-3 py-2 font-medium">AI model</th><th className="px-3 py-2 text-right font-medium">Key points</th><th className="px-3 py-2 text-right font-medium">AI check: covered</th><th className="px-3 py-2 text-right font-medium">Starred covered</th><th className="px-3 py-2 text-right font-medium">Evaluators: coverage</th><th className="px-3 py-2 text-right font-medium">Answers</th></tr></thead><tbody className="tabular-nums">{h.map((m)=><tr key={m.model} className="border-b border-line last:border-0"><td className="px-3 py-2 font-semibold text-ink">{m.model}</td><td className="px-3 py-2 text-right text-muted">{m.points}</td><td className="px-3 py-2 text-right">{s(m.aiCovered, m.points)}</td><td className="px-3 py-2 text-right">{s(m.starredCovered, m.starred)}</td><td className="px-3 py-2 text-right font-semibold">{m.evalScore === null ? "–" : `${Math.round(m.evalScore * 100)}%`}</td><td className="px-3 py-2 text-right text-muted">{m.evalN}</td></tr>)}</tbody></table></div>}{(l.starredN > 0 || l.otherN > 0) && <p className="mt-3 text-sm text-ink">How important evaluators found the points, 0 to 5: starred points <strong>{_e(l.starred)}</strong> ({l.starredN} answer{l.starredN === 1 ? "" : "s"}), other points <strong>{_e(l.other)}</strong> ({l.otherN} answer{l.otherN === 1 ? "" : "s"}).</p>}{o.length > 0 && <details className="mt-3 group"><summary className="inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-brand-700"><Hn1 className="h-4 w-4 transition-transform group-open:rotate-180"/> Missing points written by evaluators ({o.length})</summary><ul className="mt-2 space-y-2">{o.map((m)=><li key={`${m.participant_id}|${m.set_id}`} className="rounded-lg bg-page px-3 py-2 text-sm"><span className="text-muted">{m.set_id} {data.sets.find((x)=>x.id === m.set_id)?.topic} · {m.participant_id}</span><p className="mt-0.5 whitespace-pre-wrap text-ink">{m.missing}</p></li>)}</ul></details>}</Panel>;
}
function JaComponent({ data, ratings, follow, keepSet, say }) {
    const o = Number(data.settings.followup_days ?? 7) || 0;
    const s = r_1.useMemo(()=>{
        const c = new Map(data.cards.map((f)=>[
                f.id,
                f.set_id
            ]));
        const map = new Map;
        for (const f of ratings){
            const v = c.get(f.card_id);
            if (!v) {
                continue;
            }
            const y = `${f.participant_id}|${v}`;
            const k = f.rated_at ?? f.received_at;
            if (!map.has(y) || k < map.get(y)) {
                map.set(y, k);
            }
        }
        const a = new Set(follow.answers.map((f)=>`${f.participant_id}|${f.set_id}`));
        const b = Date.now() - o * 86400000;
        return follow.people.filter((f)=>f.email).map((p_2)=>({
                p: p_2,
                sets: [
                    ...map
                ].filter(([v, y])=>v.startsWith(`${p_2.participant_id}|`) && !a.has(v) && new Date(y).getTime() <= b).map(([v])=>v.split("|")[1])
            })).filter((f)=>f.sets.length);
    }, [
        ratings,
        data.cards,
        follow,
        o
    ]);
    const i = follow.answers.filter((c)=>keepSet(c.set_id) && !c.answers.skipped);
    const m = (c)=>{
        const d = i.map((a)=>a.answers[c]).filter((a)=>typeof a === "number");
        if (d.length) {
            return d.reduce((acc, item)=>acc + item, 0) / d.length;
        }
        return null;
    };
    const g = (token)=>`${window.location.origin}${window.location.pathname}#followup=${token}`;
    const x = (c, sets)=>{
        const b = `Hello,

Some days ago you rated flashcards in our study (${sets.map((f)=>data.sets.find((y)=>y.id === f)?.topic ?? f).join(", ")}). Could you answer a few short questions about them? It takes about a minute:

${g(c.token)}

Thank you!`;
        return `mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent("A few quick questions about the flashcards")}&body=${encodeURIComponent(b)}`;
    };
    return <Panel className="mt-4"><h2 className="text-lg font-semibold text-ink">Follow-up survey</h2><p className="mt-1 text-sm text-muted">Asked {o} day{o === 1 ? "" : "s"} after an evaluator first rates a set (change this in Settings). {(()=>{
        const length = follow.people.filter((d)=>d.email).length;
        return `${length} evaluator${length === 1 ? "" : "s"} left an email`;
    })()}; the others see the survey when they come back.</p>{s.length > 0 && <div className="mt-3"><h3 className="text-sm font-semibold text-ink">Due now, with an email ({s.length})</h3><ul className="mt-1 divide-y divide-line rounded-xl ring-1 ring-line">{s.map(({ p, sets })=><li key={p.participant_id} className="flex flex-wrap items-center gap-3 px-3 py-2 text-sm"><span className="min-w-0 flex-1"><span className="font-semibold text-ink">{p.email}</span> <span className="text-muted">· {p.participant_id} · {sets.length} set{sets.length === 1 ? "" : "s"}</span></span><a className="inline-flex h-8 items-center rounded-full bg-brand-700 px-3 text-sm font-medium text-white hover:bg-brand-800" href={x(p, sets)}>Email</a><B_1 size="sm" variant="ghost" onClick={()=>void navigator.clipboard.writeText(g(p.token)).then(()=>say("Survey link copied."))}>Copy link</B_1></li>)}</ul></div>}<p className="mt-3 text-sm text-ink">{i.length ? <>{i.length} answer{i.length === 1 ? "" : "s"}{follow.answers.length > i.length ? ` (${follow.answers.length - i.length} skipped)` : ""}. Studied the topic since: {Math.round(i.filter((c)=>c.answers.studied === "yes").length / i.length * 100)}%. Importance {_e(m("importance"))}, still remember {_e(m("remember"))}, flashcards useful {_e(m("useful"))} (0 to 5).</> : "No answers yet."}</p><SurveyAnswers data={data} answers={follow.answers.filter((c)=>keepSet(c.set_id))}/></Panel>;
}
/** Every follow-up survey answer, newest first. */
function SurveyAnswers({ data, answers }) {
    const topics = new Map(data.sets.map((x)=>[
            x.id,
            x.topic
        ]));
    const rows = [
        ...answers
    ].sort((a, b)=>(b.created_at ?? "").localeCompare(a.created_at ?? ""));
    const cell = (v)=>typeof v === "number" ? v : "–";
    if (!rows.length) {
        return null;
    }
    return <details className="mt-4 group"><summary className="cursor-pointer text-sm font-semibold text-ink">All answers ({rows.length})</summary><div className="mt-2 overflow-x-auto rounded-xl ring-1 ring-line"><table className="w-full min-w-[760px] text-sm"><thead><tr className="border-b border-line text-left text-muted"><th className="px-3 py-2 font-medium">Evaluator</th><th className="px-3 py-2 font-medium">Set</th><th className="px-3 py-2 font-medium">Studied since</th><th className="px-3 py-2 text-right font-medium">Importance</th><th className="px-3 py-2 text-right font-medium">Still remember</th><th className="px-3 py-2 text-right font-medium">Cards useful</th><th className="px-3 py-2 font-medium">Comment</th><th className="px-3 py-2 font-medium">Answered</th></tr></thead><tbody>{rows.map((a)=><tr key={`${a.participant_id}|${a.set_id}`} className="border-b border-line last:border-0 align-top"><td className="whitespace-nowrap px-3 py-2 font-medium text-ink">{a.participant_id}</td><td className="px-3 py-2"><span className="text-muted">{a.set_id}</span> {topics.get(a.set_id) ?? ""}</td>{a.answers.skipped ? <td colSpan={5} className="px-3 py-2 text-muted">Skipped the survey</td> : <><td className="px-3 py-2">{a.answers.studied ?? "–"}</td><td className="px-3 py-2 text-right tabular-nums">{cell(a.answers.importance)}</td><td className="px-3 py-2 text-right tabular-nums">{cell(a.answers.remember)}</td><td className="px-3 py-2 text-right tabular-nums">{cell(a.answers.useful)}</td><td className="max-w-[22rem] px-3 py-2 text-ink">{a.answers.comment || <span className="text-muted">–</span>}</td></>}<td className="whitespace-nowrap px-3 py-2 text-muted">{a.created_at ? new Date(a.created_at).toLocaleDateString() : "–"}</td></tr>)}</tbody></table></div></details>;
}

/** Below this many active seconds, a fully scored card counts as a quick rating. */
const QUICK_SECONDS = 5;

/** How long each evaluator spends per card, and who rates suspiciously fast. */
function RatingTime({ rows }) {
    const people = r_1.useMemo(()=>{
        const map = new Map();
        for (const r of rows){
            const p = map.get(r.participant_id) ?? {
                id: r.participant_id,
                ratings: 0,
                timed: [],
                quick: 0
            };
            p.ratings += 1;
            if (typeof r.seconds === "number" && r.seconds > 0) {
                p.timed.push(r.seconds);
                if (r.complete && r.seconds < QUICK_SECONDS) {
                    p.quick += 1;
                }
            }
            map.set(r.participant_id, p);
        }
        return [
            ...map.values()
        ].map((p)=>({
                ...p,
                total: p.timed.reduce((a, b)=>a + b, 0),
                median: Ln(p.timed),
                share: p.timed.length ? p.quick / p.timed.length : 0
            })).sort((a, b)=>b.share - a.share || a.id.localeCompare(b.id));
    }, [
        rows
    ]);
    const timed = ut(rows);
    const quick = people.reduce((a, p)=>a + p.quick, 0);
    const flagged = people.filter((p)=>p.timed.length >= 5 && p.share >= 0.3);
    return <Panel className="mt-4"><h2 className="text-lg font-semibold text-ink">Rating time</h2><p className="mt-1 max-w-[70ch] text-sm text-muted">Active time on each card, from showing it to scoring it. Time on other tabs, or with no mouse or keyboard use for 2 minutes, is not counted. A quick rating is a fully scored card in under {QUICK_SECONDS} seconds.</p><dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4"><VeComponent label="Timed ratings" value={timed.length.toLocaleString()} note={`of ${rows.length.toLocaleString()} ratings`}/><VeComponent label="Median per card" value={Mn(Ln(timed))} note="all evaluators"/><VeComponent label="Total rating time" value={Mn(timed.reduce((a, b)=>a + b, 0))} note="all evaluators"/><VeComponent label="Quick ratings" value={quick.toLocaleString()} note={flagged.length ? `${flagged.length} evaluator${flagged.length === 1 ? "" : "s"} flagged` : "no one flagged"}/></dl>{people.length > 0 && <details className="mt-4" open={flagged.length > 0}><summary className="cursor-pointer text-sm font-semibold text-ink">Per evaluator ({people.length})</summary><div className="mt-2 overflow-x-auto rounded-xl ring-1 ring-line"><table className="w-full min-w-[620px] text-sm"><thead><tr className="border-b border-line text-left text-muted"><th className="px-3 py-2 font-medium">Evaluator</th><th className="px-3 py-2 text-right font-medium">Ratings</th><th className="px-3 py-2 text-right font-medium">Median per card</th><th className="px-3 py-2 text-right font-medium">Total time</th><th className="px-3 py-2 text-right font-medium">Quick ratings</th><th className="px-3 py-2 font-medium"></th></tr></thead><tbody>{people.map((p)=><tr key={p.id} className="border-b border-line last:border-0"><td className="whitespace-nowrap px-3 py-2 font-medium text-ink">{p.id}</td><td className="px-3 py-2 text-right tabular-nums">{p.ratings}</td><td className="px-3 py-2 text-right tabular-nums">{Mn(p.median)}</td><td className="px-3 py-2 text-right tabular-nums">{Mn(p.total)}</td><td className="px-3 py-2 text-right tabular-nums">{p.quick}{p.timed.length ? ` (${Math.round(p.share * 100)}%)` : ""}</td><td className="px-3 py-2">{p.timed.length >= 5 && p.share >= 0.3 && <span className="rounded-full bg-warn-soft px-2 py-0.5 text-xs font-medium text-warn">Check: many quick ratings</span>}</td></tr>)}</tbody></table></div></details>}</Panel>;
}

const OWN_CRITERIA = [
    [
        "correctness",
        "Correctness"
    ],
    [
        "faithfulness",
        "Faithfulness"
    ],
    [
        "source_match",
        "Source"
    ],
    [
        "one_idea",
        "One idea"
    ],
    [
        "clarity",
        "Clarity"
    ],
    [
        "worth_learning",
        "Worth learning"
    ],
    [
        "overall_quality",
        "Overall quality"
    ]
];

/** Students' scores for the flashcards the AI made from their own notes ("My flashcards"). */
function StudentOwnRatings({ rows }) {
    const mean = (k)=>{
        const v = rows.map((r)=>r[k]).filter((x)=>typeof x === "number");
        return v.length ? v.reduce((a, b)=>a + b, 0) / v.length : null;
    };
    const fmt = (x)=>x === null ? "–" : x.toFixed(2);
    const students = new Set(rows.map((r)=>r.participant_id)).size;
    const sets = new Set(rows.map((r)=>r.deck_id)).size;
    const timed = rows.map((r)=>r.seconds).filter((x)=>typeof x === "number" && x > 0);
    const sorted = [
        ...rows
    ].sort((a, b)=>(b.rated_at ?? "").localeCompare(a.rated_at ?? ""));
    return <Panel className="mt-4"><h2 className="text-lg font-semibold text-ink">Students' own flashcards</h2><p className="mt-1 max-w-[70ch] text-sm text-muted">Scores students gave, from 0 to 5, to the cards the AI made from notes they uploaded in “My flashcards”. Rating is optional for them, and these are not part of the main study.</p>{rows.length === 0 ? <p className="mt-3 text-sm text-muted">No ratings yet.</p> : <><dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4"><VeComponent label="Rated cards" value={rows.length.toLocaleString()} note={`${students} student${students === 1 ? "" : "s"}, ${sets} set${sets === 1 ? "" : "s"}`}/><VeComponent label="Overall quality" value={fmt(mean("overall_quality"))} note="mean, 0 to 5"/><VeComponent label="Worth learning" value={fmt(mean("worth_learning"))} note="mean, 0 to 5"/><VeComponent label="Time per card" value={Mn(Ln(timed))} note={timed.length ? `median of ${timed.length}` : "not recorded yet"}/></dl><div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink">{OWN_CRITERIA.map(([k, label])=><span key={k}><span className="text-muted">{label}</span> <span className="font-semibold tabular-nums">{fmt(mean(k))}</span></span>)}</div><details className="mt-4"><summary className="cursor-pointer text-sm font-semibold text-ink">All ratings ({rows.length})</summary><div className="mt-2 overflow-x-auto rounded-xl ring-1 ring-line"><table className="w-full min-w-[900px] text-sm"><thead><tr className="border-b border-line text-left text-muted"><th className="px-3 py-2 font-medium">Student</th><th className="px-3 py-2 font-medium">Set</th><th className="px-3 py-2 font-medium">Card</th>{OWN_CRITERIA.map(([k, label])=><th key={k} className="px-2 py-2 text-right font-medium">{label}</th>)}<th className="px-3 py-2 text-right font-medium">Time</th><th className="px-3 py-2 font-medium">Comment</th></tr></thead><tbody>{sorted.map((r)=><tr key={`${r.participant_id}|${r.deck_id}|${r.card_index}`} className="border-b border-line last:border-0 align-top"><td className="whitespace-nowrap px-3 py-2 font-medium text-ink">{r.participant_id}</td><td className="max-w-[12rem] truncate px-3 py-2" title={r.file_name}>{r.file_name}</td><td className="max-w-[20rem] px-3 py-2 text-ink">{r.card_index + 1}. {r.front}</td>{OWN_CRITERIA.map(([k])=><td key={k} className="px-2 py-2 text-right tabular-nums">{typeof r[k] === "number" ? r[k] : "–"}</td>)}<td className="px-3 py-2 text-right tabular-nums">{r.seconds ? Mn(r.seconds) : "–"}</td><td className="max-w-[18rem] px-3 py-2 text-ink">{r.comment || <span className="text-muted">–</span>}</td></tr>)}</tbody></table></div></details></>}</Panel>;
}

function CtComponent({ id, checked, onChange, label: label_1, hint }) {
    return <label htmlFor={id} className="flex cursor-pointer items-start gap-3"><button id={id} role="switch" aria-checked={checked} onClick={()=>onChange(!checked)} className={d_1("mt-0.5 h-6 w-11 shrink-0 rounded-full p-0.5 transition-colors", checked ? "bg-brand-700" : "bg-line-strong")}><span className={d_1("block h-5 w-5 rounded-full bg-white shadow transition-transform", checked && "translate-x-5")}/></button><span><span className="block text-[15px] font-medium text-ink">{label_1}</span>{hint && <span className="block text-sm text-muted">{hint}</span>}</span></label>;
}
function SaComponent({ data, reload, say }) {
    const [h, setH] = r_1.useState(data.settings);
    const [o, setO] = r_1.useState(false);
    const i = (x, c)=>setH((d)=>({
                ...d,
                [x]: c
            }));
    const m = Object.keys(h).some((x)=>h[x] !== data.settings[x]);
    const g = async (x, c)=>{
        setO(true);
        try {
            await b_1.upsert("settings", x.map((d)=>({
                    key: d,
                    value: h[d] ?? ""
                })));
            await reload([
                "settings"
            ]);
            say(c);
        } catch (error) {
            say(f_1(error), true);
        } finally{
            setO(false);
        }
    };
    return <><PageTitle title="Settings"/><div className="grid gap-5 lg:grid-cols-2"><Panel title="Student page"><div className="space-y-4"><We1 label="Title" htmlFor="st-title"><I_1 id="st-title" value={h.title} onChange={(x)=>i("title", x.target.value)}/></We1><CtComponent id="st-open" checked={h.open !== "no"} onChange={(x)=>i("open", x ? "yes" : "no")} label="Study is open" hint="When off, no new scores are accepted."/><CtComponent id="st-shuffle" checked={h.shuffle !== "no"} onChange={(x)=>i("shuffle", x ? "yes" : "no")} label="Shuffle card order for each student" hint=""/><We1 label="Follow-up survey after (days)" htmlFor="st-followup" hint="Evaluators get a short survey about each set this many days after rating it. 0 asks straight away (for trying it out)."><I_1 id="st-followup" type="number" min={0} max={365} value={h.followup_days ?? "7"} onChange={(x)=>i("followup_days", x.target.value)} className="w-28"/></We1><B_1 variant="primary" disabled={o || !m} onClick={()=>void g([
            "title",
            "open",
            "shuffle",
            "followup_days"
        ], "Saved.")}>Save</B_1></div></Panel><Panel title="Making cards"><div className="space-y-4"><We1 label="Flashcards per set, from each AI" htmlFor="st-n"><I_1 id="st-n" type="number" min={1} max={50} value={h.cards_per_set} onChange={(x)=>i("cards_per_set", x.target.value)} className="w-28"/></We1><We1 label="Prompt" htmlFor="st-prompt" hint="{n}, {topic} and {notes} are filled in. Keep the <card> format."><Ye id="st-prompt" value={h.prompt} onChange={(x)=>i("prompt", x.target.value)} className="min-h-[16rem] font-mono text-[13px]"/></We1>{!h.prompt.includes("{notes}") && <N tone="warn">The prompt is missing {"{notes}"}.</N>}<div className="flex flex-wrap gap-2"><B_1 variant="primary" disabled={o || !m} onClick={()=>void g([
            "cards_per_set",
            "prompt"
        ], "Saved.")}>Save</B_1>{h.prompt !== DEFAULT_PROMPT && <B_1 variant="ghost" onClick={()=>i("prompt", DEFAULT_PROMPT)}>Restore default prompt</B_1>}</div></div></Panel></div><FaComponent data={data} reload={reload} say={say}/><NaComponent agents={data.agents} reload={reload} say={say}/><CaComponent secrets={data.secrets} reload={reload} say={say}/><EaComponent reload={reload} say={say}/></>;
}
const sn = [
    ...Object.entries(g_2).map(([e, r])=>({
            value: e,
            label: r.label
        }))
];
function NaComponent({ agents, reload, say }) {
    const [h, setH] = r_1.useState(()=>agents.filter((c)=>c.service !== "manual"));
    r_1.useEffect(()=>{
        setH((c)=>agents.filter((d)=>d.service !== "manual").map((d)=>c.find((a)=>a.id === d.id && JSON.stringify(a) !== JSON.stringify(d)) ?? d));
    }, [
        agents
    ]);
    const [o, setO] = r_1.useState(null);
    const i = (c, d)=>setH((a)=>a.map((b)=>{
                if (b.id === c) {
                    return {
                        ...b,
                        ...d
                    };
                }
                return b;
            }));
    const m = (c)=>JSON.stringify(c) !== JSON.stringify(agents.find((d)=>d.id === c.id));
    const g = (c, d)=>void c().then(()=>reload([
                "agents"
            ])).then(()=>say(d)).catch((a)=>say(f_1(a), true));
    return <Panel className="mt-5" title="AI models"><div className="overflow-x-auto"><table className="w-full min-w-[720px] text-[15px]"><thead><tr className="text-left text-sm text-muted"><th className="pb-2 pr-3 font-medium">On</th><th className="pb-2 pr-3 font-medium">Name</th><th className="pb-2 pr-3 font-medium">Service</th><th className="pb-2 pr-3 font-medium">Model</th><th className="pb-2"/></tr></thead><tbody>{h.map((c)=><tr key={c.id} className="border-t border-line"><td className="py-2 pr-3"><input type="checkbox" aria-label={`Use ${c.name}`} className="h-4 w-4 accent-[var(--brand-700)]" checked={c.enabled} onChange={(a)=>i(c.id, {
                enabled: a.target.checked
            })}/></td><td className="py-2 pr-3 font-medium text-ink">{c.name}</td><td className="py-2 pr-3"><S aria-label={`Service for ${c.name}`} value={c.service} onChange={(a)=>i(c.id, {
                service: a.target.value
            })}>{sn.map((a)=><option key={a.value} value={a.value}>{a.label}</option>)}</S></td><td className="py-2 pr-3"><I_1 aria-label={`Model for ${c.name}`} value={c.model} placeholder={g_2[c.service]?.example} onChange={(a)=>i(c.id, {
                model: a.target.value
            })}/></td><td className="whitespace-nowrap py-2 text-right">{m(c) && <B_1 size="sm" variant="primary" onClick={()=>g(()=>b_1.update("agents", {
                    id: c.id
                }, {
                    enabled: c.enabled,
                    service: c.service,
                    model: c.model.trim()
                }), `${c.name} saved.`)}>Save</B_1>}<B_1 size="icon" variant="ghost" aria-label={`Remove ${c.name}`} title="Remove (its flashcards stay)" onClick={()=>g(()=>b_1.remove("agents", {
                    id: c.id
                }), `${c.name} removed. Its cards stay.`)}><T className="h-4 w-4"/></B_1></td></tr>)}{o && <tr className="border-t border-line"><td className="py-2 pr-3"><input type="checkbox" aria-label="Use the new AI" className="h-4 w-4 accent-[var(--brand-700)]" checked={o.enabled} onChange={(c)=>setO({
            ...o,
            enabled: c.target.checked
        })}/></td><td className="py-2 pr-3"><I_1 aria-label="New AI name" autoFocus value={o.name} placeholder="GPT" onChange={(c)=>setO({
            ...o,
            name: c.target.value
        })}/></td><td className="py-2 pr-3"><S aria-label="Service for the new AI" value={o.service} onChange={(c)=>setO({
            ...o,
            service: c.target.value
        })}>{sn.map((c)=><option key={c.value} value={c.value}>{c.label}</option>)}</S></td><td className="py-2 pr-3"><I_1 aria-label="Model for the new AI" value={o.model} placeholder={g_2[o.service]?.example} onChange={(c)=>setO({
            ...o,
            model: c.target.value
        })}/></td><td className="whitespace-nowrap py-2 text-right"><B_1 size="sm" variant="primary" disabled={!o.name.trim() || agents.some((c)=>c.name === o.name.trim())} onClick={()=>g(async ()=>{
            await b_1.insert("agents", [
                {
                    ...o,
                    name: o.name.trim(),
                    model: o.model.trim()
                }
            ]);
            setO(null);
        }, `${o.name.trim()} added.`)}>Add</B_1><B_1 size="sm" variant="ghost" onClick={()=>setO(null)}>Cancel</B_1></td></tr>}</tbody></table></div>{!o && <B_1 className="mt-3" variant="outline" onClick={()=>setO({
            name: "",
            service: "openai",
            model: "",
            enabled: true
        })}><P className="h-4 w-4"/> Add an AI</B_1>}</Panel>;
}
function CaComponent({ secrets, reload, say }) {
    const [h, setH] = r_1.useState({});
    const o = (s, i)=>void s().then(()=>reload([
                "secrets"
            ])).then(()=>{
            setH({});
            say(i);
        }).catch((m)=>say(f_1(m), true));
    return <Panel className="mt-5" title="API keys"><p className="-mt-1 mb-4 text-sm text-muted">Only admins can see these keys.</p><ul className="space-y-3">{Object.keys(g_2).map((s)=>{
        var g;
        const i = secrets.find((x)=>x.service === s)?.api_key ?? "";
        return <li key={s} className="grid items-center gap-2 sm:grid-cols-[16rem_minmax(0,1fr)_auto]"><span className="text-[15px] text-ink">{g_2[s].label}<a href={g_2[s].keyUrl} target="_blank" rel="noreferrer" className="ml-2 text-xs text-brand-700 underline">get a key</a></span><I_1 type="password" autoComplete="off" aria-label={`${g_2[s].label} API key`} value={h[s] ?? ""} placeholder={i ? `Saved, ends in ${i.slice(-4)}` : "Paste the key"} onChange={(x)=>setH((c)=>({
                    ...c,
                    [s]: x.target.value
                }))}/><span className="flex gap-1"><B_1 size="sm" variant="primary" disabled={!((g = h[s]) != null && g.trim())} onClick={()=>o(()=>b_1.upsert("secrets", [
                    {
                        service: s,
                        api_key: h[s].trim()
                    }
                ]), "Key saved.")}>Save</B_1>{i && <B_1 size="sm" variant="ghost" onClick={()=>o(()=>b_1.remove("secrets", {
                    service: s
                }), "Key removed.")}>Remove</B_1>}</span></li>;
    })}</ul></Panel>;
}
const Aa = [
    {
        id: "scores",
        label: "Delete all scores",
        what: "every student's scores. Notes and cards stay, so a new round of rating can start.",
        tables: [
            "ratings"
        ]
    },
    {
        id: "all",
        label: "Delete everything",
        what: "all notes, cards, scores and the card-making log. Settings, agents and API keys stay.",
        tables: [
            "ratings",
            "cards",
            "generation_log",
            "sets"
        ]
    }
];
function EaComponent({ reload, say }) {
    const [t, setT] = r_1.useState(null);
    const [l, setL] = r_1.useState("");
    const [s, setS] = r_1.useState(false);
    const m = async ()=>{
        if (t) {
            setS(true);
            try {
                for (const g of t.tables){
                    await b_1.clear(g);
                }
                await reload();
                say(`Done: ${t.label.toLowerCase().replace("delete", "deleted")}.`);
                setT(null);
                setL("");
            } catch (error) {
                say(f_1(error), true);
            } finally{
                setS(false);
            }
        }
    };
    return <Panel className="mt-5" title="Reset"><p className="-mt-1 text-sm text-muted">Cannot be undone. Download the results first.</p><div className="mt-3 flex flex-wrap gap-2">{Aa.map((g)=><B_1 key={g.id} variant={t?.id === g.id ? "danger" : "outline"} onClick={()=>{
            setT(g);
            setL("");
        }}>{g.label}</B_1>)}</div>{t && <div className="mt-4 rounded-xl bg-bad-soft p-4"><p className="text-[15px] text-ink"><b>{t.label}</b> removes {t.what}</p><label htmlFor="reset-confirm" className="mt-3 block text-sm text-ink">Type <b>RESET</b> to confirm</label><div className="mt-1 flex flex-wrap gap-2"><I_1 id="reset-confirm" value={l} onChange={(g)=>setL(g.target.value)} className="w-40" autoComplete="off"/><B_1 variant="danger" disabled={l !== "RESET" || s} onClick={()=>void m()}>{s ? "Deleting…" : t.label}</B_1><B_1 variant="ghost" onClick={()=>setT(null)}>Cancel</B_1></div></div>}</Panel>;
}
function FaComponent({ data, reload, say }) {
    const h = [
        "student_cards",
        "student_agent",
        "student_cards_n",
        "student_daily_limit",
        "student_daily_total"
    ];
    const [l, setL] = r_1.useState(()=>Object.fromEntries(h.map((_)=>[
                _,
                data.settings[_] ?? ""
            ])));
    const [s, setS] = r_1.useState(null);
    const [m, setM] = r_1.useState(false);
    r_1.useEffect(()=>{
        b_1.list("student_generations").then(setS).catch(()=>setS([]));
    }, []);
    const x = h.some((_)=>l[_] !== (data.settings[_] ?? ""));
    const c = data.agents.filter((_)=>_.service !== "manual");
    const d = data.agents.find((_)=>_.name === l.student_agent);
    const a = d ? d.model ? data.secrets.some((_)=>_.service === d.service) ? "" : `No API key for ${d.name}'s service yet (API keys, below).` : `${d.name} has no model name (AI models, below).` : "Choose an AI.";
    const b = Date.now() - 86400000;
    const f = (_)=>(_.step ?? "save") === "save";
    const v = (s ?? []).filter((_)=>new Date(_.created_at ?? 0).getTime() >= b);
    const y = (s ?? []).filter((_)=>!_.ok).slice(-3).reverse();
    const k = async ()=>{
        setM(true);
        try {
            await b_1.upsert("settings", h.map((_)=>({
                    key: _,
                    value: String(l[_] ?? "")
                })));
            await reload([
                "settings"
            ]);
            say("Saved.");
        } catch (error) {
            say(f_1(error), true);
        } finally{
            setM(false);
        }
    };
    return <Panel className="mt-5" title="Students' own flashcards"><p className="-mt-1 mb-4 text-sm text-muted">Students upload their own notes and get flashcards to study. These are not part of the study results.</p><div className="grid gap-4 md:grid-cols-2"><CtComponent id="sc-on" checked={l.student_cards === "yes"} onChange={(_)=>setL({
            ...l,
            student_cards: _ ? "yes" : "no"
        })} label="On" hint=""/><We1 label="AI" htmlFor="sc-agent"><S id="sc-agent" value={l.student_agent} onChange={(_)=>setL({
            ...l,
            student_agent: _.target.value
        })}>{!c.some((_)=>_.name === l.student_agent) && <option value={l.student_agent}>{l.student_agent || "Choose an AI"}</option>}{c.map((_)=><option key={_.id} value={_.name}>{_.name}{_.model ? ` (${_.model})` : ""}</option>)}</S></We1><We1 label="Key points per upload (at most)" htmlFor="sc-n"><I_1 id="sc-n" type="number" min={1} max={30} value={l.student_cards_n} onChange={(_)=>setL({
            ...l,
            student_cards_n: _.target.value
        })} className="w-28"/></We1><div className="grid grid-cols-2 gap-3"><We1 label="Uploads per student a day" htmlFor="sc-limit"><I_1 id="sc-limit" type="number" min={0} value={l.student_daily_limit} onChange={(_)=>setL({
            ...l,
            student_daily_limit: _.target.value
        })}/></We1><We1 label="Uploads for everyone a day" htmlFor="sc-total"><I_1 id="sc-total" type="number" min={0} value={l.student_daily_total} onChange={(_)=>setL({
            ...l,
            student_daily_total: _.target.value
        })}/></We1></div></div>{l.student_cards === "yes" && a && <N tone="warn" className="mt-4">{a}</N>}<div className="mt-4 flex flex-wrap items-center gap-3"><B_1 variant="primary" disabled={m || !x} onClick={()=>void k()}>Save</B_1>{s && <span className="text-sm text-muted">Last 24 hours: {an(v.filter((_)=>_.ok && f(_)).length, "deck")} made, {v.filter((_)=>!_.ok).length} failed AI requests. All time: {an(s.filter((_)=>_.ok && f(_)).length, "deck")}.</span>}</div>{y.length > 0 && <details className="mt-3 text-sm"><summary className="cursor-pointer text-brand-700">Latest errors</summary><ul className="mt-2 space-y-1 text-muted">{y.map((_)=><li key={_.id}>{new Date(_.created_at ?? 0).toLocaleString()} · {_.participant_id} · {_.file_name}: {_.error}</li>)}</ul></details>}</Panel>;
}
const an = (e, r)=>`${e} ${r}${e === 1 ? "" : "s"}`;
const on = [
    {
        id: "notes",
        label: "Notes"
    },
    {
        id: "cards",
        label: "Cards"
    },
    {
        id: "results",
        label: "Results"
    },
    {
        id: "settings",
        label: "Settings"
    }
];
async function Ia(e, r) {
    const t = (g)=>!e || !r || r.includes(g);
    const [h, l, o, secrets, i, m] = await Promise.all([
        t("sets") ? b_1.list("sets") : e.sets,
        t("cards") ? b_1.list("cards") : e.cards,
        t("agents") ? b_1.list("agents") : e.agents,
        t("secrets") ? b_1.list("secrets") : e.secrets,
        t("settings") ? b_1.list("settings") : Object.entries(e.settings).map(([g, x])=>({
                key: g,
                value: x
            })),
        t("points") ? b_1.list("key_points").catch(()=>[]) : e.points
    ]);
    m.sort((g, x)=>g.set_id.localeCompare(x.set_id) || g.position - x.position);
    h.sort((g, x)=>g.position - x.position || g.id.localeCompare(x.id, undefined, {
            numeric: true
        }));
    l.sort((g, x)=>(g.created_at ?? "").localeCompare(x.created_at ?? "") || g.id.localeCompare(x.id));
    o.sort((g, x)=>g.name.localeCompare(x.name));
    return {
        sets: h,
        cards: l,
        agents: o,
        secrets,
        points: m,
        settings: {
            ...DEFAULT_SETTINGS,
            ...Object.fromEntries(i.map((g)=>[
                    g.key,
                    g.value
                ]))
        }
    };
}
function BaComponent() {
    const [e, setE] = r_1.useState(null);
    const onDone = r_1.useCallback(async ()=>{
        const email = await b_1.signedInEmail();
        setE({
            email,
            admin: email ? await b_1.isAdmin().catch(()=>false) : false
        });
    }, []);
    r_1.useEffect(()=>{
        document.title = "Admin";
        onDone();
    }, [
        onDone
    ]);
    if (e) {
        if (e.email) {
            if (e.admin) {
                return <DaComponent email={e.email} onSignOut={()=>void b_1.signOut().then(onDone)}/>;
            }
            return <HnComponent><h1 className="text-2xl font-semibold text-ink">This account has no admin access</h1><p className="mt-2 text-[15px] text-muted">You are signed in as <b className="text-ink">{z(e.email)}</b>. To give it access, add <code>{e.email}</code> to the <code>admins</code> table in Supabase (Table Editor, admins, Insert row), then reload this page.</p><B_1 className="mt-5" variant="outline" onClick={()=>void b_1.signOut().then(onDone)}>Sign out</B_1></HnComponent>;
        }
        return <TaComponent onDone={onDone}/>;
    }
    return null;
}
function HnComponent({ children }) {
    return <div className="flex min-h-full items-center justify-center p-6"><div className="w-full max-w-md">{children}</div></div>;
}
function TaComponent({ onDone }) {
    const [r, setR] = r_1.useState("");
    const [h, setH] = r_1.useState("");
    const [o, setO] = r_1.useState("");
    const [i, setI] = r_1.useState(false);
    return <HnComponent><div className="flex items-center gap-2.5"><SnComponent/><span className="text-[17px] font-bold text-ink">Admin</span></div><h1 className="mt-8 text-3xl font-bold tracking-[-0.02em] text-ink">Admin sign in</h1><form className="mt-6 space-y-4" onSubmit={(g)=>{
        g.preventDefault();
        setI(true);
        setO("");
        b_1.signIn(r.trim(), h).then(onDone).catch((x)=>setO(f_1(x))).finally(()=>setI(false));
    }}><We1 label="Username" htmlFor="email"><I_1 id="email" autoComplete="username" autoCapitalize="none" spellCheck={false} value={r} onChange={(g)=>setR(g.target.value)} required className="h-10"/></We1><We1 label="Password" htmlFor="password"><I_1 id="password" type="password" autoComplete="current-password" value={h} onChange={(g)=>setH(g.target.value)} required className="h-10"/></We1>{o && <p className="text-sm text-bad" role="alert">{o}</p>}<B_1 type="submit" variant="primary" size="lg" className="w-full" disabled={i}>{i ? "Signing in…" : "Sign in"}</B_1></form><p className="mt-6 text-sm text-muted">Students do not need an account. <a href="#" className="text-brand-700 underline">Back to the flashcards</a></p></HnComponent>;
}
function DaComponent({ email, onSignOut }) {
    const [t, setT] = r_1.useState(()=>on.find((f)=>location.hash === `#admin/${f.id}`)?.id ?? "notes");
    const [l, setL] = r_1.useState(null);
    const [s, setS] = r_1.useState("");
    const [m, setM] = r_1.useState(null);
    const xRef = r_1.useRef(null);
    xRef.current = l;
    const reload = r_1.useCallback(async (b)=>{
        try {
            setL(await Ia(xRef.current, b));
            setS("");
        } catch (error) {
            setS(f_1(error));
        }
    }, []);
    r_1.useEffect(()=>void reload(), [
        reload
    ]);
    r_1.useEffect(()=>{
        history.replaceState(null, "", `#admin/${t}`);
    }, [
        t
    ]);
    r_1.useEffect(()=>{
        if (!m) {
            return;
        }
        const b = setTimeout(()=>setM(null), m.error ? 8000 : 4000);
        return ()=>clearTimeout(b);
    }, [
        m
    ]);
    const say = r_1.useCallback((b, error)=>setM({
            text: b,
            error
        }), []);
    const a = l && {
        data: l,
        reload,
        say,
        go: setT
    };
    return <div className="flex min-h-full flex-col"><header className="sticky top-0 z-20 border-b border-line bg-panel"><div className="mx-auto flex w-full max-w-[72rem] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-2.5 sm:px-8"><span className="flex items-center gap-2.5"><SnComponent/><span className="text-[17px] font-bold tracking-[-0.01em] text-ink">Admin</span></span><nav className="order-3 flex w-full gap-1 sm:order-none sm:w-auto" aria-label="Sections">{on.map((b)=><button key={b.id} onClick={()=>setT(b.id)} aria-current={t === b.id ? "page" : undefined} className={d_1("rounded-full px-3.5 py-1.5 text-[15px] font-medium", t === b.id ? "bg-brand-50 text-brand-700" : "text-muted hover:text-ink")}>{b.label}</button>)}</nav><div className="ml-auto flex items-center gap-1"><a href="#" target="_blank" rel="noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted hover:text-brand-700"><E className="h-4 w-4"/> Student page</a><span className="hidden text-sm text-faint md:inline">{z(email)}</span><B_1 size="sm" variant="ghost" onClick={onSignOut} title="Sign out"><Cr1 className="h-4 w-4"/> <span className="hidden lg:inline">Sign out</span></B_1></div></div></header>{b_1.mode === "demo" && <div className="bg-brand-50 px-4 py-1.5 text-center text-sm text-brand-800">Demo mode</div>}<main className="badge-pad mx-auto w-full max-w-[72rem] flex-1 px-5 pb-20 pt-8 sm:px-8">{s && <N tone="error">Could not load the study: {s}. If you just set up Supabase, check that setup.sql ran without errors. <button className="underline" onClick={()=>void reload()}>Try again</button></N>}{!a && !s && <p className="text-muted" role="status">Loading…</p>}{a && t === "notes" && <TrComponent {...a}/>}{a && t === "cards" && <SrComponent {...a}/>}{a && t === "results" && <XaComponent {...a}/>}{a && t === "settings" && <SaComponent {...a}/>}</main>{m && <div role={m.error ? "alert" : "status"} className={d_1("fixed bottom-6 left-1/2 z-30 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-2xl px-5 py-2.5 text-sm font-medium text-white shadow-lg", m.error ? "bg-bad" : "bg-ink")}>{m.text}</div>}</div>;
}
export function PageTitle({ title, intro, children }) {
    return <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[2rem] font-bold leading-tight tracking-[-0.02em] text-ink">{title}</h1>{intro && <p className="mt-1 max-w-[62ch] text-[15px] text-muted">{intro}</p>}</div>{children && <div className="flex flex-wrap gap-2">{children}</div>}</div>;
}
export function Panel({ title, children, className }) {
    return <section className={d_1("rounded-2xl bg-panel p-5 ring-1 ring-line sm:p-6", className)}>{title && <h2 className="mb-3 text-lg font-semibold text-ink">{title}</h2>}{children}</section>;
}
export { BaComponent as default };


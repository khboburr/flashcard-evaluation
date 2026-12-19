// Flashcard Evaluation: the evaluator page, results, "My flashcards" and the app shell.
// Rebuilt from the v14 build (Dec 2026) after the original source was lost; libraries come from npm.
import * as D1_exports from "react";
import fg from "react";
import * as G0 from "react-dom/client";
import { createClient as Zw } from "@supabase/supabase-js";
import qy from "katex";
import { clsx as X4 } from "clsx";
import { twMerge as x6 } from "tailwind-merge";
import { createLucideIcon as Se } from "lucide-react";
import "katex/dist/katex.min.css";
import "@fontsource-variable/literata";
import "@fontsource-variable/bricolage-grotesque";
import "./index.css";

/** Global object, and the default export of a CommonJS module (used by the bundled spreadsheet helpers). */
const t9 = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
function Xv(t) {
    if (t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default")) {
        return t.default;
    }
    return t;
}
const Cd1 = Se("ArrowLeft", [
    [
        "path",
        {
            d: "m12 19-7-7 7-7",
            key: "1l729n"
        }
    ],
    [
        "path",
        {
            d: "M19 12H5",
            key: "x3x0zl"
        }
    ]
]);
const Aa1 = Se("ArrowRight", [
    [
        "path",
        {
            d: "M5 12h14",
            key: "1ays0h"
        }
    ],
    [
        "path",
        {
            d: "m12 5 7 7-7 7",
            key: "xquz4c"
        }
    ]
]);
const A5 = Se("ChartColumn", [
    [
        "path",
        {
            d: "M3 3v16a2 2 0 0 0 2 2h16",
            key: "c24i48"
        }
    ],
    [
        "path",
        {
            d: "M18 17V9",
            key: "2bz60n"
        }
    ],
    [
        "path",
        {
            d: "M13 17V5",
            key: "1frdt8"
        }
    ],
    [
        "path",
        {
            d: "M8 17v-3",
            key: "17ska0"
        }
    ]
]);
const Ys = Se("Check", [
    [
        "path",
        {
            d: "M20 6 9 17l-5-5",
            key: "1gmf2c"
        }
    ]
]);
const N5 = Se("ChevronDown", [
    [
        "path",
        {
            d: "m6 9 6 6 6-6",
            key: "qrunsl"
        }
    ]
]);
const Jp = Se("ChevronLeft", [
    [
        "path",
        {
            d: "m15 18-6-6 6-6",
            key: "1wnfg3"
        }
    ]
]);
const Yp = Se("ChevronRight", [
    [
        "path",
        {
            d: "m9 18 6-6-6-6",
            key: "mthhwq"
        }
    ]
]);
const R5 = Se("CircleAlert", [
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ],
    [
        "line",
        {
            x1: "12",
            x2: "12",
            y1: "8",
            y2: "12",
            key: "1pkeuh"
        }
    ],
    [
        "line",
        {
            x1: "12",
            x2: "12.01",
            y1: "16",
            y2: "16",
            key: "4dfq90"
        }
    ]
]);
const J51 = Se("CloudOff", [
    [
        "path",
        {
            d: "m2 2 20 20",
            key: "1ooewy"
        }
    ],
    [
        "path",
        {
            d: "M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193",
            key: "yfwify"
        }
    ],
    [
        "path",
        {
            d: "M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07",
            key: "jlfiyv"
        }
    ]
]);
const O5 = Se("CloudUpload", [
    [
        "path",
        {
            d: "M12 13v8",
            key: "1l5pq0"
        }
    ],
    [
        "path",
        {
            d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
            key: "1pljnt"
        }
    ],
    [
        "path",
        {
            d: "m8 17 4-4 4 4",
            key: "1quai1"
        }
    ]
]);
const P5 = Se("Copy", [
    [
        "rect",
        {
            width: "14",
            height: "14",
            x: "8",
            y: "8",
            rx: "2",
            ry: "2",
            key: "17jyea"
        }
    ],
    [
        "path",
        {
            d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
            key: "zix9uf"
        }
    ]
]);
const I5 = Se("Download", [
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
            points: "7 10 12 15 17 10",
            key: "2ggqvy"
        }
    ],
    [
        "line",
        {
            x1: "12",
            x2: "12",
            y1: "15",
            y2: "3",
            key: "1vk2je"
        }
    ]
]);
const M5 = Se("ExternalLink", [
    [
        "path",
        {
            d: "M15 3h6v6",
            key: "1q9fwt"
        }
    ],
    [
        "path",
        {
            d: "M10 14 21 3",
            key: "gplh6r"
        }
    ],
    [
        "path",
        {
            d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
            key: "a6xqqp"
        }
    ]
]);
const Xp = Se("FilePlus2", [
    [
        "path",
        {
            d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
            key: "1pf5j1"
        }
    ],
    [
        "path",
        {
            d: "M14 2v4a2 2 0 0 0 2 2h4",
            key: "tnqrlb"
        }
    ],
    [
        "path",
        {
            d: "M3 15h6",
            key: "4e2qda"
        }
    ],
    [
        "path",
        {
            d: "M6 12v6",
            key: "1u72j0"
        }
    ]
]);
const Z51 = Se("FileText", [
    [
        "path",
        {
            d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
            key: "1rqfz7"
        }
    ],
    [
        "path",
        {
            d: "M14 2v4a2 2 0 0 0 2 2h4",
            key: "tnqrlb"
        }
    ],
    [
        "path",
        {
            d: "M10 9H8",
            key: "b1mrlr"
        }
    ],
    [
        "path",
        {
            d: "M16 13H8",
            key: "t4e002"
        }
    ],
    [
        "path",
        {
            d: "M16 17H8",
            key: "z1uh3a"
        }
    ]
]);
const Wh = Se("FileUp", [
    [
        "path",
        {
            d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
            key: "1rqfz7"
        }
    ],
    [
        "path",
        {
            d: "M14 2v4a2 2 0 0 0 2 2h4",
            key: "tnqrlb"
        }
    ],
    [
        "path",
        {
            d: "M12 12v6",
            key: "3ahymv"
        }
    ],
    [
        "path",
        {
            d: "m15 15-3-3-3 3",
            key: "15xj92"
        }
    ]
]);
const Qp = Se("Highlighter", [
    [
        "path",
        {
            d: "m9 11-6 6v3h9l3-3",
            key: "1a3l36"
        }
    ],
    [
        "path",
        {
            d: "m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4",
            key: "14a9rk"
        }
    ]
]);
const D5 = Se("LockKeyhole", [
    [
        "circle",
        {
            cx: "12",
            cy: "16",
            r: "1",
            key: "1au0dj"
        }
    ],
    [
        "rect",
        {
            x: "3",
            y: "10",
            width: "18",
            height: "12",
            rx: "2",
            key: "6s8ecr"
        }
    ],
    [
        "path",
        {
            d: "M7 10V7a5 5 0 0 1 10 0v3",
            key: "1pqi11"
        }
    ]
]);
const L5 = Se("Mail", [
    [
        "rect",
        {
            width: "20",
            height: "16",
            x: "2",
            y: "4",
            rx: "2",
            key: "18n3k1"
        }
    ],
    [
        "path",
        {
            d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
            key: "1ocrg3"
        }
    ]
]);
const $5 = Se("MessageSquarePlus", [
    [
        "path",
        {
            d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
            key: "1lielz"
        }
    ],
    [
        "path",
        {
            d: "M12 7v6",
            key: "lw1j43"
        }
    ],
    [
        "path",
        {
            d: "M9 10h6",
            key: "9gxzsh"
        }
    ]
]);
const B5 = Se("Minus", [
    [
        "path",
        {
            d: "M5 12h14",
            key: "1ays0h"
        }
    ]
]);
const U5 = Se("PanelLeftClose", [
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
    ],
    [
        "path",
        {
            d: "M9 3v18",
            key: "fh3hqa"
        }
    ],
    [
        "path",
        {
            d: "m16 15-3-3 3-3",
            key: "14y99z"
        }
    ]
]);
const F5 = Se("PanelLeftOpen", [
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
    ],
    [
        "path",
        {
            d: "M9 3v18",
            key: "fh3hqa"
        }
    ],
    [
        "path",
        {
            d: "m14 9 3 3-3 3",
            key: "8010ee"
        }
    ]
]);
const Zp = Se("Plus", [
    [
        "path",
        {
            d: "M5 12h14",
            key: "1ays0h"
        }
    ],
    [
        "path",
        {
            d: "M12 5v14",
            key: "s699le"
        }
    ]
]);
const Xo = Se("RefreshCw", [
    [
        "path",
        {
            d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
            key: "v9h5vc"
        }
    ],
    [
        "path",
        {
            d: "M21 3v5h-5",
            key: "1q7to0"
        }
    ],
    [
        "path",
        {
            d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
            key: "3uifl3"
        }
    ],
    [
        "path",
        {
            d: "M8 16H3v5",
            key: "1cv678"
        }
    ]
]);
const Q51 = Se("RotateCcw", [
    [
        "path",
        {
            d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
            key: "1357e3"
        }
    ],
    [
        "path",
        {
            d: "M3 3v5h5",
            key: "1xhq8a"
        }
    ]
]);
const H5 = Se("Sparkles", [
    [
        "path",
        {
            d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
            key: "4pj2yx"
        }
    ],
    [
        "path",
        {
            d: "M20 3v4",
            key: "1olli1"
        }
    ],
    [
        "path",
        {
            d: "M22 5h-4",
            key: "1gvqau"
        }
    ],
    [
        "path",
        {
            d: "M4 17v2",
            key: "vumght"
        }
    ],
    [
        "path",
        {
            d: "M5 18H3",
            key: "zchphs"
        }
    ]
]);
const V5 = Se("Trash2", [
    [
        "path",
        {
            d: "M3 6h18",
            key: "d0wm0j"
        }
    ],
    [
        "path",
        {
            d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
            key: "4alrt4"
        }
    ],
    [
        "path",
        {
            d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
            key: "v07s0e"
        }
    ],
    [
        "line",
        {
            x1: "10",
            x2: "10",
            y1: "11",
            y2: "17",
            key: "1uufr5"
        }
    ],
    [
        "line",
        {
            x1: "14",
            x2: "14",
            y1: "11",
            y2: "17",
            key: "xtxkd"
        }
    ]
]);
function ve(...t) {
    return x6(X4(t));
}
const k6 = ()=>new Date().toISOString();
function S6(t) {
    let e = t | 0;
    return ()=>{
        e = e + 1831565813 | 0;
        let r = Math.imul(e ^ e >>> 15, 1 | e);
        r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r;
        return ((r ^ r >>> 14) >>> 0) / 4294967296;
    };
}
function _6(t) {
    let e = 2166136261;
    for(let r = 0; r < t.length; r++){
        e ^= t.charCodeAt(r);
        e = Math.imul(e, 16777619);
    }
    return e | 0;
}
function E6(cards, e) {
    const r = cards.slice();
    const n = S6(e);
    for(let s = r.length - 1; s > 0; s--){
        const i = Math.floor(n() * (s + 1));
        [r[s], r[i]] = [
            r[i],
            r[s]
        ];
    }
    return r;
}
const If = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function T6(t) {
    const e = new Uint8Array(t);
    crypto.getRandomValues(e);
    return Array.from(e, (r)=>If[r % If.length]).join("");
}
const Mf = ()=>`P-${T6(6)}`;
const C6 = /^[A-Z0-9_-]{4,24}$/;
function A6(t) {
    return t.replace(/```[\s\S]*?```/g, " code ").replace(/\$\$[\s\S]*?\$\$/g, " eq ").replace(/\$[^$\n]+\$/g, " x ").replace(/[#*`>_-]/g, " ").split(/\s+/).filter(Boolean).length;
}
function r9(t) {
    if (!t) {
        return "–";
    }
    const e = new Date(t);
    if (Number.isNaN(e.getTime())) {
        return "–";
    }
    return e.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short"
    });
}
function cr(t) {
    if (t instanceof Error) {
        return t.message;
    }
    if (t && typeof t === "object" && "message" in t) {
        return String(t.message);
    }
    return String(t);
}
async function N6(filename, e, r = "text/plain") {
    const window_claude = window.claude;
    if (window_claude != null && window_claude.use) {
        const o = await Promise.race([
            window_claude.use("downloads").catch(()=>null),
            new Promise((resolve)=>setTimeout(()=>resolve(null), 2500))
        ]);
        if (o) {
            try {
                await o.save({
                    filename,
                    data: e
                });
            } catch (error) {
                if (error?.code !== "declined") {
                    throw new Error("The file could not be saved from this preview.");
                }
            }
            return;
        }
    }
    const s = typeof e === "string" ? new Blob([
        e
    ], {
        type: `${r};charset=utf-8`
    }) : e;
    const i = URL.createObjectURL(s);
    const aElement = document.createElement("a");
    aElement.href = i;
    aElement.download = filename;
    document.body.appendChild(aElement);
    aElement.click();
    aElement.remove();
    setTimeout(()=>URL.revokeObjectURL(i), 1000);
}
function n9() {
    return new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
}
function Nv1Component({ tex, display }) {
    let __html;
    try {
        __html = qy.renderToString(tex, {
            displayMode: display,
            throwOnError: false,
            strict: "ignore"
        });
    } catch  {
        return <code>{tex}</code>;
    }
    if (display) {
        return <div className="math-display" dangerouslySetInnerHTML={{
            __html
        }}/>;
    }
    return <span dangerouslySetInnerHTML={{
        __html
    }}/>;
}
const R6 = /(\$[^$\n]+\$|`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;
function on(t) {
    return t.split(R6).map((e, r)=>{
        if (e.length > 2 && e.startsWith("$") && e.endsWith("$")) {
            return <Nv1Component key={r} tex={e.slice(1, -1)} display={false}/>;
        }
        if (e.length > 2 && e.startsWith("`") && e.endsWith("`")) {
            return <code key={r}>{e.slice(1, -1)}</code>;
        }
        if (e.length > 4 && e.startsWith("**") && e.endsWith("**")) {
            return <strong key={r}>{on(e.slice(2, -2))}</strong>;
        }
        if (e.length > 2 && e.startsWith("*") && e.endsWith("*")) {
            return <em key={r}>{on(e.slice(1, -1))}</em>;
        }
        return <D1_exports.Fragment key={r}>{e}</D1_exports.Fragment>;
    });
}
const zf = /^\s*\|.*\|\s*$/;
const Df = (t)=>t.trim().replace(/^\||\|$/g, "").split(new RegExp("(?<!\\\\)\\|")).map((e)=>e.trim().replace(/\\\|/g, "|"));
const eo = /^\s*[-*]\s+(.*)$/;
const Lf = /^\s*\d+[.)]\s+(.*)$/;
function sv(t) {
    const e = t.replace(/\r\n?/g, `
`).split(`
`);
    const r = [];
    let n = [];
    const s = ()=>{
        if (n.length) {
            r.push({
                type: "p",
                text: n.join(" ")
            });
        }
        n = [];
    };
    for(let i = 0; i < e.length; i++){
        const a = e[i];
        const o = a.trim();
        if (o.startsWith("```")) {
            s();
            const l = [];
            for(i++; i < e.length && !e[i].trim().startsWith("```"); i++){
                l.push(e[i]);
            }
            r.push({
                type: "code",
                text: l.join(`
`)
            });
        } else if (o.startsWith("$$")) {
            s();
            let l = o.slice(2);
            if (l.endsWith("$$") && l.length >= 2) {
                l = l.slice(0, -2);
            } else {
                for(i++; i < e.length; i++){
                    const u = e[i].trim();
                    if (u.endsWith("$$")) {
                        l += `
${u.slice(0, -2)}`;
                        break;
                    }
                    l += `
${e[i]}`;
                }
            }
            r.push({
                type: "math",
                text: l.trim()
            });
        } else if (zf.test(a) && i + 1 < e.length && /^\s*\|?\s*:?-{2,}/.test(e[i + 1])) {
            s();
            const head = Df(a);
            const rows = [];
            for(i += 2; i < e.length && zf.test(e[i]); i++){
                rows.push(Df(e[i]));
            }
            i--;
            r.push({
                type: "table",
                head,
                rows
            });
        } else if (/^#{1,4}\s/.test(o)) {
            s();
            const level = o.match(/^#+/)[0].length;
            r.push({
                type: "h",
                level,
                text: o.slice(level).trim()
            });
        } else if (eo.test(a) || Lf.test(a)) {
            s();
            const l = eo.test(a) ? eo : Lf;
            const items = [];
            for(; i < e.length; i++){
                const c = e[i].match(l);
                if (c) {
                    items.push(c[1]);
                } else if (e[i].trim() && /^\s{2,}/.test(e[i]) && items.length) {
                    items[items.length - 1] += ` ${e[i].trim()}`;
                } else {
                    break;
                }
            }
            i--;
            r.push({
                type: l === eo ? "ul" : "ol",
                items
            });
        } else {
            if (o) {
                n.push(o);
            } else {
                s();
            }
        }
    }
    s();
    return r;
}
function J6Component({ text, className, mark }) {
    const n = sv(text);
    const s = (a, o)=>!!mark && mark.block === a && (mark.item === undefined || mark.item === o);
    const i = (a)=>{
        if (a) {
            return {
                className: "source-mark",
                id: "source-mark"
            };
        }
        return {};
    };
    return <div className={ve("prose-notes", className)}>{n.map((a, o)=>{
        switch(a.type){
            case "h":
                {
                    const L = [
                        "h2",
                        "h2",
                        "h3",
                        "h4"
                    ][a.level - 1] ?? "h4";
                    return <L key={o} {...i(s(o))}>{on(a.text)}</L>;
                }
            case "ul":
                return <ul key={o}>{a.items.map((l, u)=><li key={u} {...i(s(o, u))}>{on(l)}</li>)}</ul>;
            case "ol":
                return <ol key={o}>{a.items.map((l, u)=><li key={u} {...i(s(o, u))}>{on(l)}</li>)}</ol>;
            case "code":
                return <pre key={o} {...i(s(o))}><code>{a.text}</code></pre>;
            case "math":
                return <div key={o} {...i(s(o))}><Nv1Component tex={a.text} display/></div>;
            case "table":
                return <div key={o} className="table-wrap"><table><thead><tr>{a.head.map((l, u)=><th key={u}>{on(l)}</th>)}</tr></thead><tbody>{a.rows.map((l, u)=><tr key={u} {...i(s(o, u))}>{a.head.map((c, h)=><td key={h}>{on(l[h] ?? "")}</td>)}</tr>)}</tbody></table></div>;
            default:
                return <p key={o} {...i(s(o))}>{on(a.text)}</p>;
        }
    })}</div>;
}
const Mr1 = D1_exports.memo(J6Component);
const $f = (t)=>{
    if (typeof t === "boolean") {
        return `${t}`;
    }
    if (t === 0) {
        return "0";
    }
    return t;
};
const Bf = X4;
const O6 = (t, e)=>(r)=>{
        if (e?.variants == null) {
            return Bf(t, r?.class, r?.className);
        }
        const { variants, defaultVariants } = e;
        const a = Object.keys(variants).map((u)=>{
            const c = r?.[u];
            const h = defaultVariants?.[u];
            if (c === null) {
                return null;
            }
            const m = $f(c) || $f(h);
            return variants[u][m];
        });
        const o = r && Object.entries(r).reduce((acc, [h, m])=>{
            if (m !== undefined) {
                acc[h] = m;
            }
            return acc;
        }, {});
        const l = e?.compoundVariants?.reduce((u, { class: _class, className, ...rest })=>{
            if (Object.entries(rest).every(([b, T])=>{
                if (Array.isArray(T)) {
                    return T.includes({
                        ...defaultVariants,
                        ...o
                    }[b]);
                }
                return ({
                    ...defaultVariants,
                    ...o
                })[b] === T;
            })) {
                return [
                    ...u,
                    _class,
                    className
                ];
            }
            return u;
        }, []);
        return Bf(t, a, l, r?.class, r?.className);
    };
const P6 = O6("inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium transition-colors disabled:pointer-events-none disabled:opacity-45", {
    variants: {
        variant: {
            primary: "bg-brand-700 text-white hover:bg-brand-800",
            outline: "border border-line-strong bg-panel text-ink hover:border-brand-600 hover:text-brand-700",
            ghost: "text-muted hover:bg-brand-50 hover:text-brand-700",
            danger: "border border-bad bg-panel text-bad hover:bg-bad-soft"
        },
        size: {
            sm: "h-8 px-3 text-sm",
            md: "h-10 px-4 text-[15px]",
            lg: "h-12 px-6 text-base",
            icon: "h-8 w-8"
        }
    },
    defaultVariants: {
        variant: "outline",
        size: "md"
    }
});
const Button = D1_exports.forwardRef(({ className, variant, size, type = "button", ...rest }, i)=><button ref={i} type={type} className={ve(P6({
        variant,
        size
    }), className)} {...rest}/>);
Button.displayName = "Button";
const Ad = "w-full rounded-md border border-line-strong bg-panel px-2.5 text-sm text-ink placeholder:text-faint disabled:bg-page disabled:text-muted";
const Input = D1_exports.forwardRef(({ className, ...rest }, r)=><input ref={r} className={ve(Ad, "h-9", className)} {...rest}/>);
Input.displayName = "Input";
const Textarea = D1_exports.forwardRef(({ className, ...rest }, r)=><textarea ref={r} className={ve(Ad, "min-h-[4.5rem] py-2 leading-snug", className)} {...rest}/>);
Textarea.displayName = "Textarea";
const Select = D1_exports.forwardRef(({ className, ...rest }, r)=><select ref={r} className={ve(Ad, "h-9 pr-7", className)} {...rest}/>);
Select.displayName = "Select";
function M6Component({ className, ...rest }) {
    return <label className={ve("mb-1 block text-[13px] font-medium text-ink", className)} {...rest}/>;
}
function S9Component({ label, htmlFor, hint, children, className }) {
    return <div className={className}><M6Component htmlFor={htmlFor}>{label}</M6Component>{children}{hint && <p className="mt-1 text-xs text-muted">{hint}</p>}</div>;
}
function Nl1Component({ tone = "info", children, className }) {
    const n = {
        info: "border-brand-100 bg-brand-50 text-brand-800",
        error: "border-bad bg-bad-soft text-bad",
        success: "border-good bg-good-soft text-good",
        warn: "border-warn bg-warn-soft text-warn"
    };
    return <div role={tone === "error" ? "alert" : "status"} className={ve("rounded-md border px-3 py-2 text-[13px]", n[tone], className)}>{children}</div>;
}
function tb(t, e) {
    const r = t.size + e;
    const n = r > 3000 ? 5 : r > 300 ? 4 : 3;
    const s = [];
    while(s.length < e){
        const i = `R${String(Math.floor(Math.random() * 10 ** n)).padStart(n, "0")}`;
        if (!t.has(i)) {
            t.add(i);
            s.push(i);
        }
    }
    return s;
}
const rb = (t)=>{
    const e = t.trim().toLowerCase();
    if (e.includes("@")) {
        return e;
    }
    return `${e}@example.com`;
};
const i9 = (t)=>t.replace(/@example\.com$/i, "");
const H0 = {
    key_points: "id",
    participants: "participant_id",
    followups: "participant_id,set_id",
    point_reviews: "participant_id,point_id",
    set_reviews: "participant_id,set_id",
    sets: "id",
    cards: "id",
    agents: "id",
    secrets: "service",
    settings: "key",
    ratings: "participant_id,card_id",
    generation_log: "id",
    student_generations: "id",
    student_card_ratings: "participant_id,deck_id,card_index"
};
function We(t) {
    if (t.error) {
        throw new Error(t.error.message);
    }
    return t.data;
}
function nb(base64) {
    const e = atob(base64);
    const r = new Uint8Array(e.length);
    for(let n = 0; n < e.length; n++){
        r[n] = e.charCodeAt(n);
    }
    return r;
}
function sb(t, e) {
    const r = Zw(t, e, {
        auth: {
            persistSession: true,
            storageKey: "flashcards-admin"
        }
    });
    async function n(i) {
        const { data, error } = await r.functions.invoke("generate-cards", {
            body: i
        });
        if (error) {
            let c = "";
            try {
                c = (await error.context?.json())?.error ?? "";
            } catch  {}
            if (!c && /Failed to send|fetch/i.test(error.message)) {
                c = "Could not reach the server. Check your internet connection.";
            }
            if (!c && /404|not found/i.test(error.message)) {
                c = "Making flashcards is not set up yet. Please tell the research team.";
            }
            throw new Error(c || error.message);
        }
        return data;
    }
    async function fetchUrl(i) {
        try {
            const u = await fetch(i, {
                redirect: "follow"
            });
            if (u.ok) {
                return {
                    contentType: u.headers.get("content-type") ?? "",
                    finalUrl: u.url || i,
                    bytes: new Uint8Array(await u.arrayBuffer())
                };
            }
            if (u.status === 404) {
                throw new Error(`Not found (HTTP 404): ${i}`);
            }
        } catch (err) {
            if (err instanceof Error && err.message.startsWith("Not found")) {
                throw err;
            }
        }
        const { data, error } = await r.functions.invoke("fetch-url", {
            body: {
                url: i
            }
        });
        if (error) {
            let u = error.message;
            try {
                const c = await error.context?.json();
                if (c != null && c.error) {
                    u = c.error;
                }
            } catch  {}
            throw /Failed to send|not found|404/i.test(u) ? new Error("This site blocks direct downloads, and the fetch-url function is not set up in Supabase yet (see the README). You can paste the notes yourself instead.") : new Error(u);
        }
        return {
            contentType: data.contentType,
            finalUrl: data.finalUrl,
            bytes: nb(data.base64)
        };
    }
    return {
        mode: "supabase",
        async getStudy () {
            return We(await r.rpc("get_study"));
        },
        async getNotes (i) {
            return We(await r.rpc("get_notes", {
                p_set: i
            })) ?? "";
        },
        async saveRatings (i, p_rows) {
            return We(await r.rpc("save_ratings", {
                p_participant: i,
                p_rows
            }));
        },
        async myRatings (i) {
            return We(await r.rpc("my_ratings", {
                p_participant: i
            }));
        },
        async getReview (i, a) {
            return We(await r.rpc("get_review", {
                p_participant: i,
                p_set: a
            }));
        },
        async saveReview (i, a, p_review) {
            We(await r.rpc("save_review", {
                p_participant: i,
                p_set: a,
                p_review
            }));
        },
        async setContact (i, p_email) {
            We(await r.rpc("set_contact", {
                p_participant: i,
                p_email
            }));
        },
        async myContact (i) {
            return We(await r.rpc("my_contact", {
                p_participant: i
            })) ?? "";
        },
        async dueFollowups (i) {
            return We(await r.rpc("due_followups", {
                p_participant: i
            }));
        },
        async saveFollowup (i, a, p_answers) {
            We(await r.rpc("save_followup", {
                p_participant: i,
                p_set: a,
                p_answers
            }));
        },
        async followupParticipant (p_token) {
            return We(await r.rpc("followup_participant", {
                p_token
            })) ?? null;
        },
        async studentCards (i, a) {
            const o = await n({
                participant: i,
                ...a
            });
            return {
                cards: o?.cards ?? [],
                deckId: o?.deckId ?? null
            };
        },
        async studentStep (i, a, action, l) {
            return await n({
                participant: i,
                action,
                ...a,
                ...l
            }) ?? {};
        },
        async myDecks (i) {
            return We(await r.rpc("my_decks", {
                p_participant: i
            }));
        },
        async myDeck (i, p_id) {
            const o = We(await r.rpc("my_deck", {
                p_participant: i,
                p_id
            }));
            if (o?.kind === "pdf" && o.notes) {
                o.notes = r.storage.from("student-notes").getPublicUrl(o.notes).data.publicUrl;
            }
            return o;
        },
        async rateMyCard (i, p_deck, p_index, p_rating) {
            We(await r.rpc("rate_my_card", {
                p_participant: i,
                p_deck,
                p_index,
                p_rating
            }));
        },
        async myCardRatings (i, p_deck) {
            return We(await r.rpc("my_card_ratings", {
                p_participant: i,
                p_deck
            })) ?? [];
        },
        async deleteDeck (i, id_1) {
            const { error } = await r.functions.invoke("generate-cards", {
                body: {
                    action: "delete",
                    participant: i,
                    id: id_1
                }
            });
            if (error) {
                throw new Error("This set could not be deleted. Try again.");
            }
        },
        async signedInEmail () {
            const { data } = await r.auth.getSession();
            return data.session?.user.email ?? null;
        },
        async signIn (i, password) {
            const { error } = await r.auth.signInWithPassword({
                email: rb(i),
                password
            });
            if (error) {
                throw new Error(error.message === "Invalid login credentials" ? "Wrong username or password." : error.message);
            }
        },
        async signOut () {
            await r.auth.signOut();
        },
        async isAdmin () {
            return !!We(await r.rpc("is_admin"));
        },
        async list (i) {
            const a = [];
            for(let o = 0;; o += 1000){
                let l = r.from(i).select("*");
                for (const c of H0[i].split(",")){
                    l = l.order(c, {
                        ascending: true
                    });
                }
                const u = We(await l.range(o, o + 999));
                a.push(...u);
                if (u.length < 1000) {
                    return a;
                }
            }
        },
        async insert (i, a) {
            a = a.map((o)=>V0(i, o));
            if (i === "cards" && a.some((o)=>!o.id)) {
                const o = new Set;
                for(let u = 0;; u += 1000){
                    const c = We(await r.from("cards").select("id").order("id", {
                        ascending: true
                    }).range(u, u + 999));
                    c.forEach((h)=>o.add(h.id));
                    if (c.length < 1000) {
                        break;
                    }
                }
                const l = tb(o, a.length);
                a = a.map((u, c)=>{
                    if (u.id) {
                        return u;
                    }
                    return {
                        ...u,
                        id: l[c]
                    };
                });
            }
            return We(await r.from(i).insert(a).select());
        },
        async update (i, a, o) {
            let l = r.from(i).update(V0(i, o));
            for (const [u, c] of Object.entries(a)){
                l = l.eq(u, c);
            }
            We(await l);
        },
        async upsert (i, a) {
            We(await r.from(i).upsert(a.map((o)=>V0(i, o)), {
                onConflict: H0[i]
            }));
        },
        async remove (i, a) {
            let o = r.from(i).delete();
            for (const [l, u] of Object.entries(a)){
                o = o.eq(l, u);
            }
            We(await o);
        },
        async clear (i) {
            We(await r.from(i).delete().not(H0[i].split(",")[0], "is", null));
        },
        fetchUrl
    };
}
function V0(t, e) {
    if (t !== "sets" || !e || typeof e !== "object" || !("words" in e)) {
        return e;
    }
    const { words, ...rest } = e;
    return rest;
}
function ib() {
    const t = import("./data/demo.jsx").then((r)=>r.demoBackend());
    const e = (r)=>async (...n)=>(await t)[r](...n);
    return new Proxy({
        mode: "demo"
    }, {
        get: (r, n)=>{
            if (n === "mode") {
                return r.mode;
            }
            return e(n);
        }
    });
}
function ab() {
    const t = window.FLASHCARD_CONFIG ?? {};
    const e = (t.supabaseUrl ?? "").trim();
    const r = (t.supabaseAnonKey ?? "").trim();
    if (/^https:\/\/.+/.test(e) && r && !/PASTE|YOUR/i.test(e + r)) {
        return sb(e, r);
    }
    return ib();
}
const it = ab();
const ob = 5;
const lb = [
    "Very bad",
    "Bad",
    "Below average",
    "Okay",
    "Good",
    "Very good"
];
const Yn = [
    "#b3362d",
    "#b5531f",
    "#96650a",
    "#6f7410",
    "#3a7d33",
    "#0e6b55"
];
const ln = [
    {
        key: "correctness",
        label: "Correctness",
        help: "The answer has no factual mistakes."
    },
    {
        key: "faithfulness",
        label: "Faithfulness",
        help: "The answer is supported by the study notes."
    },
    {
        key: "source_match",
        label: "Source",
        help: "The highlighted part of the notes is where this card comes from and backs it up. Nothing highlighted, or the wrong part: score low."
    },
    {
        key: "one_idea",
        label: "One idea",
        help: "The card tests one clear concept, not several."
    },
    {
        key: "clarity",
        label: "Clarity",
        help: "The question is unambiguous and makes sense on its own."
    },
    {
        key: "worth_learning",
        label: "Worth learning",
        help: "Important for studying, not trivia."
    },
    {
        key: "overall_quality",
        label: "Overall quality",
        help: "Your overall judgement of this card."
    }
];
const Gl = ln.map((t)=>t.key);
function fl(t) {
    if (t) {
        return Gl.filter((e)=>t[e] !== null && t[e] !== undefined).length;
    }
    return 0;
}
function Xn(t) {
    return fl(t) === Gl.length;
}
const ub = [
    {
        v: "yes",
        label: "Yes"
    },
    {
        v: "partly",
        label: "Partly"
    },
    {
        v: "no",
        label: "No"
    }
];
function Cb1Component({ set, participant, nextLabel, onDone }) {
    const [s, setS] = D1_exports.useState(null);
    const [a, setA] = D1_exports.useState("");
    const [l, setL] = D1_exports.useState({});
    const [c, setC] = D1_exports.useState("");
    const [m, setM] = D1_exports.useState("A");
    const [disabled, setDisabled] = D1_exports.useState(false);
    const [T, setT] = D1_exports.useState(false);
    const yRef = D1_exports.useRef(Date.now());
    D1_exports.useEffect(()=>{
        let P = true;
        it.getReview(participant, set.id).then((L)=>{
            if (P) {
                setS(L);
                if (L.saved) {
                    setL(Object.fromEntries(L.saved.points.map((H)=>[
                            H.point_id,
                            {
                                importance: H.importance,
                                coverage: H.coverage
                            }
                        ])));
                    setC(L.saved.missing);
                }
            }
        }).catch((L)=>P && setA(cr(L)));
        return ()=>{
            P = false;
        };
    }, [
        participant,
        set.id
    ]);
    const S = !!s && (!s.points.length || !s.groups.length);
    D1_exports.useEffect(()=>{
        if (S) {
            onDone(true);
        }
    }, [
        S,
        onDone
    ]);
    if (a) {
        return <W0Component><Nl1Component tone="error">The review could not be loaded: {a}</Nl1Component><Button className="mt-4" onClick={()=>onDone(true)}>{nextLabel} <Aa1 className="h-4 w-4"/></Button></W0Component>;
    }
    if (!s) {
        return <W0Component><p className="text-muted" role="status">Loading…</p></W0Component>;
    }
    if (S) {
        return null;
    }
    const C = s.groups.map((P)=>P.label);
    const R = (P)=>l[P] ?? {
            importance: null,
            coverage: {}
        };
    const N = (P, L)=>setL((H)=>({
                ...H,
                [P]: {
                    ...R(P),
                    ...L
                }
            }));
    const length = s.points.filter((P)=>R(P.id).importance === null || C.some((L)=>!R(P.id).coverage[L])).length;
    const I = async ()=>{
        setT(true);
        if (!(length && !window.confirm(`${length} point${length === 1 ? " is" : "s are"} not fully answered. Save anyway?`))) {
            setDisabled(true);
            try {
                const P = {
                    points: s.points.map((L)=>({
                            point_id: L.id,
                            importance: R(L.id).importance,
                            coverage: R(L.id).coverage
                        })),
                    missing: c.trim(),
                    seconds: Math.round((Date.now() - yRef.current) / 1000)
                };
                await it.saveReview(participant, set.id, P);
                onDone(false);
            } catch (error) {
                setA(cr(error));
                setDisabled(false);
            }
        }
    };
    return <W0Component><p className="text-sm font-medium text-brand-700">Set finished</p><h1 className="mt-1 text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-ink">{set.topic}: the whole set</h1><p className="mt-2 max-w-[65ch] text-[15px] text-muted">Below are the main points of these notes, and the flashcards you rated, put in groups. For each point, say whether each group of flashcards covers it, and how important the point is to remember in the long run.</p><div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"><section aria-label="Groups of flashcards" className="lg:sticky lg:top-4 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">{s.groups.map((P)=><div key={P.label} className="mb-2 overflow-hidden rounded-xl bg-panel ring-1 ring-line"><button className="flex w-full items-center justify-between px-4 py-2.5 text-left" onClick={()=>setM(m === P.label ? null : P.label)} aria-expanded={m === P.label}><span className="text-[15px] font-semibold text-ink">Group {P.label} <span className="font-normal text-muted">· {P.cards.length} flashcard{P.cards.length === 1 ? "" : "s"}</span></span><N5 className={ve("h-4 w-4 text-muted transition-transform", m === P.label && "rotate-180")}/></button>{m === P.label && <ol className="space-y-2 border-t border-line px-4 py-3">{P.cards.map((L, H)=><li key={L.id} className="flex gap-2 text-sm"><span className="w-5 shrink-0 tabular-nums text-muted">{H + 1}</span><div className="min-w-0"><Mr1 text={L.front} className="prose-card font-semibold text-ink"/><Mr1 text={L.back} className="prose-card text-muted"/></div></li>)}</ol>}</div>)}</section><section aria-label="Key points"><ol className="space-y-3">{s.points.map((P, L)=>{
        const H = R(P.id);
        const V = T && (H.importance === null || C.some((K)=>!H.coverage[K]));
        return <li key={P.id} className={ve("rounded-xl bg-panel p-4 ring-1", V ? "ring-bad" : "ring-line")}><div className="flex gap-2"><span className="text-sm font-semibold tabular-nums text-muted">{L + 1}.</span><Mr1 text={P.text} className="prose-card font-semibold text-ink"/></div><div className="mt-3 space-y-2">{C.map((K)=><div key={K} className="flex flex-wrap items-center justify-between gap-2" role="radiogroup" aria-label={`Does group ${K} cover point ${L + 1}?`}><span className="text-sm text-ink">Group {K} covers it?</span><div className="flex gap-1">{ub.map((oe)=><button key={oe.v} type="button" role="radio" aria-checked={H.coverage[K] === oe.v} aria-label={`Group ${K}: ${oe.label}`} onClick={()=>N(P.id, {
                        coverage: {
                            ...H.coverage,
                            [K]: oe.v
                        }
                    })} className={ve("h-8 rounded-lg border px-3 text-sm font-medium", H.coverage[K] === oe.v ? "border-transparent text-white" : "border-line-strong bg-panel text-ink hover:border-brand-600")} style={H.coverage[K] === oe.v ? {
                    background: oe.v === "yes" ? Yn[5] : oe.v === "partly" ? Yn[2] : Yn[0]
                } : undefined}>{oe.label}</button>)}</div></div>)}<div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2" role="radiogroup" aria-label={`How important is point ${L + 1} to remember in the long run? 0 not at all, 5 very`}><span className="text-sm text-ink">Important to remember long term? <span className="text-muted">0 not at all, 5 very</span></span><div className="flex gap-1">{[
            0,
            1,
            2,
            3,
            4,
            5
        ].map((K)=><button key={K} type="button" role="radio" aria-checked={H.importance === K} aria-label={`Importance ${K}`} onClick={()=>N(P.id, {
                    importance: K
                })} className={ve("h-8 w-8 rounded-lg border text-sm font-semibold tabular-nums", H.importance === K ? "border-transparent text-white" : "border-line-strong bg-panel text-ink hover:border-brand-600")} style={H.importance === K ? {
                background: Yn[K]
            } : undefined}>{K}</button>)}</div></div></div></li>;
    })}</ol><label className="mt-5 block text-[15px] font-semibold text-ink" htmlFor="missing-points">Important points that are missing <span className="font-normal text-muted">(optional)</span></label><Textarea id="missing-points" className="mt-1 min-h-[5rem]" maxLength={4000} value={c} onChange={(P)=>setC(P.target.value)} placeholder="Anything important in the notes that none of the points above covers"/>{a && <Nl1Component tone="error" className="mt-3">{a}</Nl1Component>}<div className="mt-4 flex flex-wrap items-center gap-3"><Button variant="primary" size="lg" disabled={disabled} onClick={()=>void I()}>Save and continue <Aa1 className="h-4 w-4"/></Button><Button variant="ghost" disabled={disabled} onClick={()=>onDone(true)}>Skip this review</Button>{length > 0 && <span className="text-sm text-muted">{length} of {s.points.length} points still to answer</span>}</div></section></div></W0Component>;
}
function W0Component({ children }) {
    return <main className="badge-pad min-h-0 flex-1 overflow-y-auto"><div className="mx-auto w-full max-w-[78rem] px-5 pb-16 pt-8 sm:px-8">{children}</div></main>;
}
const R1 = [
    {
        key: "importance",
        label: "How important was this topic for you?",
        low: "not at all",
        high: "very"
    },
    {
        key: "remember",
        label: "How well do you still remember its main points?",
        low: "not at all",
        high: "very well"
    },
    {
        key: "useful",
        label: "Looking back, how useful would these flashcards be for studying this topic?",
        low: "not at all",
        high: "very"
    }
];
function Db1Component({ participant, due, onDone }) {
    const [n, setN] = D1_exports.useState(0);
    const [i, setI] = D1_exports.useState({});
    const [o, setO] = D1_exports.useState(false);
    const [u, setU] = D1_exports.useState("");
    const h = due[n];
    const m = ()=>{
        setI({});
        setU("");
        if (n + 1 < due.length) {
            setN(n + 1);
        } else {
            onDone();
        }
    };
    const v = async (b)=>{
        setO(true);
        try {
            await it.saveFollowup(participant, h.id, b);
            m();
        } catch (error) {
            setU(cr(error));
        } finally{
            setO(false);
        }
    };
    if (!h) {
        return null;
    }
    const k = i.studied && R1.every((b)=>i[b.key] !== undefined && i[b.key] !== null);
    return <main className="badge-pad min-h-0 flex-1 overflow-y-auto"><div className="mx-auto w-full max-w-[42rem] px-5 pb-16 pt-10 sm:px-8"><p className="text-sm font-medium text-brand-700">A few quick questions{due.length > 1 ? ` · ${n + 1} of ${due.length}` : ""}</p><h1 className="mt-1 text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-ink">{h.topic}</h1><p className="mt-2 text-[15px] text-muted">Some days ago you rated the flashcards for this topic. Now that some time has passed:</p><div className="mt-6 space-y-5"><fieldset><legend className="text-[15px] font-semibold text-ink">Have you studied or reviewed this topic since then?</legend><div className="mt-2 flex gap-2" role="radiogroup" aria-label="Studied since">{[
        "yes",
        "no"
    ].map((b)=><button key={b} type="button" role="radio" aria-checked={i.studied === b} onClick={()=>setI({
                ...i,
                studied: b
            })} className={ve("h-10 rounded-lg border px-5 text-[15px] font-medium", i.studied === b ? "border-brand-700 bg-brand-700 text-white" : "border-line-strong bg-panel text-ink hover:border-brand-600")}>{b === "yes" ? "Yes" : "No"}</button>)}</div></fieldset>{R1.map((b)=><fieldset key={b.key}><legend className="text-[15px] font-semibold text-ink">{b.label}</legend><div className="mt-2 flex items-center gap-1.5" role="radiogroup" aria-label={b.label}><span className="mr-1 hidden text-xs text-muted sm:inline">0 {b.low}</span>{[
            0,
            1,
            2,
            3,
            4,
            5
        ].map((T)=><button key={T} type="button" role="radio" aria-checked={i[b.key] === T} aria-label={`${T}`} onClick={()=>setI({
                    ...i,
                    [b.key]: T
                })} className={ve("h-10 w-10 rounded-lg border text-base font-semibold tabular-nums", i[b.key] === T ? "border-transparent text-white" : "border-line-strong bg-panel text-ink hover:border-brand-600")} style={i[b.key] === T ? {
                background: Yn[T]
            } : undefined}>{T}</button>)}<span className="ml-1 hidden text-xs text-muted sm:inline">5 {b.high}</span></div></fieldset>)}<div><label htmlFor="fu-comment" className="text-[15px] font-semibold text-ink">Anything else? <span className="font-normal text-muted">(optional)</span></label><Textarea id="fu-comment" className="mt-1 min-h-[4.5rem]" maxLength={2000} value={i.comment ?? ""} onChange={(b)=>setI({
            ...i,
            comment: b.target.value
        })}/></div></div>{u && <Nl1Component tone="error" className="mt-4">{u}</Nl1Component>}<div className="mt-6 flex flex-wrap items-center gap-3"><Button variant="primary" size="lg" disabled={o || !k} onClick={()=>void v(i)}>Send <Aa1 className="h-4 w-4"/></Button><Button variant="ghost" disabled={o} onClick={()=>void v({
            skipped: true
        })}>Skip this topic</Button><Button variant="ghost" disabled={o} onClick={onDone}>Not now</Button></div></div></main>;
}
function Hb1Component({ participant }) {
    const [e, setE] = D1_exports.useState(null);
    const [n, setN] = D1_exports.useState("");
    const [i, setI] = D1_exports.useState("idle");
    const [o, setO] = D1_exports.useState("");
    D1_exports.useEffect(()=>{
        let c = true;
        it.myContact(participant).then((h)=>c && setE(h)).catch(()=>c && setE(""));
        return ()=>{
            c = false;
        };
    }, [
        participant
    ]);
    const u = async (c)=>{
        setI("busy");
        try {
            await it.setContact(participant, c);
            setE(c);
            setN("");
            setI("saved");
        } catch (error) {
            setO(cr(error));
            setI("error");
        }
    };
    return <section className="mt-8 rounded-2xl bg-panel p-5 ring-1 ring-line" aria-label="Follow-up survey"><div className="flex items-start gap-3"><L5 className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden/><div className="min-w-0 flex-1"><h2 className="text-[15px] font-semibold text-ink">A short follow-up in a week <span className="font-normal text-muted">(optional)</span></h2><p className="mt-0.5 text-sm text-muted">About a week after you rate a set, we ask a few quick questions about it. Leave your email to get the link by email; otherwise you will see the questions when you come back. Your email is only used for this and is not shown with your scores.</p>{e ? <p className="mt-3 text-sm text-ink">We will email <strong>{e}</strong>. <button className="text-brand-700 underline" onClick={()=>void u("")} disabled={i === "busy"}>Remove</button></p> : <form className="mt-3 flex flex-wrap gap-2" onSubmit={(c)=>{
        c.preventDefault();
        if (n.trim()) {
            u(n.trim());
        }
    }}><Input type="email" aria-label="Your email" placeholder="you@example.com" value={n} onChange={(c)=>setN(c.target.value)} className="h-10 max-w-xs"/><Button type="submit" variant="outline" disabled={!n.trim() || i === "busy"}>Save email</Button></form>}{i === "saved" && e && <p className="mt-1 text-sm text-good" role="status">Saved.</p>}{i === "error" && <p className="mt-1 text-sm text-bad" role="alert">{o}</p>}</div></div></section>;
}
async function fb() {
    const [t, e] = await Promise.all([
        import("pdfjs-dist"),
        import("pdfjs-dist/build/pdf.worker.min.mjs?url")
    ]);
    t.GlobalWorkerOptions.workerSrc = e.default;
    return t;
}
const Mb1 = D1_exports.forwardRef(function({ url, marks, onText }, s) {
    const iRef = D1_exports.useRef(null);
    const aRef = D1_exports.useRef([]);
    const [o, setO] = D1_exports.useState(null);
    const [u, setU] = D1_exports.useState([]);
    const [h, setH] = D1_exports.useState("");
    const [v, setV] = D1_exports.useState(1);
    const [b, setB] = D1_exports.useState(0);
    D1_exports.useEffect(()=>{
        let w = false;
        let y = null;
        setO(null);
        setH("");
        (async ()=>{
            const S = await fb();
            const C = await fetch(url);
            if (!C.ok) {
                throw new Error(`HTTP ${C.status}`);
            }
            const R = new Uint8Array(await C.arrayBuffer());
            y = await S.getDocument({
                data: R
            }).promise;
            if (w) {
                return void y.destroy();
            }
            const N = [];
            const j = [];
            for(let I = 1; I <= y.numPages; I++){
                const P = await y.getPage(I);
                const L = P.getViewport({
                    scale: 1
                });
                N.push({
                    w: L.width,
                    h: L.height
                });
                const H = await P.getTextContent();
                j.push(H.items.filter((V)=>typeof V.str === "string" && V.transform).map((V)=>{
                    const K = S.Util.transform(L.transform, V.transform);
                    const oe = Math.hypot(K[2], K[3]) || (V.height ?? 10);
                    return {
                        str: V.str,
                        left: K[4] / L.width,
                        top: (K[5] - oe * 0.85) / L.height,
                        width: (V.width ?? 0) / L.width,
                        height: oe * 1.15 / L.height,
                        eol: !!V.hasEOL
                    };
                }));
            }
            if (!w) {
                setU(N);
                setO(y);
                onText(j);
            }
        })().catch((S)=>!w && setH(S instanceof Error ? S.message : String(S)));
        return ()=>{
            w = true;
            y?.destroy();
        };
    }, [
        url
    ]);
    D1_exports.useEffect(()=>{
        const iRef_current = iRef.current;
        if (!iRef_current) {
            return;
        }
        const y = new ResizeObserver(()=>setB(iRef_current.clientWidth - 24));
        y.observe(iRef_current);
        return ()=>y.disconnect();
    }, []);
    D1_exports.useImperativeHandle(s, ()=>({
            scrollTo (w) {
                const y = aRef.current[w.page - 1];
                const iRef_current = iRef.current;
                if (!y || !iRef_current) {
                    return;
                }
                const C = y.offsetTop + w.top * y.clientHeight - iRef_current.clientHeight / 3;
                const R = y.offsetLeft + w.left * y.clientWidth - 24;
                iRef_current.scrollTo({
                    top: Math.max(0, C),
                    left: v > 1 ? Math.max(0, R) : 0,
                    behavior: "smooth"
                });
            }
        }));
    return <div className="flex h-[75vh] flex-col"><div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2 text-sm text-muted"><span>{o ? `${o.numPages} page${o.numPages === 1 ? "" : "s"}` : ""}</span><div className="flex items-center gap-1"><button className="rounded-md p-1.5 hover:bg-page disabled:opacity-40" onClick={()=>setV((w)=>Math.max(1, +(w - 0.25).toFixed(2)))} disabled={v <= 1} aria-label="Zoom out"><B5 className="h-4 w-4"/></button><span className="w-12 text-center tabular-nums">{Math.round(v * 100)}%</span><button className="rounded-md p-1.5 hover:bg-page disabled:opacity-40" onClick={()=>setV((w)=>Math.min(3, w + 0.25))} disabled={v >= 3} aria-label="Zoom in"><Zp className="h-4 w-4"/></button><a href={url} target="_blank" rel="noreferrer" className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1.5 hover:bg-page hover:text-ink"><M5 className="h-4 w-4"/> Open PDF</a></div></div><div ref={iRef} className="relative flex-1 overflow-auto bg-page p-3">{h && <p className="p-2 text-[15px] text-muted">The PDF could not be shown here ({h}). Use “Open PDF” to see it.</p>}{!o && !h && <p className="p-2 text-[15px] text-muted">Loading your notes…</p>}{o && u.map((w, y)=>{
        const S = Math.max(200, b) * v;
        return <div key={y} ref={(C)=>aRef.current[y] = C} className="relative mx-auto mb-3 bg-white shadow-sm ring-1 ring-line" style={{
            width: S,
            height: S * w.h / w.w
        }}><Pb1Component doc={o} n={y + 1} width={S}/>{marks.filter((C)=>C.page === y + 1).map((C, R)=><div key={R} className="pdf-mark" style={{
                left: `${C.left * 100}%`,
                top: `${C.top * 100}%`,
                width: `${C.width * 100}%`,
                height: `${C.height * 100}%`
            }}/>)}</div>;
    })}</div></div>;
});
function Pb1Component({ doc, n, width }) {
    const nRef = D1_exports.useRef(null);
    D1_exports.useEffect(()=>{
        let s = null;
        let i = false;
        const a = setTimeout(async ()=>{
            const o = await doc.getPage(n);
            if (i || !nRef.current) {
                return;
            }
            const l = o.getViewport({
                scale: 1
            });
            const u = Math.min(window.devicePixelRatio || 1, 2);
            const viewport = o.getViewport({
                scale: width / l.width * u
            });
            const nRef_current = nRef.current;
            nRef_current.width = Math.floor(viewport.width);
            nRef_current.height = Math.floor(viewport.height);
            s = o.render({
                canvasContext: nRef_current.getContext("2d"),
                viewport
            });
            await s.promise.catch(()=>{});
        }, 60);
        return ()=>{
            i = true;
            clearTimeout(a);
            s?.cancel();
        };
    }, [
        doc,
        n,
        width
    ]);
    return <canvas ref={nRef} className="block h-full w-full"/>;
}
async function vb(t, participant, r) {
    return (await t.studentStep(participant, r, "points", {})).points ?? [];
}
async function gb(t, participant, r, n, setProgress) {
    setProgress({
        step: "cards"
    });
    const cards_1 = (await t.studentStep(participant, r, "cards", {
        points: n
    })).cards ?? [];
    if (!cards_1.length) {
        throw new Error("No flashcards came back. Please try again.");
    }
    setProgress({
        step: "check"
    });
    let a = null;
    try {
        const cards = cards_1.map((h)=>({
                front: h.front,
                back: h.back
            }));
        a = (await t.studentStep(participant, {
            fileName: r.fileName
        }, "check", {
            points: n,
            cards
        })).coverage ?? null;
    } catch  {
        a = null;
    }
    const o = n.map((c, h)=>({
            text: c,
            cards: a?.[h] ?? []
        }));
    const l = a ? o.filter((c)=>!c.cards.length) : [];
    if (l.length) {
        setProgress({
            step: "fill",
            missed: l.length
        });
        try {
            ((await t.studentStep(participant, r, "fill", {
                points: l.map((h)=>h.text)
            })).cards ?? []).slice(0, l.length).forEach((h, m)=>{
                l[m].cards = [
                    cards_1.length
                ];
                l[m].added = true;
                cards_1.push(h);
            });
        } catch  {}
    }
    setProgress({
        step: "save"
    });
    let deckId = null;
    try {
        deckId = (await t.studentStep(participant, r, "save", {
            cards: cards_1,
            points: o
        })).deckId ?? null;
    } catch  {
        deckId = null;
    }
    return {
        cards: cards_1,
        points: o,
        deckId,
        checked: !!a
    };
}
function yb(t) {
    if (t == null) {
        return "";
    }
    let e = String(t);
    if (typeof t === "string" && /^[=+\-@\t\r]/.test(e) && Number.isNaN(Number(e))) {
        e = `'${e}`;
    }
    if (/[",\r\n]/.test(e)) {
        return `"${e.replace(/"/g, '""')}"`;
    }
    return e;
}
function wb(t, e) {
    return `${[
        t,
        ...e
    ].map((r)=>r.map(yb).join(",")).join(`\r
`)}\r\n`;
}
const bb = /\.(png|jpe?g|webp|gif|bmp)$/i;
const xb = (t)=>t.type.startsWith("image/") || bb.test(t.name);
function kb(t) {
    return `${t[0].name.replace(/\.[^.]+$/, "")}${t.length > 1 ? ` and ${t.length - 1} more` : ""}.pdf`;
}
async function Sb(t, e = 1600, r = 0.82) {
    if (!t.length) {
        throw new Error("Choose at least one image.");
    }
    const { PDFDocument } = await import("pdf-lib");
    const s = await PDFDocument.create();
    for (const a of t){
        let o;
        try {
            o = await createImageBitmap(a, {
                imageOrientation: "from-image"
            });
        } catch  {
            throw new Error(`${a.name} could not be opened as an image. Use PNG or JPG.`);
        }
        const l = Math.min(1, e / Math.max(o.width, o.height));
        const u = Math.max(1, Math.round(o.width * l));
        const c = Math.max(1, Math.round(o.height * l));
        const h = document.createElement("canvas");
        h.width = u;
        h.height = c;
        const m = h.getContext("2d");
        m.fillStyle = "#fff";
        m.fillRect(0, 0, u, c);
        m.drawImage(o, 0, 0, u, c);
        o.close();
        const v = await new Promise((resolve, reject)=>h.toBlob((S)=>{
                if (S) {
                    return resolve(S);
                }
                return reject(new Error("The image could not be converted."));
            }, "image/jpeg", r));
        const k = await s.embedJpg(new Uint8Array(await v.arrayBuffer()));
        const b = Math.min(1, 842 / Math.max(u, c));
        s.addPage([
            u * b,
            c * b
        ]).drawImage(k, {
            x: 0,
            y: 0,
            width: u * b,
            height: c * b
        });
    }
    const i = await s.save();
    return new File([
        i
    ], kb(t), {
        type: "application/pdf"
    });
}
const _b = new Set("the and for are but not you all any can had her was one our out has his how its may new now see two way who did get let put say she too use that this with from they will what when which there their then than them into also each been have more only such some these those were your about would could should other where while being does done just very many most much over under like here".split(" "));
const j1 = (t)=>t.toLowerCase().replace(/\\[a-z]+/g, " ").replace(/[^\p{L}\p{N}]+/gu, " ").split(" ").filter((e)=>e.length > 2 && !_b.has(e));
const lo = (t)=>t.toLowerCase().replace(/[*_`$#>|\\]/g, "").replace(/\s+/g, " ").trim();
function Eb(t) {
    const e = [];
    sv(t).forEach((r, block)=>{
        if (r.type === "ul" || r.type === "ol") {
            r.items.forEach((s, i)=>e.push({
                    mark: {
                        block,
                        item: i
                    },
                    text: s
                }));
        } else if (r.type === "table") {
            r.rows.forEach((s, i)=>e.push({
                    mark: {
                        block,
                        item: i
                    },
                    text: `${r.head.join(" ")} ${s.join(" ")}`
                }));
        } else if (r.type === "p" || r.type === "code" || r.type === "math") {
            e.push({
                mark: {
                    block
                },
                text: r.text
            });
        }
    });
    return e;
}
function jv(t, e) {
    if (!t.trim()) {
        return null;
    }
    const r = Eb(t);
    const n = (e.quote ?? "").trim();
    if (n) {
        const o = lo(n);
        const l = r.find((u)=>lo(u.text).includes(o) || o.length > 30 && o.includes(lo(u.text)) && lo(u.text).length > 30);
        if (l) {
            return l.mark;
        }
    }
    const s = j1(n || `${e.back} ${e.back} ${e.front}`);
    if (!s.length) {
        return null;
    }
    const map = new Map;
    s.forEach((o)=>map.set(o, (map.get(o) ?? 0) + 1));
    let a = null;
    for (const o of r){
        const l = new Set(j1(o.text));
        if (!l.size) {
            continue;
        }
        let u = 0;
        map.forEach((h, m)=>l.has(m) && (u += h));
        const c = u / s.length - Math.min(0.15, l.size / 2000);
        if (!a || c > a.score) {
            a = {
                mark: o.mark,
                score: c
            };
        }
    }
    if (a && a.score >= 0.2) {
        return a.mark;
    }
    return null;
}
function Tb(t) {
    let e = "";
    const at_1 = [];
    let n = true;
    t.forEach((s, i)=>{
        for(let char = 0; char < s.str.length; char++){
            const o = s.str[char].toLowerCase();
            if (/[\p{L}\p{N}]/u.test(o)) {
                e += o;
                at_1.push({
                    item: i,
                    char
                });
                n = false;
            } else if (!n) {
                e += " ";
                at_1.push({
                    item: i,
                    char
                });
                n = true;
            }
        }
        if (!n) {
            e += " ";
            at_1.push({
                item: i,
                char: s.str.length
            });
            n = true;
        }
    });
    return {
        text: e,
        at: at_1
    };
}
const Ov = (t)=>t.toLowerCase().replace(/\$[^$]*\$/g, " ").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
function Cb(t, e, r, n, s) {
    const map = new Map;
    for(let o = r; o < n; o++){
        const { item, char } = e[o];
        const c = map.get(item);
        map.set(item, c ? [
            Math.min(c[0], char),
            Math.max(c[1], char + 1)
        ] : [
            char,
            char + 1
        ]);
    }
    const a = [];
    map.forEach(([o, l], u)=>{
        const c = t[u];
        const h = Math.max(1, c.str.length);
        const left = c.left + c.width * Math.min(o, h) / h;
        const v = c.width * (Math.min(l, h) - Math.min(o, h)) / h;
        if (v > 0) {
            a.push({
                page: s,
                left,
                top: c.top,
                width: v,
                height: c.height
            });
        }
    });
    return Pv(a);
}
function Pv(t) {
    const e = [];
    for (const r of [
        ...t
    ].sort((n, s)=>n.top - s.top || n.left - s.left)){
        const n = e[e.length - 1];
        if (n && n.page === r.page && Math.abs(n.top - r.top) < r.height * 0.5 && r.left - (n.left + n.width) < 0.03) {
            const s = Math.max(n.left + n.width, r.left + r.width);
            const i = Math.max(n.top + n.height, r.top + r.height);
            n.top = Math.min(n.top, r.top);
            n.width = s - n.left;
            n.height = i - n.top;
        } else {
            e.push({
                ...r
            });
        }
    }
    return e;
}
const Ab = new Set("the and for are but not you all any can was one our out has his how its may now see two way who did get let put say she too use that this with from they will what when which there their then than them into also each been have more only such some these those were your about would could should other where while being does just very many most much over under like here".split(" "));
const O1 = (t)=>Ov(t).split(" ").filter((e)=>e.length > 2 && !Ab.has(e));
function Nb(t, card) {
    const r = t.map((l, u)=>u);
    if (card.page && card.page <= t.length) {
        r.sort((l, u)=>{
            if (l === card.page - 1) {
                return -1;
            }
            if (u === card.page - 1) {
                return 1;
            }
            return l - u;
        });
    }
    const n = t.map(Tb);
    const s = Ov(card.quote ?? "");
    if (s.length >= 8) {
        const l = s.split(" ");
        const u = [
            s
        ];
        if (l.length > 8) {
            u.push(l.slice(0, 6).join(" "), l.slice(-6).join(" "));
        }
        for (const c of u){
            for (const h of r){
                const { text, at } = n[h];
                const k = text.indexOf(c);
                if (k >= 0) {
                    const rects = Cb(t[h], at, k, k + c.length, h + 1);
                    if (rects.length) {
                        return {
                            rects,
                            how: "text"
                        };
                    }
                }
            }
        }
    }
    if (card.box) {
        const l = Math.min(Math.max(1, card.page ?? 1), Math.max(1, t.length));
        const [u, c, h, m] = card.box.map((v)=>v / 1000);
        return {
            rects: [
                {
                    page: l,
                    top: u,
                    left: c,
                    height: h - u,
                    width: m - c
                }
            ],
            how: "box"
        };
    }
    const i = O1(card.quote || `${card.back} ${card.back} ${card.front}`);
    if (!i.length) {
        return null;
    }
    let a = null;
    t.forEach((l, u)=>{
        const c = [];
        for (const h of [
            ...l
        ].filter((m)=>m.str.trim()).sort((m, v)=>m.top - v.top || m.left - v.left)){
            const m = c[c.length - 1];
            if (m && Math.abs(m[0].top - h.top) < h.height * 0.5) {
                m.push(h);
            } else {
                c.push([
                    h
                ]);
            }
        }
        for (const h of c){
            const m = new Set(O1(h.map((b)=>b.str).join(" ")));
            if (m.size < 2) {
                continue;
            }
            const k = i.filter((b)=>m.has(b)).length / i.length - Math.min(0.1, m.size / 400);
            if (!a || k > a.score) {
                a = {
                    score: k,
                    rects: Pv(h.map((b)=>({
                            page: u + 1,
                            left: b.left,
                            top: b.top,
                            width: b.width,
                            height: b.height
                        })))
                };
            }
        }
    });
    const o = a;
    if (o && o.score >= 0.3) {
        return {
            rects: o.rects,
            how: "guess"
        };
    }
    return null;
}
const Rb = 4 * 1024 * 1024;
async function jb(t) {
    if (/\.pdf$/i.test(t.name) || t.type === "application/pdf") {
        if (t.size > Rb) {
            throw new Error("This PDF is larger than 4 MB. Upload a smaller one.");
        }
        const r = await new Promise((resolve, reject)=>{
            const fileReader = new FileReader;
            fileReader.onload = ()=>resolve(String(fileReader.result));
            fileReader.onerror = ()=>reject(fileReader.error);
            fileReader.readAsDataURL(t);
        });
        return {
            fileName: t.name,
            pdf: r.slice(r.indexOf(",") + 1)
        };
    }
    const e = await t.text();
    if (e.length > 120000) {
        throw new Error("These notes are too long. Upload a shorter part (about 20,000 words at most).");
    }
    return {
        fileName: t.name,
        text: e
    };
}
const Ob = (created_at)=>{
    const e = new Date(created_at);
    if (Number.isNaN(e.getTime())) {
        return "";
    }
    return `${e.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric"
    })}, ${e.toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit"
    })}`;
};
const Ui = (file_name)=>file_name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") || "Notes";
function PbComponent({ participant, onBack }) {
    const [r, setR] = D1_exports.useState("make");
    const [s, setS] = D1_exports.useState(null);
    const [a, setA] = D1_exports.useState("pick");
    const [l, setL] = D1_exports.useState("");
    const [c, setC] = D1_exports.useState("reading");
    const [m, setM] = D1_exports.useState(null);
    const [k, setK] = D1_exports.useState([]);
    const [progress, setProgress] = D1_exports.useState(null);
    const [y, setY] = D1_exports.useState(null);
    const [C, setC_1] = D1_exports.useState("");
    const [N, setN] = D1_exports.useState(null);
    const [I, setI] = D1_exports.useState("");
    const L = async ()=>{
        setC_1("");
        try {
            const te = await it.myDecks(participant);
            setY(te);
            return te;
        } catch (error) {
            setC_1(cr(error));
            return null;
        }
    };
    const H = async (te, fresh = false)=>{
        setI(te);
        try {
            const M = await it.myDeck(participant, te);
            if (!M) {
                throw new Error("This set was not found. It may have been deleted.");
            }
            setN(fresh ? { ...M, fresh: true } : M);
            window.scrollTo({
                top: 0
            });
        } catch (error) {
            setC_1(cr(error));
        } finally{
            setI("");
        }
    };
    const onClose = ()=>{
        if (N?.local && N.kind === "pdf") {
            URL.revokeObjectURL(N.notes);
        }
        setN(null);
    };
    D1_exports.useEffect(()=>{
        L().then((te)=>{
            if (te != null && te.length) {
                setR("mine");
            }
        });
    }, []);
    const K = async (te)=>{
        setA("reading");
        setL("");
        try {
            const M = m?.fileName === te.name ? m : await jb(te);
            setM(M);
            const Y = await vb(it, participant, M);
            if (!Y.length) {
                throw new Error("No key points came back. Please try again.");
            }
            setK(Y.map((G)=>({
                    text: G,
                    keep: true
                })));
            setA("review");
        } catch (error) {
            setL(cr(error));
            setC("reading");
            setA("error");
        }
    };
    const oe = async ()=>{
        if (!m || !s) {
            return;
        }
        const te = k.filter((M)=>M.keep && M.text.trim()).map((M)=>M.text.trim());
        if (te.length) {
            setA("building");
            setL("");
            try {
                const M = await gb(it, participant, m, te, setProgress);
                if (M.deckId) {
                    await L();
                    await H(M.deckId, true);
                } else {
                    const notes = m.pdf ? URL.createObjectURL(s) : m.text ?? "";
                    setN({
                        id: "",
                        file_name: s.name,
                        kind: m.pdf ? "pdf" : "text",
                        notes,
                        cards: M.cards,
                        points: M.points,
                        created_at: new Date().toISOString(),
                        local: true,
                        fresh: true
                    });
                }
                setS(null);
                setM(null);
                setK([]);
                setProgress(null);
                setA("pick");
            } catch (error) {
                setL(cr(error));
                setC("building");
                setA("error");
            }
        }
    };
    const onCancel = ()=>{
        setS(null);
        setM(null);
        setK([]);
        setProgress(null);
        setL("");
        setA("pick");
    };
    const me = async (te)=>{
        if (window.confirm(`Delete the flashcards from "${Ui(te.file_name)}" and their notes? This cannot be undone.`)) {
            try {
                await it.deleteDeck(participant, te.id);
                if (N?.id === te.id) {
                    onClose();
                }
                await L();
            } catch (error) {
                setC_1(cr(error));
            }
        }
    };
    if (N) {
        return <LbComponent deck={N} participant={participant} onClose={onClose}/>;
    }
    return <main className="badge-pad mx-auto w-full max-w-[52rem] px-5 pb-16 pt-8 sm:px-8"><button onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand-700"><Cd1 className="h-4 w-4"/> Back to rating</button><h1 className="mt-4 text-[2rem] font-bold leading-tight tracking-[-0.02em] text-ink">My flashcards</h1><p className="mt-1 max-w-[60ch] text-[15px] text-muted">Upload your own notes and get flashcards to study with. Each set is saved with its notes. They are only for you and are not part of the rating.</p><div role="tablist" className="mt-6 flex gap-1 border-b border-line">{[
        [
            "make",
            "Make flashcards"
        ],
        [
            "mine",
            `My generated flashcards${y != null && y.length ? ` (${y.length})` : ""}`
        ]
    ].map(([te, M])=><button key={te} role="tab" aria-selected={r === te} onClick={()=>setR(te)} className={ve("-mb-px border-b-2 px-3 py-2 text-[15px] font-medium", r === te ? "border-brand-700 text-ink" : "border-transparent text-muted hover:text-ink")}>{M}</button>)}</div>{r === "make" && <section className="mt-6 rounded-2xl bg-panel p-5 ring-1 ring-line sm:p-6"><label className={ve("flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-line-strong px-5 py-6 hover:bg-page", a !== "pick" && a !== "error" && "pointer-events-none opacity-60")}><Wh className="h-6 w-6 shrink-0 text-brand-700"/><span className="min-w-0"><span className="block truncate text-[15px] font-semibold text-ink">{s ? s.name : "Upload your notes"}</span><span className="block text-sm text-muted">A PDF, photos or screenshots of your notes (pick several at once), or a text file. Up to 4 MB.</span></span><input type="file" accept=".pdf,.md,.markdown,.txt,.tex,.png,.jpg,.jpeg,.webp,image/*" multiple className="sr-only" onChange={(te)=>{
        const M = [
            ...te.target.files ?? []
        ];
        te.target.value = "";
        const Y = M.filter(xb);
        setA("pick");
        setM(null);
        setK([]);
        if (!Y.length) {
            return setS(M[0] ?? null);
        }
        setL("");
        Sb(Y).then((G)=>setS(G)).catch((G)=>{
            setL(cr(G));
            setC("reading");
            setA("error");
        });
    }}/></label>{a === "pick" && <><p className="mt-4 text-sm text-muted">First the AI finds the key points of your notes. You check them, then you get flashcards that cover every point you keep.</p><Button className="mt-4" variant="primary" size="lg" disabled={!s} onClick={()=>s && void K(s)}><H5 className="h-4 w-4"/> Find key points</Button></>}{a === "reading" && <IbComponent text="Finding the key points of your notes… this can take up to a minute."/>}{a === "review" && <MbComponent points={k} setPoints={setK} onMake={()=>void oe()} onCancel={onCancel}/>}{a === "building" && <Zb1Component progress={progress} count={k.filter((te)=>te.keep && te.text.trim()).length}/>}{a === "error" && <div className="mt-5 rounded-xl bg-bad-soft p-4" role="alert"><p className="text-[15px] font-semibold text-bad">{c === "reading" ? "The key points could not be found" : "Your flashcards could not be made"}</p><p className="mt-1 text-sm text-ink">{l}</p><div className="mt-3 flex flex-wrap gap-2"><Button variant="primary" onClick={()=>{
        if (c === "building") {
            return void oe();
        }
        return s && void K(s);
    }}><Q51 className="h-4 w-4"/> Try again</Button>{c === "building" && <Button variant="outline" onClick={()=>setA("review")}>Back to the key points</Button>}</div></div>}</section>}{r === "mine" && <section className="mt-6">{C && <p className="mb-3 rounded-xl bg-bad-soft p-3 text-sm text-bad" role="alert">{C}</p>}{y === null && !C && <p className="text-[15px] text-muted">Loading your flashcards…</p>}{y?.length === 0 && <div className="rounded-2xl bg-panel p-6 ring-1 ring-line"><p className="text-[15px] text-ink">You have not made any flashcards yet.</p><Button className="mt-4" variant="primary" onClick={()=>setR("make")}><Wh className="h-4 w-4"/> Upload notes</Button></div>}{!!(y != null && y.length) && <ul className="divide-y divide-line overflow-hidden rounded-2xl bg-panel ring-1 ring-line">{y.map((te)=><li key={te.id} className="flex items-center gap-3 px-4 py-3 sm:px-5"><button onClick={()=>void H(te.id)} disabled={!!I} className="flex min-w-0 flex-1 items-center gap-3 text-left"><Z51 className="h-5 w-5 shrink-0 text-brand-700" aria-hidden/><span className="min-w-0"><span className="block truncate text-[15px] font-semibold text-ink hover:text-brand-700">{Ui(te.file_name)}</span><span className="block text-sm text-muted">{te.count} flashcards · {te.kind === "pdf" ? "PDF" : "text"} · {Ob(te.created_at)}</span></span></button>{I === te.id ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-line-strong border-t-brand-700" aria-label="Opening"/> : <Button size="sm" variant="outline" onClick={()=>void H(te.id)} disabled={!!I}>Study</Button>}<button onClick={()=>void me(te)} className="rounded-full p-2 text-muted hover:bg-page hover:text-bad" title="Delete this set" aria-label={`Delete ${Ui(te.file_name)}`}><V5 className="h-4 w-4"/></button></li>)}</ul>}</section>}</main>;
}
function IbComponent({ text }) {
    return <p className="mt-5 flex items-center gap-3 text-[15px] text-ink" role="status"><span className="h-5 w-5 animate-spin rounded-full border-2 border-line-strong border-t-brand-700" aria-hidden/>{text}</p>;
}
function MbComponent({ points, setPoints, onMake, onCancel }) {
    const [s, setS] = D1_exports.useState("");
    const length = points.filter((u)=>u.keep && u.text.trim()).length;
    const o = (u, c)=>setPoints(points.map((h, m)=>{
            if (m === u) {
                return {
                    ...h,
                    ...c
                };
            }
            return h;
        }));
    const l = ()=>{
        if (s.trim()) {
            setPoints([
                ...points,
                {
                    text: s.trim(),
                    keep: true,
                    own: true
                }
            ]);
            setS("");
        }
    };
    return <div className="mt-5"><h2 className="text-lg font-semibold text-ink">Check the key points</h2><p className="mt-1 max-w-[62ch] text-sm text-muted">These are the ideas the AI found most worth remembering. You know your course best: untick what you don't need, fix the wording, or add anything it missed. Every ticked point gets at least one flashcard.</p><ol className="mt-4 space-y-2">{points.map((u, c)=><li key={c} className={ve("flex items-start gap-3 rounded-xl px-3 py-2 ring-1 ring-line", u.keep ? "bg-panel" : "bg-page opacity-70")}><input type="checkbox" checked={u.keep} onChange={(h)=>o(c, {
                keep: h.target.checked
            })} className="mt-2 h-4 w-4 shrink-0 accent-brand-700" aria-label={`Keep point ${c + 1}`}/><textarea value={u.text} onChange={(h)=>o(c, {
                text: h.target.value
            })} rows={Math.min(4, Math.max(1, Math.ceil(u.text.length / 70)))} className="min-w-0 flex-1 resize-none bg-transparent py-1 text-[15px] leading-snug text-ink outline-none focus:rounded-md focus:ring-2 focus:ring-brand-700/30" aria-label={`Key point ${c + 1}`}/>{u.own && <span className="mt-1.5 shrink-0 rounded-full bg-page px-2 py-0.5 text-xs text-muted ring-1 ring-line">yours</span>}</li>)}</ol><div className="mt-3 flex gap-2"><input value={s} onChange={(u)=>setS(u.target.value)} onKeyDown={(u)=>u.key === "Enter" && (u.preventDefault(), l())} placeholder="Add a key point the AI missed" className="min-w-0 flex-1 rounded-xl bg-panel px-3 py-2 text-[15px] text-ink ring-1 ring-line placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-700/40"/><Button variant="outline" onClick={l} disabled={!s.trim()}><Zp className="h-4 w-4"/> Add</Button></div><div className="mt-5 flex flex-wrap items-center gap-3"><Button variant="primary" size="lg" disabled={!length} onClick={onMake}>Make flashcards for {length} point{length === 1 ? "" : "s"}</Button><Button variant="outline" onClick={onCancel}>Start over</Button></div></div>;
}
function Zb1Component({ progress, count }) {
    const r = [
        "cards",
        "check",
        "fill",
        "save"
    ];
    const n = progress ? r.indexOf(progress.step) : 0;
    const s = [
        {
            key: "cards",
            label: `Making flashcards for your ${count} key point${count === 1 ? "" : "s"}`
        },
        {
            key: "check",
            label: "Checking that every point is covered"
        },
        ...progress != null && progress.missed ? [
            {
                key: "fill",
                label: `Adding cards for ${progress.missed} point${progress.missed === 1 ? "" : "s"} no card covered`
            }
        ] : [],
        {
            key: "save",
            label: "Saving your set"
        }
    ];
    return <ol className="mt-5 space-y-2.5" role="status" aria-live="polite">{s.map((i)=>{
        const a = r.indexOf(i.key);
        const o = a < n ? "done" : a === n ? "now" : "next";
        return <li key={i.key} className={ve("flex items-center gap-3 text-[15px]", o === "next" ? "text-muted" : "text-ink")}>{o === "done" ? <Ys className="h-5 w-5 text-good" aria-hidden/> : o === "now" ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-line-strong border-t-brand-700" aria-hidden/> : <span className="h-5 w-5 rounded-full border-2 border-line" aria-hidden/>}{i.label}</li>;
    })}<li className="pt-1 text-sm text-muted">This can take a minute or two.</li></ol>;
}
function DbComponent({ points, current, onOpen }) {
    const length = points.filter((s)=>s.cards.length).length;
    return <section className="mt-4 rounded-2xl bg-panel p-4 ring-1 ring-line" aria-label="Key points"><div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="text-[15px] font-semibold text-ink">Key points</h2><p className="text-sm text-muted">{length} of {points.length} covered</p></div><ul className="mt-2 divide-y divide-line">{points.map((s, i)=><li key={i} className={ve("flex items-start gap-2.5 py-2", s.cards.includes(current) && "rounded-lg bg-page")}>{s.cards.length ? <Ys className="mt-0.5 h-4 w-4 shrink-0 text-good" aria-label="Covered"/> : <R5 className="mt-0.5 h-4 w-4 shrink-0 text-bad" aria-label="Not covered"/>}<div className="min-w-0 flex-1"><Mr1 text={s.text} className="prose-card text-[14px] leading-snug"/><div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted">{s.cards.length ? s.cards.map((a)=><button key={a} onClick={()=>onOpen(a)} className={ve("rounded-full px-2 py-0.5 ring-1 ring-line hover:bg-page hover:text-ink", a === current && "bg-ink text-white ring-ink hover:bg-ink hover:text-white")}>Card {a + 1}</button>) : <span>No card covers this yet</span>}{s.added && <span>· added after the check</span>}</div></div></li>)}</ul></section>;
}
/** A student's own set: notes beside the cards, the part of the notes each card comes from, a list of
 * all questions (shown first right after the set is made), and an optional rating of each card. */
function LbComponent({ deck, participant, onClose }) {
    let S;
    const [view, setView] = D1_exports.useState(deck.fresh ? "overview" : "study");
    const [r, setR] = D1_exports.useState(true);
    const [s, setS] = D1_exports.useState(0);
    const [a, setA] = D1_exports.useState(false);
    const [l, setL] = D1_exports.useState(null);
    const cRef = D1_exports.useRef(null);
    const hRef = D1_exports.useRef(null);
    const card = deck.cards[s];
    const v = deck.kind === "pdf";
    const k = D1_exports.useMemo(()=>{
        if (!v && card) {
            return jv(deck.notes, card);
        }
        return null;
    }, [
        v,
        deck.notes,
        card
    ]);
    const b = D1_exports.useMemo(()=>{
        if (v && card && l) {
            return Nb(l, card);
        }
        return null;
    }, [
        v,
        card,
        l
    ]);
    const found = v ? !!b : !!k;
    const w = a && found;
    const onShow = ()=>{
        if (!r) {
            setR(true);
        }
        setTimeout(()=>{
            if (v) {
                if (b) {
                    cRef.current?.scrollTo(b.rects[0]);
                }
            } else {
                const N = hRef.current;
                const j = N?.querySelector("#source-mark");
                if (N && j) {
                    N.scrollTo({
                        top: Math.max(0, j.offsetTop - N.offsetTop - N.clientHeight / 3),
                        behavior: "smooth"
                    });
                }
            }
            if (window.matchMedia("(max-width: 1023px)").matches) {
                document.getElementById("your-notes")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }, 80);
    };
    D1_exports.useEffect(()=>{
        if (w && r && window.matchMedia("(min-width: 1024px)").matches) {
            onShow();
        }
    }, [
        w,
        s
    ]);
    return <main className="badge-pad mx-auto w-full max-w-[90rem] px-5 pb-16 pt-6 sm:px-8"><div className="flex flex-wrap items-center justify-between gap-3"><button onClick={onClose} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand-700"><Cd1 className="h-4 w-4"/> My flashcards</button><Button size="sm" variant="outline" className="hidden lg:inline-flex" onClick={()=>setR((C)=>!C)}>{r ? <U5 className="h-4 w-4"/> : <F5 className="h-4 w-4"/>} {r ? "Hide notes" : "Show notes"}</Button></div><h1 className="mt-3 text-[1.6rem] font-bold leading-tight tracking-[-0.02em] text-ink">{Ui(deck.file_name)}</h1><StudyTabs view={view} setView={setView} count={deck.cards.length}/>{deck.local && <p className="mt-1 text-sm text-bad">These flashcards could not be saved, so they will be gone when you leave this page. Download them to keep them.</p>}{view === "overview" ? <QuestionsOverview deck={deck} onStudy={(C)=>{
        setA(false);
        setS(C);
        setView("study");
        window.scrollTo({
            top: 0
        });
    }}/> : <div className={ve("mt-4 grid gap-6", r && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]")}>{r && <section id="your-notes" aria-label="Your notes" className="order-2 lg:order-1"><div className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line lg:sticky lg:top-20">{v ? deck.notes ? <Mb1 ref={cRef} url={deck.notes} marks={w && b ? b.rects : []} onText={setL}/> : <p className="p-5 text-[15px] text-muted">The PDF for this set is not available.</p> : <div ref={hRef} className="h-[75vh] overflow-y-auto px-5 py-4"><Mr1 text={deck.notes} className="prose-notes" mark={w ? k : null}/></div>}</div></section>}<div className={ve("order-1 lg:order-2", !r && "mx-auto w-full max-w-[52rem]")}><BbComponent name={Ui(deck.file_name)} cards={deck.cards} i={s} flipped={a} onFlip={()=>setA((C)=>!C)} onGo={(C)=>{
        setA(false);
        setS((R)=>Math.max(0, Math.min(deck.cards.length - 1, R + C)));
    }}/><BComponent card={card} flipped={a} found={found} how={v ? b?.how : "text"} waiting={v && !l && !!deck.notes} onShow={onShow}/>{!!deck.id && !deck.local && <MyCardRating key={s} participant={participant} deckId={deck.id} index={s} answerSeen={a}/>}{!!((S = deck.points) != null && S.length) && <DbComponent points={deck.points} current={s} onOpen={(C)=>{
        setA(false);
        setS(Math.max(0, Math.min(deck.cards.length - 1, C)));
    }}/>}</div></div>}</main>;
}
/** Switches between studying card by card and the list of all questions. */
function StudyTabs({ view, setView, count }) {
    return <div role="tablist" aria-label="View" className="mt-4 flex gap-1 border-b border-line">{[
        [
            "study",
            "Study cards"
        ],
        [
            "overview",
            `All questions (${count})`
        ]
    ].map(([id, label])=><button key={id} role="tab" aria-selected={view === id} onClick={()=>setView(id)} className={ve("-mb-px border-b-2 px-3 py-2 text-[15px] font-medium", view === id ? "border-brand-700 text-ink" : "border-transparent text-muted hover:text-ink")}>{label}</button>)}</div>;
}

/** Every question of the set at once, grouped under the key points they test, with answers on demand. */
function QuestionsOverview({ deck, onStudy }) {
    const [showAnswers, setShowAnswers] = D1_exports.useState(false);
    const points = deck.points ?? [];
    const byCard = new Map();
    points.forEach((p, k)=>p.cards.forEach((c)=>byCard.set(c, [
                ...byCard.get(c) ?? [],
                k
            ])));
    const covered = points.filter((p)=>p.cards.length).length;
    // Cards in the order of the key points they test; cards that test none come last.
    const order = [];
    const seen = new Set();
    points.forEach((p)=>p.cards.forEach((c)=>{
            if (!seen.has(c) && c < deck.cards.length) {
                seen.add(c);
                order.push(c);
            }
        }));
    deck.cards.forEach((_, c)=>!seen.has(c) && order.push(c));
    const groups = [];
    for (const c of order){
        const k = (byCard.get(c) ?? [
            -1
        ])[0];
        const last = groups[groups.length - 1];
        if (last && last.point === k) {
            last.cards.push(c);
        } else {
            groups.push({
                point: k,
                cards: [
                    c
                ]
            });
        }
    }
    return <section className="mt-5" aria-label="All questions"><div className="flex flex-wrap items-center justify-between gap-3"><p className="max-w-[62ch] text-[15px] text-muted">{deck.fresh ? "Your set is ready. Here is every question at a glance" : "Every question in this set"}{points.length ? `, grouped by the key point it tests (${covered} of ${points.length} points covered).` : "."} Choose a question to study from there.</p><Button variant="outline" size="sm" onClick={()=>setShowAnswers((x)=>!x)}>{showAnswers ? "Hide answers" : "Show answers"}</Button></div><div className="mt-4 space-y-4">{groups.map((g, gi)=><div key={gi} className="rounded-2xl bg-panel p-4 ring-1 ring-line">{g.point >= 0 ? <div className="mb-2 flex items-start gap-2 text-sm text-muted"><Ys className="mt-0.5 h-4 w-4 shrink-0 text-good" aria-hidden/><Mr1 text={points[g.point].text} className="prose-card text-sm leading-snug text-muted"/></div> : points.length > 0 && <p className="mb-2 text-sm text-muted">More questions</p>}<ol className="space-y-1">{g.cards.map((c)=><li key={c}><button onClick={()=>onStudy(c)} className="group flex w-full items-start gap-3 rounded-xl px-2 py-2 text-left hover:bg-page"><span className="mt-0.5 w-7 shrink-0 text-right text-sm tabular-nums text-muted">{c + 1}.</span><span className="min-w-0 flex-1"><Mr1 text={deck.cards[c].front} className="prose-card font-semibold text-ink"/>{showAnswers && <Mr1 text={deck.cards[c].back} className="prose-card mt-1 text-[15px] text-muted"/>}</span><Yp className="mt-1 h-4 w-4 shrink-0 text-muted opacity-0 group-hover:opacity-100" aria-hidden/></button></li>)}</ol></div>)}</div>{points.some((p)=>!p.cards.length) && <p className="mt-4 rounded-xl bg-warn-soft p-3 text-sm text-ink">Some key points have no question yet: {points.filter((p)=>!p.cards.length).map((p)=>p.text).join("; ")}</p>}</section>;
}

/** The same 0 to 5 scores evaluators give, for a student's own card. Optional; saved as they click,
 * with the active time spent on the card. */

const fmtTime = (sec)=>{
    const t = Math.max(0, Math.round(sec));
    const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), x = t % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`;
};
/** Time spent, counted only while the page is open and the person is active. */ function LiveTime({ card, total, className }) {
    const [, setTick] = D1_exports.useState(0);
    D1_exports.useEffect(()=>{
        const id = window.setInterval(()=>setTick((x)=>x + 1), 1000);
        return ()=>window.clearInterval(id);
    }, []);
    return <span className={ve("inline-flex items-center gap-1.5 text-[13px] tabular-nums text-muted", className)} title="Counts only while this page is open and you are active"><svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/></svg><span>{fmtTime(card())} on this card{total ? <> · {fmtTime(total())} on this set</> : null}</span></span>;
}

function MyCardRating({ participant, deckId, index, answerSeen }) {
    const [scores, setScores] = D1_exports.useState({});
    const [comment, setComment] = D1_exports.useState("");
    const [state, setState] = D1_exports.useState("idle");
    const [open, setOpen] = D1_exports.useState(false);
    const timer = D1_exports.useRef({
        base: 0,
        active: 0,
        input: Date.now()
    });
    const latest = D1_exports.useRef({
        scores,
        comment
    });
    latest.current = {
        scores,
        comment
    };
    D1_exports.useEffect(()=>{
        let gone = false;
        it.myCardRatings(participant, deckId).then((rows)=>{
            const row = (rows ?? []).find((x)=>x.card_index === index);
            if (gone || !row) {
                return;
            }
            setScores(Object.fromEntries(Gl.map((k)=>[
                    k,
                    row[k] ?? null
                ])));
            setComment(row.comment ?? "");
            timer.current.base = row.seconds ?? 0;
            setOpen(true);
            setState("saved");
        }).catch(()=>undefined);
        return ()=>{
            gone = true;
        };
    }, [
        participant,
        deckId,
        index
    ]);
    // Active time on this card: counted while the page is visible and in use (as for evaluators).
    D1_exports.useEffect(()=>{
        const touch = ()=>timer.current.input = Date.now();
        const tick = window.setInterval(()=>{
            if (document.visibilityState === "visible" && Date.now() - timer.current.input < 120000) {
                timer.current.active += 1;
            }
        }, 1000);
        const events = [
            "pointerdown",
            "pointermove",
            "keydown",
            "wheel",
            "touchstart"
        ];
        events.forEach((e)=>window.addEventListener(e, touch, {
                passive: true
            }));
        return ()=>{
            window.clearInterval(tick);
            events.forEach((e)=>window.removeEventListener(e, touch));
        };
    }, []);
    const save = async (next)=>{
        setState("saving");
        try {
            await it.rateMyCard(participant, deckId, index, {
                ...next.scores,
                comment: next.comment,
                seconds: Math.round(timer.current.base + timer.current.active)
            });
            setState("saved");
        } catch  {
            setState("error");
        }
    };
    const pick = (key, value)=>{
        const next = {
            scores: {
                ...latest.current.scores,
                [key]: value
            },
            comment: latest.current.comment
        };
        setScores(next.scores);
        void save(next);
    };
    const rated = Gl.filter((k)=>scores[k] !== null && scores[k] !== undefined).length;
    if (!answerSeen && !open) {
        return null;
    }
    return <section className="mt-4 rounded-2xl bg-panel p-4 ring-1 ring-line" aria-label="Rate this card"><button type="button" onClick={()=>setOpen((x)=>!x)} aria-expanded={open} className="flex w-full items-center justify-between gap-3 text-left"><span><span className="block text-[15px] font-semibold text-ink">Rate this card <span className="font-normal text-muted">(optional)</span></span><span className="block text-sm text-muted">{rated ? `${rated} of ${Gl.length} scored` : "Same scores as the study: 0 (very bad) to 5 (very good). It helps us improve the flashcards."}</span>{open && <LiveTime card={()=>Math.round(timer.current.base + timer.current.active)} className="mt-1"/>}</span><N5 className={ve("h-5 w-5 shrink-0 text-muted transition-transform", open && "rotate-180")} aria-hidden/></button>{open && <div className="mt-3 space-y-1">{ln.map((X)=><div key={X.key} role="radiogroup" aria-label={`${X.label}: ${X.help} 0 is very bad, 5 is very good.`} className="grid items-center gap-x-3 gap-y-1.5 rounded-xl px-1 py-1.5 sm:grid-cols-[minmax(0,1fr)_auto]"><div className="min-w-0"><div className="text-[15px] font-semibold leading-tight text-ink">{X.label}</div><div className="mt-0.5 text-[13px] leading-snug text-muted">{X.help}</div></div><div className="flex gap-1.5">{lb.map((Ae, Fe)=>{
                const on = scores[X.key] === Fe;
                return <button key={Fe} type="button" role="radio" aria-checked={on} disabled={!answerSeen} aria-label={`${Fe}, ${Ae}`} title={answerSeen ? `${Fe}: ${Ae}` : "Turn the card over first"} onClick={()=>pick(X.key, Fe)} className={ve("h-9 flex-1 rounded-lg border text-[15px] font-semibold tabular-nums disabled:opacity-45 sm:w-9 sm:flex-none", on ? "text-white" : "border-line-strong bg-panel text-ink hover:border-brand-600 hover:text-brand-700")} style={on ? {
                    background: Yn[Fe],
                    borderColor: Yn[Fe]
                } : undefined}>{Fe}</button>;
            })}</div></div>)}<label className="block pt-2 text-sm font-medium text-ink" htmlFor={`my-comment-${index}`}>Comment (optional)</label><Textarea id={`my-comment-${index}`} className="mt-1 min-h-[3.5rem]" maxLength={2000} value={comment} onChange={(e)=>setComment(e.target.value)} onBlur={()=>void save({
                scores: latest.current.scores,
                comment: latest.current.comment
            })}/><p className="text-sm text-muted" role="status">{state === "saving" ? "Saving…" : state === "saved" ? "Saved." : state === "error" ? "Could not save. Check your connection and try again." : !answerSeen ? "Turn the card over to score it." : ""}</p></div>}</section>;
}

function BComponent({ card, flipped, found, how, waiting, onShow }) {
    if (!card) {
        return null;
    }
    if (!flipped) {
        return <p className="mt-4 text-sm text-muted">Turn the card over to see where it comes from in your notes.</p>;
    }
    const a = card.page ? `Page ${card.page}` : "";
    const o = how === "box" ? "Marked on the page" : how === "guess" ? "Closest match in your notes" : "From your notes";
    return <div className="mt-4 rounded-2xl bg-panel p-4 ring-1 ring-line"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold text-muted">{found ? o : "Source"}{a && found ? ` · ${a}` : ""}</p>{found && <button type="button" onClick={onShow} className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-brand-700 hover:underline"><Qp className="h-4 w-4" aria-hidden/> Show in notes</button>}</div>{card.quote ? <blockquote className="mt-2 border-l-2 border-[#facc15] pl-3 text-[15px] text-ink"><Mr1 text={card.quote} className="prose-card"/></blockquote> : null}{!found && <p className="mt-1 text-sm text-muted">{waiting ? "Finding it in your notes…" : "The place in your notes could not be found for this card."}</p>}{found && how === "box" && <p className="mt-1 text-sm text-muted">Handwritten or photographed notes are marked approximately.</p>}</div>;
}
function BbComponent({ name, cards, i: i_1, flipped, onFlip, onGo }) {
    const a = cards[i_1];
    D1_exports.useEffect(()=>{
        const o = (l)=>{
            var u;
            var c;
            if (!((u = l.target) != null && u.closest("input, textarea, select"))) {
                if (l.key === "ArrowRight") {
                    onGo(1);
                } else if (l.key === "ArrowLeft") {
                    onGo(-1);
                } else if (l.key === " " || l.key === "Enter") {
                    if ((c = l.target) != null && c.closest("button, a")) {
                        return;
                    }
                    l.preventDefault();
                    onFlip();
                }
            }
        };
        window.addEventListener("keydown", o);
        return ()=>window.removeEventListener("keydown", o);
    });
    return <section><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-[15px] text-ink"><b>{cards.length}</b> flashcards from <b>{name}</b></p><div className="flex gap-2"><Button variant="outline" onClick={()=>void N6(`${name}-flashcards.csv`, wb([
            "question",
            "answer",
            "source"
        ], cards.map((o)=>[
                o.front,
                o.back,
                [
                    o.page ? `p. ${o.page}` : "",
                    o.quote ?? ""
                ].filter(Boolean).join(": ")
            ])), "text/csv")}><I5 className="h-4 w-4"/> Download</Button></div></div><div key={i_1} role="button" tabIndex={0} aria-label={flipped ? "Answer side. Press to turn back." : "Question side. Press to see the answer."} onClick={onFlip} className="flip card-in mt-4 cursor-pointer rounded-2xl"><div className={ve("flip-inner", flipped && "is-flipped")}><div className="flip-face flex min-h-[15rem] flex-col rounded-2xl bg-front px-6 py-5 shadow-[0_12px_28px_-20px_rgba(20,33,63,0.5)]" aria-hidden={flipped}><div className="text-[13px] font-medium text-white/65">Question {i_1 + 1} of {cards.length}</div><div className="flex flex-1 items-center py-3"><Mr1 text={a.front} className="prose-card on-dark w-full font-semibold"/></div><div className="flex items-center justify-end gap-1.5 text-[13px] font-medium text-white/75"><Xo className="h-3.5 w-3.5" aria-hidden/> Press to see the answer</div></div><div className="flip-face flip-back flex min-h-[15rem] flex-col rounded-2xl border border-line bg-panel px-6 py-5 shadow-[0_12px_28px_-20px_rgba(20,33,63,0.5)]" aria-hidden={!flipped}><div className="text-[13px] font-medium text-muted">Answer</div><div className="flex flex-1 items-center py-3"><Mr1 text={a.back} className="prose-card w-full"/></div><div className="flex items-center justify-end gap-1.5 text-[13px] font-medium text-muted"><Xo className="h-3.5 w-3.5" aria-hidden/> Back to the question</div></div></div></div><div className="mt-4 flex items-center justify-between"><Button variant="outline" disabled={i_1 === 0} onClick={()=>onGo(-1)}><Jp className="h-4 w-4"/> Previous</Button><span className="text-sm tabular-nums text-muted">{i_1 + 1} / {cards.length}</span><Button variant="outline" disabled={i_1 === cards.length - 1} onClick={()=>onGo(1)}>Next <Yp className="h-4 w-4"/></Button></div></section>;
}
const Iv = "How good are these flashcards?";
const Mv = "Read the study notes, turn each flashcard over to see its answer, then score it from 0 (very bad) to 5 (very good). There are no right or wrong answers.";
let vt = {
    title: "",
    shuffle: true,
    open: true,
    notes: {},
    words: {},
    sets: []
};
let ml = [];
let zv = [];
let Dv = Iv;
let Lv = Mv;
let pc = false;
function Ub(study) {
    vt = {
        title: study.title,
        shuffle: study.shuffle,
        open: study.open,
        notes: vt?.notes ?? {},
        words: Object.fromEntries(study.sets.map((e)=>[
                e.id,
                e.words ?? 0
            ])),
        sets: study.sets.map((e)=>({
                id: e.id,
                topic: e.topic,
                subject: e.subject,
                notes: e.id,
                cards: e.cards,
                points: e.points ?? 0
            }))
    };
    ml = vt.sets.flatMap((e)=>e.cards);
    zv = [
        ...new Set(vt.sets.map((e)=>e.subject || "Other"))
    ];
    Dv = study.heading.trim() || Iv;
    Lv = study.intro.trim() || Mv;
    pc = !!study.student_cards;
}
const P1 = "flashcards.content.v2";
const I1 = "flashcards.notes.";
async function Fb(t, e) {
    if (vt.notes[t] !== undefined) {
        return vt.notes[t];
    }
    try {
        const r = await e(t);
        vt.notes[t] = r;
        try {
            sessionStorage.setItem(I1 + t, r);
        } catch  {}
        return r;
    } catch (error) {
        const n = sessionStorage.getItem(I1 + t);
        if (n !== null) {
            return vt.notes[t] = n;
        }
        throw error;
    }
}
async function qb(t) {
    try {
        const e = await Promise.race([
            t(),
            new Promise((resolve, reject)=>setTimeout(()=>reject(new Error("The server took too long to answer.")), 20000))
        ]);
        try {
            localStorage.setItem(P1, JSON.stringify(e));
        } catch  {}
        return {
            study: e,
            fromCache: false
        };
    } catch (error) {
        try {
            const r = JSON.parse(localStorage.getItem(P1) ?? "null");
            if (r != null && r.sets) {
                return {
                    study: r,
                    fromCache: true
                };
            }
        } catch  {}
        throw error;
    }
}
function $v(t) {
    if (!vt.shuffle) {
        return vt.sets;
    }
    const e = t.trim().toUpperCase();
    return vt.sets.map((r)=>({
            ...r,
            cards: E6(r.cards, _6(`${e}|${r.id}`))
        }));
}
const Bv = {
    correctness: null,
    faithfulness: null,
    source_match: null,
    one_idea: null,
    clarity: null,
    worth_learning: null,
    overall_quality: null,
    feedback: "",
    updated_at: ""
};
const Uv = (t)=>{
    if (Xn(t)) {
        return "done";
    }
    if (fl(t) > 0 || t != null && t.feedback) {
        return "partial";
    }
    return "todo";
};
function Hb(participant, ratings, r) {
    const map = new Map;
    $v(participant).forEach((s)=>s.cards.forEach((i, a)=>map.set(i.id, a + 1)));
    return [
        ...r
    ].filter((s)=>ratings[s] && map.has(s)).map((card_id)=>{
        const i = ratings[card_id];
        return {
            card_id,
            position: map.get(card_id) ?? null,
            ...Object.fromEntries(Gl.map((a)=>[
                    a,
                    i[a]
                ])),
            comment: i.feedback,
            rated_at: i.updated_at,
            seconds: i.seconds ?? null
        };
    });
}
function M1(t) {
    const e = {};
    for (const r of t){
        e[r.card_id] = {
            ...Bv,
            ...Object.fromEntries(Gl.map((n)=>[
                    n,
                    r[n] ?? null
                ])),
            feedback: r.comment ?? "",
            updated_at: r.rated_at ?? "",
            seconds: r.seconds ?? undefined
        };
    }
    return e;
}
const Fv = "flashcards.student.v1";
function Vb() {
    try {
        const t = localStorage.getItem(Fv);
        if (t) {
            return JSON.parse(t);
        }
        return null;
    } catch  {
        return null;
    }
}
function Wb(t) {
    try {
        localStorage.setItem(Fv, JSON.stringify(t));
        return true;
    } catch  {
        return false;
    }
}
const Gb = {
    done: "bg-brand-700",
    partial: "bg-brand-100",
    todo: "bg-line"
};
function KbComponent({ sets, synced, ratings, done, participant, savedLocally, onContinue, onOpenSet, onUseId, onClear, onMakeCards }) {
    const [h, setH] = D1_exports.useState(false);
    const [v, setV] = D1_exports.useState(false);
    const [b, setB] = D1_exports.useState("");
    const [w, setW] = D1_exports.useState("");
    const [S, setS] = D1_exports.useState(false);
    const [R, setR] = D1_exports.useState(false);
    const ml_length = ml.length;
    const I = Object.keys(ratings).length > 0;
    const P = ml_length > 0 && done === ml_length;
    const L = ln.map((H)=>{
        const V = Object.values(ratings).map((K)=>K[H.key]).filter((K)=>K !== null);
        return {
            ...H,
            mean: V.length ? V.reduce((acc, item)=>acc + item, 0) / V.length : null
        };
    });
    return <div className="scroll-slim min-h-0 flex-1 overflow-y-auto"><div className="badge-pad mx-auto w-full max-w-[60rem] px-5 pb-16 pt-12 sm:px-8 lg:pt-20"><section><h1 className="max-w-[16ch] text-[2.5rem] font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[3.25rem]">{P ? "All cards rated. Thank you." : Dv}</h1><p className="mt-4 max-w-[52ch] whitespace-pre-line text-lg text-muted">{P ? synced ? "Your scores are saved. You can close this page." : "Your last scores are still being saved. Keep this page open until the top bar says Saved." : Lv}</p><div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">{!P && <Button size="lg" variant="primary" onClick={onContinue}>{I ? "Continue rating" : "Start rating"} <Aa1 className="h-5 w-5"/></Button>}{onMakeCards && <Button size="lg" variant="outline" onClick={onMakeCards}><Xp className="h-5 w-5"/> Make flashcards from your notes</Button>}<span className="text-[15px] text-muted"><span className="font-semibold tabular-nums text-ink">{done}</span> of {ml_length} cards rated{!savedLocally && ". This browser cannot keep your place, so note your ID below before you close the page"}</span></div></section>{I && <Hb1Component participant={participant}/>}{zv.map((H)=>{
        const V = sets.filter((K)=>(K.subject || "Other") === H);
        return <section key={H} className="mt-12" aria-labelledby={`subject-${H}`}><h2 id={`subject-${H}`} className="text-sm font-semibold text-muted">{H}</h2><ul className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">{V.map((K)=>{
            const length = K.cards.filter((me)=>Xn(ratings[me.id])).length;
            const ye = K.cards.length > 0 && length === K.cards.length;
            return <li key={K.id}><button onClick={()=>onOpenSet(K.id)} aria-label={`Set ${K.id}, ${K.topic}, ${length} of ${K.cards.length} cards rated`} className="flex h-full w-full flex-col rounded-xl bg-panel p-4 text-left ring-1 ring-line hover:ring-brand-600"><span className="flex items-center justify-between text-[13px] tabular-nums text-muted">{K.id}{ye ? <Ys className="h-4 w-4 text-brand-700" aria-label="Done"/> : length > 0 && <span>{length}/{K.cards.length}</span>}</span><span className="mt-1.5 flex-1 text-base font-semibold leading-snug text-ink">{K.topic}</span><span className="mt-4 flex gap-1" aria-hidden>{K.cards.map((me)=><span key={me.id} className={ve("h-1 flex-1 rounded-full", Gb[Uv(ratings[me.id])])}/>)}</span></button></li>;
        })}</ul></section>;
    })}<section id="results" className="mt-12 scroll-mt-6" aria-labelledby="results-title"><h2 id="results-title" className="text-sm font-semibold text-muted">Your results so far</h2><div className="mt-2.5 rounded-xl bg-panel p-5 ring-1 ring-line">{I ? <dl className="grid gap-x-10 gap-y-3 sm:grid-cols-2">{L.map((H)=><div key={H.key} className="grid grid-cols-[8rem_minmax(0,1fr)_2rem] items-center gap-3"><dt className="text-[15px] text-ink">{H.label}</dt><dd className="h-1.5 overflow-hidden rounded-full bg-line" aria-hidden><div className="h-full rounded-full bg-brand-700" style={{
            width: `${(H.mean ?? 0) / ob * 100}%`
        }}/></dd><dd className="text-right text-[15px] font-semibold tabular-nums text-ink">{H.mean === null ? "–" : H.mean.toFixed(1)}</dd></div>)}</dl> : <p className="text-[15px] text-muted">Your average score on each point appears here once you rate your first card.</p>}</div></section><footer className="mt-8 text-sm text-muted"><div className="flex flex-wrap items-center justify-between gap-3"><p className="flex items-center gap-2" title="Your anonymous ID. Your scores are saved under it.">Your ID<span id="participant-id" className="rounded-lg bg-panel px-2.5 py-1 text-sm font-semibold tabular-nums text-ink ring-1 ring-line">{participant}</span><Button size="icon" variant="ghost" aria-label="Copy your ID" title="Copy your ID" onClick={()=>void navigator.clipboard?.writeText(participant).then(()=>{
            setR(true);
            setTimeout(()=>setR(false), 1500);
        }).catch(()=>{})}>{R ? <Ys className="h-4 w-4 text-good"/> : <P5 className="h-4 w-4"/>}</Button></p><span className="flex items-center gap-1">{!v && <Button size="sm" variant="ghost" onClick={()=>setV(true)}>Continue from another device</Button>}{h ? <><Button size="sm" variant="danger" onClick={()=>{
        setH(false);
        onClear();
    }}>Yes, start over</Button><Button size="sm" variant="ghost" onClick={()=>setH(false)}>Cancel</Button></> : I && <Button size="sm" variant="ghost" onClick={()=>setH(true)}>Start over</Button>}</span></div>{v && <form className="mt-3 rounded-xl bg-panel p-4 ring-1 ring-line" onSubmit={(H)=>{
        H.preventDefault();
        setS(true);
        setW("");
        onUseId(b).then(()=>{
            setV(false);
            setB("");
        }).catch((V)=>setW(cr(V))).finally(()=>setS(false));
    }}><label htmlFor="other-id" className="text-[15px] text-ink">Type the ID shown on your other device to carry on where you left off.</label><div className="mt-2 flex flex-wrap gap-2"><Input id="other-id" value={b} onChange={(H)=>setB(H.target.value)} placeholder="P-7KQ2ZD" className="w-44 uppercase" autoComplete="off"/><Button type="submit" variant="primary" disabled={S || !b.trim()}>{S ? "Checking…" : "Continue"}</Button><Button type="button" variant="ghost" onClick={()=>{
        setV(false);
        setW("");
    }}>Cancel</Button></div>{w && <p className="mt-2 text-sm text-bad" role="alert">{w}</p>}</form>}</footer></div></div>;
}
function JbComponent({ set, setIndex, cardIndex, ratings, notesScale, onNotesScale, onRate, onGoCard, onPrev, onNext, nextLabel }) {
    const h = set.cards[cardIndex];
    const evaluation = ratings[h.id];
    const v = Xn(evaluation);
    const [k, setK] = D1_exports.useState(()=>vt.notes[set.id] ?? null);
    const [T, setT] = D1_exports.useState(false);
    const [y, setY] = D1_exports.useState(0);
    D1_exports.useEffect(()=>{
        let X = true;
        setK(vt.notes[set.id] ?? null);
        setT(false);
        Fb(set.id, (D)=>it.getNotes(D)).then((D)=>X && setK(D)).catch(()=>X && setT(true));
        return ()=>{
            X = false;
        };
    }, [
        set.id,
        y
    ]);
    const C = (X)=>Math.max(0, ln.findIndex((D)=>(X?.[D.key] ?? null) === null));
    const [R, setR] = D1_exports.useState("notes");
    const [j, setJ] = D1_exports.useState(()=>C(evaluation));
    const [P, setP] = D1_exports.useState(false);
    const [H, setH] = D1_exports.useState(false);
    const [K, setK_1] = D1_exports.useState(()=>new Set);
    const answerSeen = K.has(h.id) || fl(evaluation) > 0;
    const me = D1_exports.useMemo(()=>{
        if (k) {
            return jv(k, h);
        }
        return null;
    }, [
        k,
        h
    ]);
    const te = answerSeen && !!me;
    function M(X = false) {
        if (X) {
            setR("notes");
        }
        requestAnimationFrame(()=>{
            const D = peRef.current?.querySelector("#source-mark");
            const peRef_current = peRef.current;
            if (D && peRef_current) {
                peRef_current.scrollTo({
                    top: Math.max(0, D.offsetTop - peRef_current.offsetTop - peRef_current.clientHeight / 3),
                    behavior: "smooth"
                });
            }
        });
    }
    const YRef = D1_exports.useRef(null);
    const GRef = D1_exports.useRef(null);
    const neRef = D1_exports.useRef(null);
    const peRef = D1_exports.useRef(null);
    const xeRef = D1_exports.useRef({
        evaluation,
        row: j,
        done: v,
        answerSeen,
        ratings
    });
    xeRef.current = {
        evaluation,
        row: j,
        done: v,
        answerSeen,
        ratings
    };
    const UeRef = D1_exports.useRef({
        base: evaluation?.seconds ?? 0,
        active: 0,
        input: Date.now()
    });
    const ot = ()=>Math.round(UeRef.current.base + UeRef.current.active);
    D1_exports.useEffect(()=>{
        const X = ()=>UeRef.current.input = Date.now();
        const D = window.setInterval(()=>{
            if (document.visibilityState === "visible" && Date.now() - UeRef.current.input < 120000) {
                UeRef.current.active += 1;
            }
        }, 1000);
        const re = [
            "pointerdown",
            "pointermove",
            "keydown",
            "wheel",
            "touchstart"
        ];
        re.forEach((ue)=>window.addEventListener(ue, X, {
                passive: true
            }));
        return ()=>{
            window.clearInterval(D);
            re.forEach((ue)=>window.removeEventListener(ue, X));
        };
    }, []);
    D1_exports.useEffect(()=>{
        UeRef.current = {
            base: xeRef.current.ratings[h.id]?.seconds ?? 0,
            active: 0,
            input: Date.now()
        };
        const X = h.id;
        return ()=>{
            const re = xeRef.current.ratings[X];
            if (UeRef.current.active >= 1 && re && (fl(re) > 0 || re.feedback)) {
                onRate(X, {
                    seconds: ot()
                });
            }
        };
    }, [
        h.id
    ]);
    function Me() {
        if (xeRef.current.answerSeen) {
            onNext();
        } else {
            Ve();
        }
    }
    function Ve() {
        setH((X)=>!X);
        setK_1((X)=>{
            if (X.has(h.id)) {
                return X;
            }
            return new Set(X).add(h.id);
        });
        M();
    }
    D1_exports.useEffect(()=>{
        setJ(C(ratings[h.id]));
        setP(false);
        setH(false);
        neRef.current?.scrollTo({
            top: 0
        });
        YRef.current?.focus({
            preventScroll: true
        });
    }, [
        h.id
    ]);
    D1_exports.useEffect(()=>{
        peRef.current?.scrollTo({
            top: 0
        });
    }, [
        set.id
    ]);
    function Pn(X, D) {
        const key = ln[X].key;
        onRate(h.id, {
            [key]: D,
            seconds: ot()
        });
        const ue = {
            ...xeRef.current.evaluation ?? {},
            [key]: D
        };
        const Ae = (In)=>(ue[ln[In].key] ?? null) === null;
        const Fe = [
            ...ln.keys()
        ];
        const Mt = Fe.find((In)=>In > X && Ae(In)) ?? Fe.find(Ae);
        if (Mt === undefined) {
            setJ(X);
            GRef.current?.focus();
        } else {
            rr(Mt);
        }
    }
    function rr(X) {
        setJ(X);
        requestAnimationFrame(()=>document.getElementById(`point-${X}`)?.scrollIntoView({
                block: "nearest",
                behavior: "smooth"
            }));
    }
    D1_exports.useEffect(()=>{
        const X = (D)=>{
            const D_target = D.target;
            if (!(D.metaKey || D.ctrlKey || D.altKey || D_target.closest("input, textarea, select"))) {
                if (D.key === " " && !D_target.closest("button, a, [role=button]")) {
                    D.preventDefault();
                    setR("card");
                    Ve();
                } else if (/^[0-5]$/.test(D.key)) {
                    D.preventDefault();
                    setR("card");
                    if (xeRef.current.answerSeen) {
                        Pn(xeRef.current.row, Number(D.key));
                    }
                } else if (D.key === "ArrowDown" || D.key === "ArrowUp") {
                    D.preventDefault();
                    rr(Math.min(ln.length - 1, Math.max(0, xeRef.current.row + (D.key === "ArrowDown" ? 1 : -1))));
                } else if (D.key === "Enter" && !D_target.closest("button, a, [role=button]")) {
                    D.preventDefault();
                    Me();
                }
            }
        };
        window.addEventListener("keydown", X);
        return ()=>window.removeEventListener("keydown", X);
    }, [
        h.id,
        onNext
    ]);
    const ls = P || !!(evaluation != null && evaluation.feedback);
    return <div className="flex min-h-0 flex-1 flex-col lg:flex-row"><div role="tablist" aria-label="Panel" className="m-3 grid shrink-0 grid-cols-2 gap-1 rounded-full bg-line p-1 text-sm font-medium lg:hidden">{[
        "notes",
        "card"
    ].map((X)=><button key={X} role="tab" aria-selected={R === X} onClick={()=>setR(X)} className={ve("rounded-full py-1.5", R === X ? "bg-panel text-ink shadow-sm" : "text-muted")}>{X === "notes" ? "Study notes" : `Card ${cardIndex + 1} of ${set.cards.length}`}</button>)}</div><section aria-label="Original study notes" className={ve("min-h-0 flex-1 flex-col border-line bg-panel lg:flex lg:border-r", R === "notes" ? "flex" : "hidden")}><div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-6 py-3 lg:px-10"><div className="min-w-0"><h1 className="truncate text-lg font-semibold leading-tight text-ink">{set.topic}</h1><div className="text-[13px] text-muted">Study notes, {(k === null ? vt.words[set.id] ?? 0 : A6(k)).toLocaleString()} words</div></div><div className="flex shrink-0 items-center" role="group" aria-label="Text size"><Button size="icon" variant="ghost" disabled={notesScale <= 0.86} onClick={()=>onNotesScale(Math.round((notesScale - 0.1) * 10) / 10)} aria-label="Smaller text" title="Smaller text"><span className="text-xs font-semibold">A</span></Button><Button size="icon" variant="ghost" disabled={notesScale >= 1.39} onClick={()=>onNotesScale(Math.round((notesScale + 0.1) * 10) / 10)} aria-label="Larger text" title="Larger text"><span className="text-lg font-semibold leading-none">A</span></Button></div></div><div ref={peRef} className="scroll-slim min-h-0 flex-1 overflow-y-auto px-6 py-6 lg:px-10" tabIndex={0} style={{
        fontSize: `${notesScale * 100}%`
    }}><div className="mx-auto max-w-[40rem]">{T ? <p className="text-sm text-bad" role="alert">The notes could not be loaded. <button className="underline" onClick={()=>setY((X)=>X + 1)}>Try again</button></p> : k === null ? <p className="flex items-center gap-2 text-sm text-muted" role="status"><span className="h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-brand-700" aria-hidden/> Loading the notes…</p> : k ? <Mr1 text={k} className="!text-[1.0625em]" mark={te ? me : null}/> : <p className="text-sm text-muted">No notes are attached to this set.</p>}</div></div></section><section aria-label="Flashcard to rate" className={ve("min-h-0 flex-1 flex-col lg:flex", R === "card" ? "flex" : "hidden")}><div ref={neRef} className="scroll-slim min-h-0 flex-1 overflow-y-auto px-4 pb-4 pt-4 sm:px-6 lg:px-8"><div className="mx-auto max-w-[43rem]"><div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2"><ol className="flex flex-wrap items-center gap-1.5" aria-label={`Cards in set ${set.id}`}>{set.cards.map((X, D)=>{
        const re = Uv(ratings[X.id]);
        const ue = D === cardIndex;
        return <li key={X.id}><button onClick={()=>onGoCard(D)} aria-current={ue ? "step" : undefined} aria-label={`Card ${D + 1}, ${re === "done" ? "rated" : re === "partial" ? "started" : "not rated"}`} className={ve("flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-semibold tabular-nums", re === "done" ? "bg-brand-700 text-white" : re === "partial" ? "bg-brand-100 text-brand-800" : "bg-panel text-muted ring-1 ring-inset ring-line-strong", ue && "ring-2 ring-brand-700 ring-offset-2 ring-offset-[var(--page)]")}>{re === "done" ? <Ys className="h-3.5 w-3.5" aria-hidden/> : D + 1}</button></li>;
    })}</ol><span className="flex flex-wrap items-center gap-x-3 gap-y-1 whitespace-nowrap"><LiveTime card={ot} total={()=>set.cards.reduce((sum, c)=>sum + (c.id === h.id ? ot() : (xeRef.current.ratings[c.id]?.seconds ?? 0)), 0)}/><span className="text-[13px] tabular-nums text-muted" title="Anonymous card ID">Card {cardIndex + 1} of {set.cards.length} <span className="text-faint">({h.id})</span></span></span></div><div key={h.id} ref={YRef} role="button" tabIndex={0} aria-label={H ? "Answer side. Press to turn back to the question." : "Question side. Press to turn the card over and see the answer."} onClick={Ve} onKeyDown={(X)=>{
        if (X.key === " ") {
            X.preventDefault();
            Ve();
        } else if (X.key === "Enter") {
            X.preventDefault();
            Me();
        }
    }} className="flip card-in cursor-pointer rounded-2xl"><div className={ve("flip-inner", H && "is-flipped")}><div className="flip-face flex min-h-[13.5rem] flex-col rounded-2xl bg-front px-6 py-5 shadow-[0_12px_28px_-20px_rgba(20,33,63,0.5)]" aria-hidden={H}><div className="text-[13px] font-medium text-white/65">Question</div><div className="flex flex-1 items-center py-3"><Mr1 text={h.front} className="prose-card on-dark w-full font-semibold"/></div><div className="flex items-center justify-end gap-1.5 text-[13px] font-medium text-white/75"><Xo className="h-3.5 w-3.5" aria-hidden/> Press the card to see the answer</div></div><div className="flip-face flip-back flex min-h-[13.5rem] flex-col rounded-2xl border border-line bg-panel px-6 py-5 shadow-[0_12px_28px_-20px_rgba(20,33,63,0.5)]" aria-hidden={!H}><div className="text-[13px] font-medium text-muted">Answer</div><div className="flex flex-1 items-center py-3"><Mr1 text={h.back} className="prose-card w-full"/></div><div className="flex items-center justify-between gap-1.5 text-[13px] font-medium text-muted">{me ? <button type="button" className="inline-flex items-center gap-1.5 rounded-md text-brand-700 hover:underline" onClick={(X)=>{
        X.stopPropagation();
        M(window.matchMedia("(max-width: 1023px)").matches);
    }}><Qp className="h-3.5 w-3.5" aria-hidden/> Source highlighted in the notes</button> : <span>No matching part found in the notes</span>}<span className="inline-flex items-center gap-1.5"><Xo className="h-3.5 w-3.5" aria-hidden/> Back to the question</span></div></div></div></div><div className="mt-6"><div className="mb-1 flex flex-wrap items-end justify-between gap-x-3 gap-y-1 px-3"><h2 className="text-base font-semibold text-ink">Rate this card</h2>{!answerSeen && <p className="w-full text-sm text-muted sm:order-last">Turn the card over first, so you rate it with the answer in mind.</p>}<div className="flex w-full justify-between text-xs text-muted sm:w-[17.25rem]" aria-hidden><span>0 very bad</span><span>5 very good</span></div></div><div className={ve(!answerSeen && "pointer-events-none opacity-40")} aria-disabled={!answerSeen}>{ln.map((X, D)=>{
        const re = evaluation?.[X.key] ?? null;
        const ue = answerSeen && D === j;
        return <div key={X.key} id={`point-${D}`} role="radiogroup" aria-label={`${X.label}: ${X.help} 0 is very bad, 5 is very good.`} onClick={()=>setJ(D)} className={ve("grid items-center gap-x-3 gap-y-1.5 rounded-xl px-3 py-2 sm:grid-cols-[minmax(0,1fr)_auto]", ue && "bg-brand-50")}><div className="min-w-0"><div className="text-[15px] font-semibold leading-tight text-ink">{X.label}</div>{ue && <div className="mt-0.5 text-[13px] leading-snug text-muted">{X.help}</div>}</div><div className="flex gap-1.5">{lb.map((Ae, Fe)=>{
            const Mt = re === Fe;
            return <button key={Fe} type="button" role="radio" aria-checked={Mt} disabled={!answerSeen} aria-label={`${Fe}, ${Ae}`} title={`${Fe}: ${Ae}`} onClick={(nr)=>{
                nr.stopPropagation();
                Pn(D, Fe);
            }} className={ve("h-10 flex-1 rounded-lg border text-base font-semibold tabular-nums sm:w-10 sm:flex-none", Mt ? "text-white" : "border-line-strong bg-panel text-ink hover:border-brand-600 hover:text-brand-700")} style={Mt ? {
                background: Yn[Fe],
                borderColor: Yn[Fe]
            } : undefined}>{Fe}</button>;
        })}</div></div>;
    })}</div></div><div className="mt-3 px-3">{ls ? <div><label htmlFor="card-comment" className="mb-1 block text-sm font-medium text-ink">Comment <span className="font-normal text-muted">(optional)</span></label><Textarea key={h.id} id="card-comment" placeholder="What is wrong with this card, or how could it be improved?" maxLength={4000} autoFocus={P && !(evaluation != null && evaluation.feedback)} value={evaluation?.feedback ?? ""} onChange={(X)=>onRate(h.id, {
            feedback: X.target.value,
            seconds: ot()
        })} className="min-h-[4.5rem] rounded-xl text-[15px]"/></div> : <Button variant="ghost" size="sm" className="-ml-3" onClick={()=>setP(true)}><$5 className="h-4 w-4"/> Add a comment</Button>}</div></div></div><div className="badge-safe shrink-0 border-t border-line bg-panel px-4 py-3 sm:px-6 lg:px-8"><div className="mx-auto flex max-w-[43rem] items-center gap-3"><Button disabled={!onPrev} onClick={()=>onPrev?.()}><Cd1 className="h-4 w-4"/> Back</Button><span className="hidden text-[13px] text-faint xl:inline">Space turns the card, 0 to 5 score a line, Enter goes on</span><Button ref={GRef} variant={v ? "primary" : "outline"} className="ml-auto max-w-[62%] sm:max-w-none" onClick={onNext}><span className="truncate">{v ? nextLabel : "Skip for now"}</span> <Aa1 className="h-4 w-4 shrink-0"/></Button></div></div></section><span className="sr-only" aria-live="polite">Set {setIndex + 1}, card {cardIndex + 1}</span></div>;
}
function YbComponent() {
    const t = D1_exports.useMemo(Vb, []);
    const [e, setE] = D1_exports.useState("home");
    const [n, setN] = D1_exports.useState(null);
    const [i, setI] = D1_exports.useState(()=>t?.participant || Mf());
    const [o, setO] = D1_exports.useState(()=>t?.ratings ?? {});
    const [u, setU] = D1_exports.useState(()=>t?.unsent ?? []);
    const [h, setH] = D1_exports.useState(()=>t?.reviewed ?? []);
    const [v, setV] = D1_exports.useState("idle");
    const sets = D1_exports.useMemo(()=>$v(i), [
        i
    ]);
    const [T, setT] = D1_exports.useState(()=>{
        if (vt.sets.some((re)=>re.id === t?.set)) {
            return t.set;
        }
        return vt.sets[0]?.id ?? "";
    });
    const [y, setY] = D1_exports.useState(()=>t?.card ?? 0);
    const [C, setC] = D1_exports.useState(()=>t?.notesScale ?? 1);
    const [N, setN_1] = D1_exports.useState(null);
    const [savedLocally, setSavedLocally] = D1_exports.useState(true);
    const LRef = D1_exports.useRef(false);
    D1_exports.useEffect(()=>{
        setSavedLocally(Wb({
            participant: i,
            ratings: o,
            set: T,
            card: y,
            notesScale: C,
            unsent: u,
            reviewed: h
        }));
    }, [
        i,
        o,
        T,
        y,
        C,
        u,
        h
    ]);
    D1_exports.useEffect(()=>{
        let D = true;
        const re = window.location.hash.match(/followup=([0-9a-f-]{36})/i)?.[1];
        (async ()=>{
            const Ae = re ? await it.followupParticipant(re).catch(()=>null) : i;
            if (!Ae) {
                return;
            }
            const due = await it.dueFollowups(Ae).catch(()=>[]);
            if (D && due.length) {
                setN({
                    participant: Ae,
                    due
                });
                setE("followup");
            }
        })();
        return ()=>{
            D = false;
        };
    }, []);
    D1_exports.useEffect(()=>{
        it.myRatings(i).then((D)=>{
            const re = M1(D);
            setO((ue)=>{
                const Ae = {
                    ...ue
                };
                for (const [Fe, Mt] of Object.entries(re)){
                    if (!Ae[Fe] || Ae[Fe].updated_at < Mt.updated_at) {
                        Ae[Fe] = Mt;
                    }
                }
                return Ae;
            });
        }).catch(()=>{});
    }, [
        i
    ]);
    const HRef = D1_exports.useRef({
        participant: i,
        ratings: o,
        unsent: u
    });
    HRef.current = {
        participant: i,
        ratings: o,
        unsent: u
    };
    const VRef = D1_exports.useRef(false);
    const K = D1_exports.useCallback(async ()=>{
        const { participant, ratings, unsent } = HRef.current;
        if (VRef.current || unsent.length === 0) {
            return;
        }
        VRef.current = true;
        setV("sending");
        const Ae = new Set(unsent);
        try {
            await it.saveRatings(participant, Hb(participant, ratings, Ae));
            const Fe = ratings;
            setU((Mt)=>Mt.filter((nr)=>!Ae.has(nr) || HRef.current.ratings[nr] !== Fe[nr]));
            setV("idle");
        } catch  {
            setV("error");
        } finally{
            VRef.current = false;
        }
    }, []);
    D1_exports.useEffect(()=>{
        if (u.length === 0) {
            return;
        }
        const D = setTimeout(()=>void K(), v === "error" ? 15000 : 1200);
        return ()=>clearTimeout(D);
    }, [
        u,
        v,
        K
    ]);
    D1_exports.useEffect(()=>{
        const D = ()=>document.visibilityState === "hidden" && void K();
        document.addEventListener("visibilitychange", D);
        window.addEventListener("online", D);
        return ()=>{
            document.removeEventListener("visibilitychange", D);
            window.removeEventListener("online", D);
        };
    }, [
        K
    ]);
    D1_exports.useEffect(()=>{
        if (!N) {
            return;
        }
        const D = setTimeout(()=>setN_1(null), 4000);
        return ()=>clearTimeout(D);
    }, [
        N
    ]);
    D1_exports.useEffect(()=>{
        if (e === "home" && LRef.current) {
            LRef.current = false;
            requestAnimationFrame(()=>document.getElementById("results")?.scrollIntoView({
                    block: "start"
                }));
        }
    }, [
        e
    ]);
    const onRate = D1_exports.useCallback((D, re)=>{
        setO((ue)=>({
                ...ue,
                [D]: {
                    ...ue[D] ?? Bv,
                    ...re,
                    updated_at: k6()
                }
            }));
        setU((ue)=>{
            if (ue.includes(D)) {
                return ue;
            }
            return [
                ...ue,
                D
            ];
        });
    }, []);
    const onUseId = D1_exports.useCallback(async (D)=>{
        const re = D.trim().toUpperCase();
        if (!C6.test(re)) {
            throw new Error("That does not look like an ID. It looks like P-7KQ2ZD.");
        }
        if (re === i) {
            return;
        }
        if (HRef.current.unsent.length) {
            await K();
        }
        const ue = await it.myRatings(re);
        if (ue.length === 0) {
            throw new Error("No scores are saved under that ID. Check it and try again.");
        }
        setI(re);
        setO(M1(ue));
        setU([]);
        setH([]);
        setE("home");
        setN_1({
            text: `Continuing as ${re}: ${ue.length} cards found.`
        });
    }, [
        i,
        K
    ]);
    const me = D1_exports.useMemo(()=>ml.filter((D)=>Xn(o[D.id])).length, [
        o
    ]);
    const ml_length = ml.length;
    const M = ml_length ? Math.round(me / ml_length * 100) : 0;
    const setIndex = Math.max(0, sets.findIndex((D)=>D.id === T));
    const set = sets[setIndex];
    const cardIndex = set ? Math.min(Math.max(0, y), set.cards.length - 1) : 0;
    function pe(D, re) {
        setT(D);
        setY(re);
        setE("rate");
    }
    function onOpenSet(D) {
        const re = sets.find((Ae)=>Ae.id === D);
        if (!re) {
            return;
        }
        const ue = re.cards.findIndex((Ae)=>!Xn(o[Ae.id]));
        pe(D, ue < 0 ? 0 : ue);
    }
    function onContinue() {
        for(let D = 0; D < sets.length; D++){
            const re = sets[(setIndex + D) % sets.length];
            const ue = re.cards.findIndex((Ae)=>!Xn(o[Ae.id]));
            if (ue >= 0) {
                return pe(re.id, ue);
            }
        }
        pe(T, cardIndex);
    }
    const ot = sets[setIndex - 1];
    const Me = sets[setIndex + 1];
    const Ve = D1_exports.useCallback(()=>{
        if (Me) {
            setT(Me.id);
            setY(0);
            setE("rate");
        } else {
            setE("home");
        }
    }, [
        Me
    ]);
    const onNext = D1_exports.useCallback(()=>{
        if (set) {
            if (cardIndex < set.cards.length - 1) {
                setY(cardIndex + 1);
            } else if ((set.points ?? 0) > 0 && !h.includes(set.id) && set.cards.every((D)=>Xn(o[D.id]))) {
                setE("review");
            } else {
                Ve();
            }
        }
    }, [
        set,
        cardIndex,
        h,
        o,
        Ve
    ]);
    const onDone = D1_exports.useCallback(()=>{
        if (set) {
            setH((D)=>{
                if (D.includes(set.id)) {
                    return D;
                }
                return [
                    ...D,
                    set.id
                ];
            });
        }
        Ve();
    }, [
        set,
        Ve
    ]);
    const onPrev = cardIndex > 0 ? ()=>setY(cardIndex - 1) : ot ? ()=>{
        setT(ot.id);
        setY(ot.cards.length - 1);
    } : null;
    if (!set) {
        return <div className="flex h-full items-center justify-center p-6"><Nl1Component tone="error">There are no flashcards to rate yet. Please check back later.</Nl1Component></div>;
    }
    const nextLabel = cardIndex < set.cards.length - 1 ? "Next card" : Me ? `Next set: ${Me.topic}` : "Finish";
    return <div className="flex h-full flex-col"><header className="shrink-0 border-b border-line bg-panel"><div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-4 py-2 lg:px-6"><button onClick={()=>setE("home")} className="flex items-center gap-2.5 rounded-lg py-1 pr-1" aria-label="Flashcard Evaluation, overview"><XbComponent/><span className="text-[17px] font-bold tracking-[-0.01em] text-ink">{vt.title || "Flashcard Evaluation"}</span></button>{e === "rate" && <div className="order-3 flex w-full items-center justify-center gap-1 lg:order-none lg:ml-4 lg:w-auto"><Button size="icon" variant="ghost" disabled={!ot} onClick={()=>ot && onOpenSet(ot.id)} aria-label="Previous set" title="Previous set"><Jp className="h-5 w-5"/></Button><button onClick={()=>setE("home")} className="rounded-lg px-2 py-1 text-sm text-muted hover:text-brand-700" title="Show all sets">Set <span className="font-semibold tabular-nums text-ink">{setIndex + 1}</span> of {sets.length}</button><Button size="icon" variant="ghost" disabled={!Me} onClick={()=>Me && onOpenSet(Me.id)} aria-label="Next set" title="Next set"><Yp className="h-5 w-5"/></Button></div>}<div className="ml-auto flex items-center gap-4"><div className="hidden items-center gap-2.5 md:flex"><span className="whitespace-nowrap text-sm text-muted"><span className="font-semibold tabular-nums text-ink">{me}</span> / {ml_length} cards</span><div className="h-1.5 w-28 overflow-hidden rounded-full bg-line xl:w-36" role="progressbar" aria-label="Overall progress" aria-valuemin={0} aria-valuemax={ml_length} aria-valuenow={me}><div className="h-full rounded-full bg-brand-700" style={{
        width: `${M}%`
    }}/></div></div><span className={ve("hidden items-center gap-1 whitespace-nowrap text-[13px] sm:inline-flex", v === "error" ? "text-bad" : "text-muted")} role="status" title="Your scores are saved as you go">{u.length === 0 ? <Ys className="h-4 w-4 text-good" aria-hidden/> : v === "error" ? <J51 className="h-4 w-4" aria-hidden/> : <O5 className="h-4 w-4" aria-hidden/>}{u.length === 0 ? "Saved" : v === "error" ? "Offline, will retry" : "Saving…"}</span><div className="flex items-center"><Button size="sm" variant="ghost" onClick={()=>{
        LRef.current = true;
        if (e === "home") {
            document.getElementById("results")?.scrollIntoView({
                block: "start",
                behavior: "smooth"
            });
        }
        setE("home");
    }}><A5 className="h-4 w-4"/> Results</Button>{pc && <Button size="sm" variant="ghost" onClick={()=>setE("make")} aria-current={e === "make" ? "page" : undefined} aria-label="My flashcards" title="My flashcards"><Xp className="h-4 w-4" aria-hidden/> <span className="hidden sm:inline">My flashcards</span></Button>}<a href="#admin" className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted hover:bg-page hover:text-ink" title="Admin sign in"><D5 className="h-4 w-4" aria-hidden/> Admin</a></div></div></div><div className="h-0.5 bg-line md:hidden" aria-hidden><div className="h-full bg-brand-700" style={{
        width: `${M}%`
    }}/></div></header>{e === "make" ? <PbComponent participant={i} onBack={()=>setE("home")}/> : e === "followup" && n ? <Db1Component participant={n.participant} due={n.due} onDone={()=>{
        setN(null);
        if (/followup=/.test(window.location.hash)) {
            history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        setE("home");
    }}/> : e === "review" ? <Cb1Component set={set} participant={i} nextLabel={Me ? `Next set: ${Me.topic}` : "Finish"} onDone={onDone}/> : e === "home" ? <KbComponent onMakeCards={pc ? ()=>setE("make") : undefined} sets={sets} synced={u.length === 0} ratings={o} done={me} participant={i} savedLocally={savedLocally} onContinue={onContinue} onOpenSet={onOpenSet} onUseId={onUseId} onClear={()=>{
        setI(Mf());
        setO({});
        setU([]);
        setH([]);
        setN_1({
            text: "Started over with a new ID."
        });
    }}/> : <JbComponent set={set} setIndex={setIndex} cardIndex={cardIndex} ratings={o} notesScale={C} onNotesScale={setC} onRate={onRate} onGoCard={setY} onPrev={onPrev} onNext={onNext} nextLabel={nextLabel}/>}{N && <div role={N.error ? "alert" : "status"} className={ve("fixed bottom-20 left-1/2 z-30 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-full px-5 py-2.5 text-sm font-medium text-white shadow-lg", N.error ? "bg-bad" : "bg-ink")}>{N.text}</div>}</div>;
}
function XbComponent() {
    return <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden><rect x="2" y="6" width="28" height="21" rx="5" fill="var(--brand-700)"/><path d="M10.5 16.8l3.8 3.8 7.4-7.8" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
const Qb = D1_exports.lazy(()=>import("./admin/Admin.jsx"));
function Qv1Component({ text }) {
    return <div className="flex h-full items-center justify-center p-6"><div className="flex items-center gap-3 text-[15px] text-muted" role="status"><span className="h-5 w-5 animate-spin rounded-full border-2 border-line-strong border-t-brand-700" aria-hidden/>{text}</div></div>;
}
function ZbComponent() {
    const [t, setT] = D1_exports.useState({
        phase: "loading"
    });
    const [r, setR] = D1_exports.useState(0);
    D1_exports.useEffect(()=>{
        let alive = true;
        // Show the copy saved on the last visit straight away, then refresh it quietly.
        let saved = null;
        if (r === 0 && it.mode !== "demo") {
            try {
                saved = localStorage.getItem(P1);
                const cached = saved ? JSON.parse(saved) : null;
                if (cached?.sets?.length) {
                    Ub(cached);
                    if (cached.title) {
                        document.title = cached.title;
                    }
                    setT({
                        phase: "ready",
                        offline: false,
                        open: cached.open
                    });
                    Promise.race([
                        it.getStudy(),
                        new Promise((_, reject)=>setTimeout(()=>reject(new Error("timeout")), 30000))
                    ]).then((fresh)=>{
                        if (!alive || !fresh?.sets) {
                            return;
                        }
                        const text = JSON.stringify(fresh);
                        if (text !== saved) {
                            try {
                                localStorage.setItem(P1, text);
                            } catch  {}
                            Ub(fresh);
                            if (fresh.title) {
                                document.title = fresh.title;
                            }
                            setT({
                                phase: "ready",
                                offline: false,
                                open: fresh.open
                            });
                        }
                    }).catch(()=>alive && setT((x)=>({
                                ...x,
                                offline: true
                            })));
                    return ()=>{
                        alive = false;
                    };
                }
            } catch  {}
        }
        setT({
            phase: "loading"
        });
        qb(()=>it.getStudy()).then(({ study, fromCache })=>{
            Ub(study);
            if (study.title) {
                document.title = study.title;
            }
            setT({
                phase: "ready",
                offline: fromCache,
                open: study.open
            });
        }).catch((s)=>setT({
                phase: "error",
                message: s instanceof Error ? s.message : String(s)
            }));
    }, [
        r
    ]);
    if (t.phase === "loading") {
        return <Qv1Component text="Loading the flashcards…"/>;
    }
    if (t.phase === "ready" && !t.open) {
        return <div className="flex h-full items-center justify-center p-6 text-center"><div className="max-w-md"><h1 className="text-2xl font-semibold text-ink">This study is closed</h1><p className="mt-2 text-[15px] text-muted">Thank you for your interest. Scores can no longer be added.</p></div></div>;
    }
    if (t.phase === "ready") {
        return <div className="flex h-full flex-col">{it.mode === "demo" && <div className="bg-brand-50 px-4 py-1.5 text-center text-sm text-brand-800" role="status">Demo mode: scores are kept in this browser only. Connect Supabase in config.js to collect real results.</div>}{t.offline && <div className="bg-warn-soft px-4 py-1.5 text-center text-sm text-warn" role="status">You are offline, so this is the copy from your last visit. Your scores are kept and saved when you are back online.</div>}<div className="min-h-0 flex-1"><YbComponent/></div></div>;
    }
    return <div className="flex h-full items-center justify-center p-6"><div className="max-w-md text-center"><h1 className="text-xl font-semibold text-ink">The flashcards could not be loaded</h1><p className="mt-2 text-[15px] text-muted">Check your internet connection and try again. If it keeps happening, tell the research team.</p><p className="mt-2 text-xs text-faint">{t.message}</p><button className="mt-5 h-10 rounded-full bg-brand-700 px-5 text-[15px] font-medium text-white hover:bg-brand-800" onClick={()=>setR((s)=>s + 1)}>Try again</button></div></div>;
}
function E9Component() {
    const [t, setT] = D1_exports.useState(()=>location.hash.startsWith("#admin"));
    D1_exports.useEffect(()=>{
        const r = ()=>setT(location.hash.startsWith("#admin"));
        window.addEventListener("hashchange", r);
        return ()=>window.removeEventListener("hashchange", r);
    }, []);
    if (t) {
        return <D1_exports.Suspense fallback=<Qv1Component text="Loading…"/>><Qb/></D1_exports.Suspense>;
    }
    return <ZbComponent/>;
}
const Hv = ()=>document.documentElement.classList.toggle("has-badge", !!document.getElementById("nl-badge-frame"));
new MutationObserver(Hv).observe(document.body, {
    childList: true
});
Hv();
G0.createRoot(document.getElementById("root")).render(<fg.StrictMode><E9Component/></fg.StrictMode>);
export { tb as A, Button as B, Ys as C, I5 as D, M5 as E, Wh as F, rb as G, C6 as H, Input as I, _6 as J, Nl1Component as N, Zp as P, Q51 as R, Select as S, V5 as T, H5 as a, it as b, Se as c, ve as d, Mr1 as e, cr as f, Sb as g, Textarea as h, xb as i, N6 as k, n9 as l, S9Component as m, Xv as n, t9 as o, ln as p, Gl as q, D1_exports as r, Xo as s, N5 as t, r9 as u, wb as v, A6 as w, Yn as x, lb as y, i9 as z };


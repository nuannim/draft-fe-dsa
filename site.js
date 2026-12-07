// ===================================================================
// Shared code for every page of the site:
//   index.html (student ID, Roadmap, Results) · flowchart-web/ · lab-web/
// Needs site-config.js and lab-data.js loaded first.
// A page that lives in a sub-folder sets  window.SITE_ROOT = "../"  first.
//
// Where things are saved (this browser only, one set per student ID):
//   site:<id>:lesson:<lesson-id>  {done, total, seen}   written by flowchart-web
//   site:<id>:flow:<lab>          {"1": {pass, png}}     written by flowchart-web
//   site:<id>:fcode:<lab>:<n>     flowchart program      written by flowchart-web
//   site:<id>:py:<lab>            {hash, results, firstPass}  written by lab-web
//   site:<id>:pycode:<lab>        Python code            written by lab-web
// The student ID itself is kept for this browser tab only (sessionStorage),
// so the next person on a shared lab computer must type their own ID.
// ===================================================================
(function () {
  "use strict";
  const ROOT = window.SITE_ROOT || "";
  const CFG = window.SITE_CONFIG || { openModules: 0, modules: [] };
  const LABS = (window.LAB_DATA && window.LAB_DATA.labs) || {};
  const SID_KEY = "site:sid";

  const ls = {
    get(k) { try { const v = localStorage.getItem(k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked: page still works */ } },
  };

  // With requireId: false in site-config.js there is no ID page: everyone is "guest".
  const NEED_ID = CFG.requireId !== false;
  function sid() {
    let v = "";
    try { v = sessionStorage.getItem(SID_KEY) || ""; } catch (e) { v = window.__sid || ""; }
    return v || (NEED_ID ? "" : "guest");
  }
  function setSid(v) { try { sessionStorage.setItem(SID_KEY, v); } catch (e) { window.__sid = v; } }
  function validSid(v) { return /^\d{8}$/.test(v); }
  function signOut() { try { sessionStorage.removeItem(SID_KEY); } catch (e) { window.__sid = ""; } location.href = ROOT + "index.html"; }
  // Call at the top of every page except the ID page. Returns false (and leaves) when there is no ID yet.
  function requireSid() {
    if (sid()) return true;
    location.replace(ROOT + "index.html?next=" + encodeURIComponent(location.href));
    return false;
  }

  const key = (area, k) => `site:${sid()}:${area}:${k}`;
  const get = (area, k) => ls.get(key(area, k));
  const set = (area, k, v) => ls.set(key(area, k), v);

  // ---------- steps ----------
  const STEPS = [];
  CFG.modules.forEach((w) => w.steps.forEach((s) => {
    if (s.kind === "lessons") s.lessons.forEach((id) => STEPS.push({ module: w.n, kind: "lesson", id }));
    else if (s.kind === "guides") s.pages.forEach((id) => STEPS.push({ module: w.n, kind: "guide", id }));
    else STEPS.push({ module: w.n, kind: s.kind, lab: s.lab, problems: s.problems }); // eslint-disable-line
  }));
  const moduleOf = (n) => CFG.modules.find((w) => w.n === n);
  const isOpen = (module) => module <= CFG.openModules;
  // Lessons are numbered in the order of the roadmap (ids such as "lesson-mod" have no number in them).
  const lessonNum = (id) => STEPS.filter((s) => s.kind === "lesson").findIndex((s) => s.id === id) + 1;
  function exists(st) { return st.kind === "lesson" || st.kind === "guide" || !!LABS[st.lab]; }
  function same(a, b) { return a && b && a.kind === b.kind && (a.kind === "lesson" || a.kind === "guide" ? a.id === b.id : a.lab === b.lab); }
  // Python guide pages (guide-web) are numbered in roadmap order too.
  const guideNum = (id) => STEPS.filter((s) => s.kind === "guide").findIndex((s) => s.id === id) + 1;
  const guideTitle = (id) => (window.SITE_GUIDE_TITLES && window.SITE_GUIDE_TITLES[id]) || id;
  function find(match) { return STEPS.findIndex((s) => same(s, match)); }
  function url(st) {
    if (st.kind === "lesson") return ROOT + "flowchart-web/index.html#" + st.id;
    if (st.kind === "guide") return ROOT + "guide-web/index.html#" + st.id;
    if (st.kind === "flow") return ROOT + "flowchart-web/index.html#lab/" + st.lab;
    return ROOT + "lab-web/index.html#" + st.lab;
  }
  const labNo = (lab) => "Lab " + String(lab).replace(/\D/g, "");
  function label(st) {
    if (st.kind === "lesson") return (window.SITE_LESSON_TITLES && window.SITE_LESSON_TITLES[st.id]) ? `Lesson ${lessonNum(st.id)} — ${window.SITE_LESSON_TITLES[st.id]}` : `Lesson ${lessonNum(st.id)}`;
    if (st.kind === "guide") return `Python ${guideNum(st.id)} — ${guideTitle(st.id)}`;
    return labNo(st.lab) + (st.kind === "flow" ? " · Flowchart" : " · Python");
  }
  function flowProblems(st) { return st.problems || [1, 2]; }
  function inClass(lab) { return (LABS[lab] ? LABS[lab].problems : []).filter((p) => /class/i.test(p.when)).map((p) => p.num); }

  // ---------- progress ----------
  function lessonDone(id) { const p = get("lesson", id); return !!p && p.seen && p.done >= p.total; }
  function guideDone(id) { const p = get("guide", id); return !!p && p.seen && p.done >= p.total; }
  function flowDone(st) { const f = get("flow", st.lab) || {}; return flowProblems(st).every((n) => f[n] && f[n].pass && f[n].png); }
  function flowCount(st) { const f = get("flow", st.lab) || {}; return flowProblems(st).filter((n) => f[n] && f[n].pass && f[n].png).length; }
  function pyResults(lab) { return (get("py", lab) || {}).results || {}; }
  function pyPassed(lab, nums) { const r = pyResults(lab); return nums.filter((n) => r[n] && r[n].status === "pass").length; }
  function stepDone(st) {
    if (!exists(st)) return false;
    if (st.kind === "lesson") return lessonDone(st.id);
    if (st.kind === "guide") return guideDone(st.id);
    if (st.kind === "flow") return flowDone(st);
    const ic = inClass(st.lab); return ic.length > 0 && pyPassed(st.lab, ic) === ic.length;
  }
  // The step the green Continue button should open.
  function current() {
    for (const st of STEPS) if (isOpen(st.module) && exists(st) && !stepDone(st)) return st;
    return null;
  }

  // ---------- deadlines and Python status (for Results) ----------
  function dueDate(p) { const m = /^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)$/.exec(p.due || ""); return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null; }
  // status: pass | late | fail | error | none
  function pyStatus(lab, p, now = Date.now()) {
    const data = get("py", lab) || {};
    const r = (data.results || {})[p.num];
    const due = dueDate(p);
    const over = !!due && now > due.getTime();
    if (!r) return { status: "none", over };
    if (r.status === "pass") {
      const first = (data.firstPass || {})[p.num] || r.time;
      return { status: due && first > due.getTime() ? "late" : "pass", over, r, first };
    }
    return { status: r.status === "error" ? "error" : "fail", over, r };
  }

  // ---------- shared look: green Next bar ----------
  const CSS = `
.site-next{display:grid;grid-template-columns:minmax(0,max-content) minmax(0,max-content);justify-content:space-between;align-items:stretch;gap:10px 16px;margin:40px auto 0;padding-top:18px;border-top:1px solid var(--line)}
.site-next .why{font-size:14px;color:var(--muted);grid-column:1/-1;grid-row:1}
.site-next .why:empty{display:none}
.site-back{display:flex;align-items:center;padding:11px 18px;border-radius:10px;background:var(--soft);border:1px solid var(--line);color:var(--ink)!important;font:600 15px/1.3 var(--sans);text-decoration:none;white-space:nowrap}
.site-back:hover{border-color:var(--muted)}
.site-back:focus-visible{outline:3px solid var(--muted);outline-offset:3px}
.site-next .site-back{grid-row:2;grid-column:1;justify-self:start;white-space:normal}.site-next .site-go{grid-row:2;grid-column:2;justify-self:end;margin-left:0;white-space:normal;text-align:center}
.site-go{display:inline-flex;align-items:center;gap:8px;margin-left:auto;padding:11px 22px;border-radius:10px;background:#1f8a4c;color:#fff!important;font:700 15px/1.3 var(--sans);text-decoration:none;border:0;cursor:pointer;white-space:nowrap}
.site-go:hover{filter:brightness(1.08)}
.site-go:focus-visible{outline:3px solid #1f8a4c;outline-offset:3px}
.site-go.off{background:var(--soft);color:var(--muted)!important;cursor:default;filter:none}
@media (prefers-color-scheme: dark){.site-go{background:#2fa564;color:#0b1a11!important}.site-go.off{background:var(--soft);color:var(--muted)!important}}
.site-who{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--muted);white-space:nowrap}
.site-who b{font-family:var(--mono);color:var(--ink)}
.site-who button{border:0;background:none;color:var(--accent);font:inherit;cursor:pointer;padding:0;text-decoration:underline}
.site-lock{max-width:640px;margin:60px auto;text-align:center}
.site-lock h1{font-size:26px}
.plist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.plist a{display:flex;align-items:center;gap:14px;padding:14px 16px;background:var(--panel);border:1px solid var(--line);border-radius:12px;color:var(--ink);text-decoration:none}
.plist a:hover{border-color:var(--accent)}
.plist .pn{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--soft);font-weight:700;font-variant-numeric:tabular-nums}
.plist .pt{flex:1;min-width:0}
.plist .pt b{display:block;font-size:16px;line-height:1.35}
.plist .pt small{display:block;font-size:13px;color:var(--muted);line-height:1.45}
.plist .pstars{flex:none;white-space:nowrap;font-size:16px;letter-spacing:1px;line-height:1}
.stars .f{color:var(--star,#c48a00)} .stars .e{color:var(--star-off,#d5d8de)}
.stars .h{position:relative;display:inline-block;color:var(--star-off,#d5d8de)}
.stars .h::before{content:"★";position:absolute;left:0;top:0;width:50%;overflow:hidden;color:var(--star,#c48a00)}
.plist .ps{flex:none;font-size:13px;font-weight:600;padding:4px 12px;border-radius:99px;border:1px solid var(--line);color:var(--muted);white-space:nowrap}
.plist .ps.ok{border-color:var(--ok);color:var(--ok);background:var(--ok-soft,transparent)}
.plist .ps.part{border-color:#b7791f;color:#8a5a00}
.plist .ps.bad{border-color:var(--bad);color:var(--bad)}
.plist .ps.req{background:#c2410c;border-color:#c2410c;color:#fff;font-weight:700}
.plist .ps.err{border-color:var(--bad);border-style:dashed;color:var(--bad)}
@media (prefers-color-scheme: dark){.plist .ps.part{border-color:#f0c454;color:#f0c454}.stars .f{color:var(--star,#f0c454)}.stars .e{color:var(--star-off,#3a404b)}.stars .h{color:var(--star-off,#3a404b)}.stars .h::before{color:var(--star,#f0c454)}.plist .ps.req{background:#ea580c;border-color:#ea580c;color:#fff}}
.backlink{display:inline-block;margin:0 0 12px;font-size:14px;font-weight:600;text-decoration:none}
.backlink:hover{text-decoration:underline}
/* ---------- reading aids (every page) ----------
   Four colours, one meaning each (no other colours for boxes):
     indigo = your turn (something to do)   teal  = example / explore / how-to
     amber  = watch out                     green = done
   Grey (no colour) = read more, goals. Red stays only for a wrong answer or an error. */
:root{--t-bg:#eef0ff;--t-line:#c3c8f4;--t-ink:#3730a3;--e-bg:#e9f7f4;--e-line:#a6dad2;--e-ink:#0f6e66;--w-bg:#fff4d6;--w-line:#ebc874;--w-ink:#7a5200;--d-bg:#e8f6ee;--d-line:#a6d9b8;--d-ink:#1a7a43}
@media (prefers-color-scheme: dark){:root{--t-bg:#1d2040;--t-line:#3b4183;--t-ink:#a5b4fc;--e-bg:#102c29;--e-line:#235f58;--e-ink:#6fd3c6;--w-bg:#352d14;--w-line:#6d5a1e;--w-ink:#f0c454;--d-bg:#16301f;--d-line:#2c6b46;--d-ink:#5ccb8b}}
/* Code in a sentence: a white chip with a thin border, so it stands out on grey, indigo and teal boxes alike. */
:not(pre) > code{background:var(--panel);border:1px solid var(--chip-line,#cfd4dc);color:var(--ink);padding:.04em .35em;border-radius:5px}
@media (prefers-color-scheme: dark){:not(pre) > code{--chip-line:#3a404b;background:#0f1115}}
/* Grey must never melt into the page: hover = indigo tint, tables get a header row, code blocks get a frame. */
.nav a:hover,.nav a.on{background:var(--t-bg);color:var(--t-ink)}
.nav a.on{box-shadow:inset 0 0 0 1px var(--t-line)}
.btn:hover:not(:disabled){background:var(--t-bg);border-color:var(--t-line)}
.btn.primary:hover:not(:disabled){background:var(--accent);border-color:var(--accent)}
table.t th,table.t td{padding:7px 12px;border-bottom:1px solid var(--line)}
table.t th{background:var(--soft);color:var(--ink)}
pre:not(.out):not(.output){border:1px solid var(--line)}
.wb pre,.codeview pre{border:0}
.site-prog .bar{background:var(--line)}
.card.turn{background:var(--t-bg);border-color:var(--t-line)}
.card.turn > .tag{background:var(--accent);color:var(--accent-ink);font-size:12.5px;padding:3px 11px}
.card.turn.solved{background:var(--d-bg);border-color:var(--d-line)}
.card.turn.solved > .tag{background:var(--d-ink);color:var(--panel)}
.card.plain{background:var(--e-bg);border-color:var(--e-line)}
.card.plain > .tag{background:var(--e-ink);color:var(--panel)}
.card .wb,.card .code,.card .xp,.card .ob-wrap{background:var(--panel)}
.card .do{margin:4px 0 14px;padding-left:1.4em;max-width:640px}
.card .do li{margin:2px 0;padding-left:2px}
.card .do li::marker{color:var(--accent);font-weight:700}
.watch{border:1px solid var(--w-line);background:var(--w-bg);padding:8px 14px;border-radius:10px;margin:14px 0;font-size:15px;max-width:var(--page-w)}
.watch::before{content:"⚠ Watch out";display:block;font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--w-ink)}
details.more{border:1px solid var(--line);border-radius:10px;padding:4px 14px;margin:14px 0;background:var(--panel)}
details.more > summary{cursor:pointer;color:var(--accent);font-weight:600;font-size:15px;padding:6px 0}
details.more[open] > summary{border-bottom:1px solid var(--line);margin-bottom:6px}
.site-goals{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 18px;list-style:none;padding:10px 14px;margin:0 0 12px;background:var(--t-bg);border:1px solid var(--t-line);border-radius:10px;font-size:15px;counter-reset:g}
.site-goals li{counter-increment:g}
.site-goals li.h{counter-increment:none;font-weight:700}
.site-goals li:not(.h)::before{content:counter(g);display:inline-grid;place-items:center;width:20px;height:20px;margin-right:6px;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-size:12px;font-weight:700;vertical-align:1px}
.lede + .site-goals{margin-top:-12px}
.site-prog{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--muted);margin:0 0 22px}
.site-prog .bar{flex:0 1 180px;height:6px;background:var(--soft);border-radius:99px;overflow:hidden}
.site-prog .bar i{display:block;height:100%;background:var(--ok);border-radius:99px;transition:width .2s}
.site-prog.done{color:var(--ok);font-weight:600}
/* side menu: one block per module, big rows that are easy to press */
.nav{gap:3px}
.nav a{min-height:40px;align-items:center;padding:8px 12px;border-radius:10px}
.nav .nav-wk.fold{padding:0;margin:10px 0 2px;text-transform:none;letter-spacing:0;font-size:14px}
.nav .nav-wk.fold:first-child{margin-top:0}
.nav .nav-wk.fold button{display:flex;width:100%;align-items:center;gap:10px;border:1px solid var(--line);background:var(--panel);cursor:pointer;padding:9px 10px;border-radius:12px;font:inherit;color:var(--ink);text-align:left;font-weight:700;box-shadow:0 1px 2px rgba(15,23,42,.04)}
.nav .nav-wk.fold button:hover{background:var(--t-bg);border-color:var(--t-line)}
.nav .nav-wk.fold button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.nav .nav-wk .mb{flex:none;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:var(--t-bg);color:var(--t-ink);font-size:13px;font-weight:700}
.nav .nav-wk.here .mb{background:var(--accent);color:#fff}
.nav .nav-wk.alldone .mb{background:var(--d-bg);color:var(--d-ink)}
.nav .nav-wk .mt{flex:1;min-width:0;line-height:1.25}
.nav .nav-wk .mt small{display:block;font-size:11px;font-weight:600;color:var(--muted);letter-spacing:.05em;text-transform:uppercase}
.nav .nav-wk .fd{font-size:12px;font-weight:600;color:var(--muted)}
.nav .nav-wk .fd.done{color:var(--ok)}
.nav .nav-wk .car{color:var(--muted);transition:transform .15s}
.nav .nav-wk[aria-expanded="true"] .car{transform:rotate(90deg)}
.nav .nav-wk.here button{border-color:var(--t-line);background:var(--t-bg)}
.nav .nav-sub{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);padding:8px 12px 2px}
.nav li.nk-lab a{border:1px dashed var(--t-line);background:var(--panel);margin:3px 0}
.nav li.nk-lab a:hover{border-style:solid}
.nav li.nk-lab a.on{border-style:solid}
.nav .nav-sep{margin:14px 4px}
@media (max-width:900px){.nav .nav-wk.fold{display:block!important;flex:none;margin:0}.nav .nav-wk.fold button{white-space:nowrap;padding:5px 8px}.nav .nav-wk .mt small,.nav .nav-wk .fd,.nav .nav-sub{display:none}.nav .nav-wk .mb{width:22px;height:22px}.nav li.nk-lab a{margin:0}}
details.site-how{border:1px solid var(--e-line);border-radius:10px;background:var(--e-bg);padding:2px 14px;margin:0 0 14px;font-size:14.5px}
details.site-how > summary{cursor:pointer;color:var(--e-ink);font-weight:700;padding:8px 0}
@media (max-width:600px){.site-goals{font-size:14px;padding:8px 12px;gap:2px 14px;margin-bottom:8px}.site-goals li.h{flex-basis:100%}.site-prog{margin-bottom:14px}}

/* ===================== Theme (same tone as the "C to Python" guide) =====================
   Very light slate page, white cards with a soft shadow. Fonts stay as each page sets them (IBM Plex Sans Thai Looped + IBM Plex Mono).
   Four colours, one meaning each:  blue = your turn · purple = example / explore / how-to
                                    amber = watch out · green = done.  Red only for a wrong answer / error. */
:root{
  --head:var(--sans);
  --bg:#f8fafc; --panel:#ffffff; --ink:#0f172a; --muted:#475569; --line:#e2e8f0; --soft:#f8fafc; --code:#ffffff;
  --accent:#1d4ed8; --accent-ink:#ffffff; --ok:#047857; --ok-soft:#ecfdf5; --bad:#be123c; --bad-soft:#fff1f2; --warn-soft:#fffbeb;
  --t-bg:#eff6ff; --t-line:#bfdbfe; --t-ink:#1d4ed8;
  --e-bg:#f5f3ff; --e-line:#ddd6fe; --e-ink:#6d28d9;
  --w-bg:#fffbeb; --w-line:#fcd34d; --w-ink:#b45309;
  --d-bg:#ecfdf5; --d-line:#a7f3d0; --d-ink:#047857;
  --shadow:0 1px 2px rgba(15,23,42,.04),0 6px 20px -8px rgba(15,23,42,.10);
  --dark-code:#0f172a; --dark-code-ink:#e2e8f0;
}
@media (prefers-color-scheme: dark){:root{
  --bg:#02040a; --panel:#0f1626; --ink:#f8fafc; --muted:#cbd5e1; --line:#1e293b; --soft:#131c2f; --code:#0b1220;
  --accent:#3b82f6; --accent-ink:#ffffff; --ok:#10b981; --ok-soft:rgba(16,185,129,.12); --bad:#f43f5e; --bad-soft:rgba(244,63,94,.12); --warn-soft:rgba(249,115,22,.10);
  --t-bg:rgba(59,130,246,.10); --t-line:rgba(59,130,246,.35); --t-ink:#93c5fd;
  --e-bg:rgba(168,85,247,.10); --e-line:rgba(168,85,247,.35); --e-ink:#d8b4fe;
  --w-bg:rgba(249,115,22,.10); --w-line:rgba(249,115,22,.40); --w-ink:#fdba74;
  --d-bg:rgba(16,185,129,.10); --d-line:rgba(16,185,129,.40); --d-ink:#6ee7b7;
  --shadow:0 8px 32px rgba(0,0,0,.35); --dark-code:#020617;
}}
h1,h2,h3,.brand,.site-lock h1{font-family:var(--head);letter-spacing:-.01em}
h1{font-weight:700}
.kicker{color:var(--accent);font-weight:600;font-size:12.5px;letter-spacing:.08em}
/* side menu */
.side{background:var(--panel)}
.nav a{border:1px solid transparent}
.nav a:hover{background:var(--t-bg);color:var(--t-ink)}
.nav a.on{background:var(--t-bg);color:var(--t-ink);border-color:var(--t-line);font-weight:600;box-shadow:none}
.nav a.on .num{color:var(--t-ink)}
.nav-wk{color:var(--muted)}
/* page header: a hero card */
main > header,.pg > header,.sb-page > header{background:linear-gradient(135deg,var(--panel) 30%,var(--t-bg));border:1px solid var(--line);border-radius:16px;padding:22px 26px 18px;box-shadow:var(--shadow);margin-bottom:24px}
main > header h1,.pg > header h1{font-size:30px;margin:6px 0 6px}
.lede{color:var(--muted);font-size:17px;margin-bottom:16px}
/* "You will" = numbered tiles, like the 01 / 02 / 03 tabs */
.site-goals{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;padding:0;margin:4px 0 14px;background:none;border:0;counter-reset:g}
.site-goals li.h{display:none}
.site-goals li{display:flex;align-items:center;gap:10px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px 14px;font-weight:600;font-size:14.5px;line-height:1.3}
.site-goals li:not(.h)::before{content:"0" counter(g);width:auto;height:auto;margin:0;background:none;color:var(--accent);font:600 16px var(--mono);opacity:.8}
.site-prog{margin:0}
.site-prog .bar{height:8px;background:var(--line)}
.site-prog .bar i{background:linear-gradient(90deg,#10b981,#059669)}
/* cards */
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow)}
.card .tag{font-size:11.5px;font-weight:700;letter-spacing:.07em;padding:3px 10px;border-radius:99px}
.card.turn{background:var(--t-bg);border-color:var(--t-line)}
.card.turn > .tag{background:var(--accent);color:#fff}
.card.turn.solved{background:var(--d-bg);border-color:var(--d-line)}
.card.turn.solved > .tag{background:var(--d-ink);color:var(--panel)}
.card.plain{background:var(--e-bg);border-color:var(--e-line)}
.card.plain > .tag{background:var(--e-ink);color:var(--panel)}
.card .do li::marker{color:var(--e-ink)}
.card.turn .do li::marker{color:var(--accent)}
.watch{background:var(--w-bg);border:1px solid var(--w-line);border-radius:12px}
.watch::before{color:var(--w-ink)}
details.more{background:var(--panel);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow)}
details.more > summary{color:var(--accent)}
/* code: same light tone as the flowchart's Python tab (.pycode, var(--code)) (Care 2026-12-04); chips in sentences stay white */
:not(pre) > code{background:var(--panel);border:1px solid var(--t-line);color:var(--t-ink);font-size:.88em;padding:.05em .38em;border-radius:6px}
.prose pre,.lab-problem pre,.sheet pre,.qcode,.card > pre{background:var(--code);color:var(--ink);border:1px solid var(--line);border-radius:12px}
.prose pre .muted{color:var(--muted)}
/* syntax colours for every Python box (Site.hlPy): same colours as the flowchart's Python tab */
:root{--hl-k:#8a3fb8;--hl-s:#1f7a43;--hl-n:#b3541e;--hl-c:#6b7280;--hl-b:#0891b2;--hl-d:#1d4ed8}
@media (prefers-color-scheme: dark){:root{--hl-k:#d39bff;--hl-s:#7fd6a0;--hl-n:#ffb07a;--hl-c:#8b93a1;--hl-b:#6fd3e6;--hl-d:#93c5fd}}
.hl-k{color:var(--hl-k);font-weight:600}.hl-s{color:var(--hl-s)}.hl-n{color:var(--hl-n)}.hl-c{color:var(--hl-c);font-style:italic}.hl-b{color:var(--hl-b)}.hl-d{color:var(--hl-d);font-weight:600}
.hlwrap{position:relative}
.hlwrap > pre.hl{position:absolute;inset:0;margin:0;border:0;border-radius:0;background:transparent;pointer-events:none;overflow:hidden;white-space:pre;color:var(--ink);box-shadow:none}
.hlwrap > textarea{position:relative;z-index:1;background:transparent !important;color:transparent !important;-webkit-text-fill-color:transparent;caret-color:var(--ink) !important}
.hlwrap > textarea::selection{background:rgba(59,130,246,.25)}
.code,.card .code{background:var(--code);border:1px solid var(--line);border-radius:12px}
.code textarea{color:var(--ink);caret-color:var(--accent)}
.code .bar{background:var(--panel);border-top:1px solid var(--line)}
.code .bar .st{color:var(--muted)}
.code .bar .btn:not(.primary){background:var(--panel);color:var(--ink);border-color:var(--line)}
.out{background:var(--panel);color:var(--ink);border-top:1px solid var(--line)}
.out .muted{color:var(--muted)}
/* tables */
table.t{border:1px solid var(--line);border-radius:12px;border-collapse:separate;border-spacing:0;overflow:hidden;background:var(--panel)}
table.t th,table.t td{padding:8px 14px;border-bottom:1px solid var(--line)}
table.t tr:last-child td{border-bottom:0}
table.t th{background:var(--t-bg);color:var(--t-ink);font-size:12px;text-transform:uppercase;letter-spacing:.06em}
/* buttons */
.btn{border-radius:9px;border-color:var(--line);font-weight:500;transition:background .15s,box-shadow .15s}
.btn:hover:not(:disabled){background:var(--t-bg);border-color:var(--t-line);color:var(--t-ink)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 4px 12px rgba(29,78,216,.18)}
.btn.primary:hover:not(:disabled){background:#2563eb;border-color:#2563eb;color:#fff;box-shadow:0 4px 16px rgba(37,99,235,.35)}
/* bottom bar: big green "next" card */
.site-go{background:linear-gradient(135deg,#10b981,#059669);border-radius:12px;padding:14px 22px;box-shadow:0 6px 18px -6px rgba(5,150,105,.55);font-family:var(--head);font-size:16px}
.site-go:hover{filter:none;box-shadow:0 8px 22px -6px rgba(5,150,105,.7)}
.site-back{background:var(--panel);border-radius:12px;box-shadow:var(--shadow);font-family:var(--head)}
/* quiz numbers instead of dots */
.qdots{gap:6px}
.qd{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;font:600 13px var(--mono);background:var(--panel);border:1px solid var(--line);color:var(--muted);cursor:pointer;outline:0}
.qd.ok{background:var(--d-bg);border-color:var(--d-line);color:var(--d-ink)}
.qd.on{background:var(--accent);border-color:var(--accent);color:#fff;outline:0;box-shadow:0 4px 12px rgba(29,78,216,.25)}
/* Python Lab, Roadmap */
.lstep,.box{border-radius:14px;box-shadow:var(--shadow)}
.lstep .sn{font-family:var(--mono)}
.step{border-radius:14px;box-shadow:var(--shadow)}
.module.here{background:var(--t-bg);border-color:var(--t-line)}
details.site-how{background:var(--e-bg);border-color:var(--e-line)}
details.site-how > summary{color:var(--e-ink)}
.khead .pystat{color:var(--muted)}
.rm-head .prog{background:var(--line)}
.rm-head .prog i{background:linear-gradient(90deg,#10b981,#059669)}
@media (max-width:600px){.site-goals{grid-template-columns:1fr}}
@media (max-width:600px){.qnav{flex-wrap:wrap;justify-content:space-between}.qdots{order:-1;flex-basis:100%;justify-content:center;margin-bottom:6px}}
@media (max-width:600px){main > header,.pg > header,.sb-page > header{padding:16px 16px 14px;border-radius:14px}table.t th,table.t td{padding:7px 9px}}

/* Frames, not fills: blue / purple boxes are white with a coloured frame (Care 2026-12-04) */
:root{--t-frame:#93c5fd;--e-frame:#c4b5fd}
@media (prefers-color-scheme: dark){:root{--t-frame:rgba(96,165,250,.6);--e-frame:rgba(192,132,252,.6)}}
.card.turn{background:var(--panel);border:2px solid var(--t-frame)}
.card.plain{background:var(--panel);border:2px solid var(--e-frame)}
.card.turn.solved{background:var(--panel);border:2px solid var(--d-line)}
.module.here,.nav .nav-wk.here button{background:var(--panel);border:2px solid var(--t-frame)}
.nav a.on{background:var(--panel);border-color:var(--t-frame)}
details.site-how,.howto,.drawfirst,.xp-msg{background:var(--panel);border:1.5px solid var(--e-frame)}
.checklist{background:var(--panel);border:1.5px solid var(--t-frame)}
.lstep.now > .bar:first-child{background:var(--panel)}
/* steps: every card on a page is numbered, so the page reads as Step 1, 2, 3 ... */
/* sidebar keeps one width: room for its scrollbar is always kept, so opening a module or changing page does not make it jump */
html{scrollbar-gutter:stable}
.side{scrollbar-gutter:stable;scrollbar-width:thin;box-sizing:border-box}
@media (min-width:901px){.app:not(.side-off){grid-template-columns:260px minmax(0,1fr)}.side{width:260px}}
main{counter-reset:card}
.card:has(> .tag){counter-increment:card;margin-bottom:28px}
.card > .tag::before{content:"Step " counter(card) " · "}
/* tables fill the column; a calm header row */
table.t{width:100%;font-size:15.5px;line-height:1.5}
table.t th{background:var(--panel);color:var(--ink);font-size:13px;font-weight:700;text-transform:none;letter-spacing:0;border-bottom:2px solid var(--t-frame);text-align:left}
table.t td{vertical-align:top}
table.t tbody tr:nth-child(even) td{background:var(--bg)}
table.t td:first-child{font-weight:600}
table.t code{white-space:nowrap}
/* clearer text */
.lede{color:var(--ink);opacity:.82;line-height:1.6}
.card > p,.card .do li,.prose p,.prose li{line-height:1.7}
@media (max-width:600px){table.t{font-size:14.5px}table.t th,table.t td{padding:7px 8px}table.t code{white-space:normal}main table.t{display:block;overflow-x:auto}}
@media (max-width:600px){.site-next{grid-template-columns:1fr 1.4fr}.site-next .site-back,.site-next .site-go{justify-self:stretch;width:auto;white-space:normal;text-align:center;justify-content:center;padding:11px 12px}.site-go{width:100%;justify-content:center;margin-left:0}.plist a{flex-wrap:wrap;gap:8px 12px;padding:12px 14px}.plist .pstars{margin-left:48px}.plist .ps{margin-left:auto}.plist .pt + .ps{margin-left:48px}}
/* "You will" row, style set by goalsStyle in site-config.js (html[data-goals]):
   boxes = three white cards (looks like buttons) · text = one quiet line, no boxes (default) · off = hidden */
html[data-goals="off"] .site-goals{display:none}
html[data-goals="text"] .site-goals{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 18px;margin:2px 0 12px;padding:0;background:none;border:0}
html[data-goals="text"] .site-goals li{display:inline;padding:0;background:none;border:0;border-radius:0;font-weight:400;font-size:14.5px;color:var(--muted);line-height:1.5}
html[data-goals="text"] .site-goals li.h{display:inline;font-weight:700;color:var(--muted)}
html[data-goals="text"] .site-goals li:not(.h)::before{content:counter(g) ".";display:inline;width:auto;height:auto;margin:0 4px 0 0;background:none;color:var(--muted);font:inherit;font-weight:700;opacity:1}
@media (max-width:600px){html[data-goals="text"] .site-goals{grid-template-columns:none}}`;
  function injectCss() {
    // Which style the "You will" row uses (see the CSS above). Set before the style tag exists.
    document.documentElement.setAttribute("data-goals", CFG.goalsStyle || "text");
    if (document.getElementById("site-css")) return;
    const s = document.createElement("style"); s.id = "site-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  // HTML for the bar at the bottom of a page. `here` is the step this page shows.
  // opts.why: a short note next to the button (what is left on this page).
  function nextBar(here, opts = {}) {
    injectCss();
    const i = find(here);
    const nxt = STEPS[i + 1];
    const why = opts.why ? `<span class="why">${opts.why}</span>` : '<span class="why"></span>';
    // Grey Back button: opts.back = {href, title}, or else the step before this one (or the roadmap).
    const back = opts.back || prevStep(here);
    const prev = backBtn(back);
    if (!nxt) return `<nav class="site-next">${prev}${why}<a class="site-go" href="${ROOT}index.html#results">See all results →</a></nav>`;
    if (!isOpen(nxt.module)) {
      return `<nav class="site-next">${prev}<span class="why">🔒 Module ${nxt.module} opens before its class. ${opts.why || ""}</span><a class="site-go" href="${ROOT}index.html">Back to the roadmap →</a></nav>`;
    }
    if (!exists(nxt)) {
      return `<nav class="site-next">${prev}<span class="why">${label(nxt)} is not ready yet. ${opts.why || ""}</span><a class="site-go" href="${ROOT}index.html">Back to the roadmap →</a></nav>`;
    }
    const title = nxt.module !== here.module ? `Next: Module ${nxt.module} →` : `Next: ${label(nxt)} →`;
    return `<nav class="site-next">${prev}${why}<a class="site-go" href="${url(nxt)}">${title}</a></nav>`;
  }

  // The left menu (same as the Flowchart Lab) for pages that do not build it themselves.
  // here = the step this page shows, e.g. {kind: "python", lab: "lab01"}.
  function sideNav(here) {
    const e = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    let html = "";
    for (const w of CFG.modules) {
      if (!isOpen(w.n)) continue;
      html += `<li class="nav-wk">Module ${w.n} · ${e(w.title)}</li>`;
      for (const st of w.steps) {
        if (st.kind === "lessons") {
          st.lessons.forEach((id) => {
            const p = get("lesson", id), titles = window.SITE_LESSON_TITLES || {};
            const prog = p ? (p.seen && p.done >= p.total ? '<span class="prog done">✓</span>' : `<span class="prog">${p.done}/${p.total}</span>`) : "";
            html += `<li><a href="${ROOT}flowchart-web/index.html#${id}"><span class="num">${lessonNum(id)}</span><span>${e(titles[id] || "Lesson " + lessonNum(id))}</span>${prog}</a></li>`;
          });
        } else if (st.kind === "guides") {
          st.pages.forEach((id) => {
            const p = get("guide", id), g = { kind: "guide", id };
            const prog = p ? (p.seen && p.done >= p.total ? '<span class="prog done">✓</span>' : `<span class="prog">${p.done}/${p.total}</span>`) : "";
            html += `<li><a href="${url(g)}" class="${same(g, here) ? "on" : ""}"><span class="num">Py</span><span>${e(guideTitle(id))}</span>${prog}</a></li>`;
          });
        } else if (!exists(st)) {
          html += `<li><a aria-disabled="true" style="opacity:.55"><span class="num">${st.kind === "flow" ? "✎" : "&lt;/&gt;"}</span><span>${labNo(st.lab)} · ${st.kind === "flow" ? "Flowchart" : "Python"} (soon)</span></a></li>`;
        } else if (st.kind === "flow") {
          const n = flowCount(st), t = flowProblems(st).length;
          html += `<li><a href="${url(st)}" class="${same(st, here) ? "on" : ""}"><span class="num">✎</span><span>${labNo(st.lab)} · Flowchart</span><span class="prog${n === t ? " done" : ""}">${n === t ? "✓" : n + "/" + t}</span></a></li>`;
        } else {
          html += `<li><a href="${url(st)}" class="${same(st, here) ? "on" : ""}"><span class="num">&lt;/&gt;</span><span>${labNo(st.lab)} · Python</span></a></li>`;
        }
      }
    }
    return html + `<li class="nav-sep" aria-hidden="true"></li><li><a href="${ROOT}flowchart-web/index.html#sandbox"><span class="num">✎</span><span>Free Sandbox</span></a></li>`;
  }

  // « hides the left menu, ☰ Menu brings it back. The choice is kept for the student ID, on every page.
  function initSide(app, hideBtn, showBtn) {
    const apply = (off) => { app.classList.toggle("side-off", off); set("ui", "sideOff", off); };
    apply(!!get("ui", "sideOff"));
    hideBtn.addEventListener("click", () => { apply(true); showBtn.focus(); });
    showBtn.addEventListener("click", () => { apply(false); hideBtn.focus(); });
  }

  // Where the grey Back button goes by default: the step before this one, or the roadmap.
  function prevStep(here) {
    const before = STEPS[find(here) - 1];
    return before && exists(before) ? { href: url(before), title: label(before) } : { href: ROOT + "index.html", title: "Roadmap" };
  }

  // The grey "← Back" button of the Next bar. title says where it goes.
  function backBtn(b) {
    const e = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    return `<a class="site-back" href="${e(b.href)}" title="Back to ${e(b.title)}">← ${e(b.title)}</a>`;
  }

  // HTML shown instead of a page whose module is not open yet.
  function lockedPage(st) {
    injectCss();
    const w = moduleOf(st.module);
    return `<div class="site-lock"><p class="kicker">Module ${st.module}${w ? " · " + w.title : ""}</p><h1>🔒 Not open yet</h1>
      <p>Module ${st.module} opens before its class. Finish the open modules first.</p>
      <p><a class="site-go" style="margin:0 auto" href="${ROOT}index.html">Back to the roadmap →</a></p></div>`;
  }

  // A list of problems that link to their own page.
  // rows: [{href, num, title, sub, stars (optional, 0-5), status: {cls: "ok"|"part"|"bad"|"err"|"req"|"", text} or null for no pill}]
  function problemList(rows) {
    injectCss();
    const e = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    return `<ul class="plist">${rows.map((r) => `<li><a href="${r.href}"><span class="pn">${r.num}</span><span class="pt"><b>${e(r.title)}</b>${r.sub ? `<small>${r.sub}</small>` : ""}</span>${r.stars != null ? starsHtml(r.stars) : ""}${r.status && r.status.text ? `<span class="ps ${r.status.cls || ""}">${e(r.status.text)}</span>` : ""}</a></li>`).join("")}</ul>`;
  }
  // Difficulty stars: 2.5 -> two full stars, one half, two empty.
  function starsHtml(n) {
    const full = Math.floor(n), half = n - full >= 0.5 ? 1 : 0, empty = 5 - full - half;
    return `<span class="pstars stars" title="Difficulty ${n} of 5" aria-label="Difficulty ${n} of 5"><span class="f">${"★".repeat(full)}</span>${half ? '<span class="h">★</span>' : ""}<span class="e">${"★".repeat(empty)}</span></span>`;
  }
  // 2.5 -> "★★½"
  function starsText(n) { return "★".repeat(Math.floor(n || 0)) + ((n || 0) % 1 ? "½" : ""); }

  // ---------- plain-English tips for Python errors ----------
  // errorTip("TypeError", "unsupported operand type(s) for +: 'int' and 'str'") -> one short sentence, or "".
  // Shown under the first error line of each kind (Python Lab output, Python guide output).
  function errorTip(kind, msg) {
    msg = String(msg || "");
    const name = (/name '(\w+)'/.exec(msg) || [])[1];
    switch (kind) {
      case "SyntaxError":
        if (/expected ':'/.test(msg)) return "Add : at the end of the if / elif / else / def / for / while line.";
        if (/unterminated string|EOL while scanning/.test(msg)) return "A string has no closing quote. Check \" and ' on that line.";
        if (/was never closed|unexpected EOF/.test(msg)) return "A ( or [ is never closed. Count the brackets on that line.";
        if (/Maybe you meant '=='/.test(msg)) return "In a condition, use == to compare. One = gives a value to a variable.";
        if (/'return' outside function/.test(msg)) return "return must be inside the function: indent it under def.";
        return "Python cannot read this line. Look for a missing :, a missing bracket or quote, or = where you need ==. The error is often on the line above.";
      case "IndentationError":
      case "TabError":
        return "The spaces at the start of a line are wrong. Every line inside def / if / for / while needs 4 more spaces than the line above it. Do not mix Tab and spaces.";
      case "UnboundLocalError":
        return `You use ${name ? "'" + name + "'" : "a variable"} before you give it a value in this function. Give it a start value first (for example 0).`;
      case "NameError":
        return `Python does not know ${name ? "'" + name + "'" : "this name"}. Check the spelling (big and small letters are different), and give the variable a value before you use it. Text needs quotes: "A".`;
      case "TypeError":
        if (/NoneType/.test(msg)) return "A value is None. Did a function forget return?";
        if (/can only concatenate str|'int' and 'str'|'str' and 'int'|'float' and 'str'|'str' and 'float'/.test(msg)) return "You mix text and numbers. Use str(x) to make text, or int(x) / float(x) to make a number.";
        if (/positional argument/.test(msg)) return "The number of values in the call does not match the parameters in your def line. Check the def line against the problem.";
        if (/not subscriptable|not iterable/.test(msg)) return "You use [ ] or a for loop on a value that is not a list, string, tuple or dict. Print the value to see what it is.";
        return "A value has the wrong type for this operation. Print the values on that line to see their types.";
      case "ZeroDivisionError": return "You divide by 0 (or use % 0). Check the value before you divide.";
      case "IndexError": return "The index is outside the list or string. The last index is len(x) - 1. Check the loop range.";
      case "KeyError": return "This key is not in the dictionary. Check with if key in d: first, or use d.get(key, 0).";
      case "AttributeError": return "This value has no such method or attribute. Check the spelling. Inside a class, use self.name.";
      case "ValueError": return "A function got a value it cannot use, for example int(\"abc\"). Print the value to check it.";
      case "RecursionError": return "The function calls itself again and again and never stops.";
      case "ModuleNotFoundError": return "This module cannot be imported here. The problem does not need it.";
      default: return "";
    }
  }

  // ---------- reading aids ----------
  // "You will: (1) … (2) … (3) …" under a page title. items: short strings (HTML allowed).
  function goals(items) {
    injectCss();
    return items && items.length ? `<ul class="site-goals" aria-label="What you will do"><li class="h">You will:</li>${items.map((t) => `<li>${t}</li>`).join("")}</ul>` : "";
  }
  // A thin progress bar for the top of a page: "2 / 4 done". word: what is counted.
  function progress(done, total, word = "done") {
    injectCss();
    if (!total) return "";
    const all = done >= total;
    return `<div class="site-prog${all ? " done" : ""}" data-site-prog><span class="bar" aria-hidden="true"><i style="width:${Math.round(100 * done / total)}%"></i></span><span>${all ? "✓ All " + total + " " + word : done + " / " + total + " " + word}</span></div>`;
  }
  // Repaint a bar made by progress() after a question is solved.
  function setProgress(root, done, total, word) {
    const el = root.querySelector("[data-site-prog]");
    if (el) el.outerHTML = progress(done, total, word);
  }
  // Left menu: show the module of this page in full; fold the other modules to one row each.
  // Call after the menu HTML is in place. Rows the student opens stay open until the page is left.
  const navOpen = {};
  function foldNav(ul, module) {
    injectCss();
    let m = 0;
    const groups = {};
    [...ul.children].forEach((li) => {
      if (li.classList.contains("nav-wk")) {
        const mm = /Module (\d+)/.exec(li.textContent); m = mm ? +mm[1] : 0; groups[m] = { head: li, items: [] }; return;
      }
      if (li.classList.contains("nav-sep")) { m = 0; return; }
      if (m && groups[m]) groups[m].items.push(li);
    });
    // What kind of step a menu row opens (for the small labels and the lab buttons).
    const kindOf = (li) => {
      const a = li.querySelector("a"); const h = (a && a.getAttribute("href")) || "";
      if (/guide-web|^#?py-/.test(h)) return "guide";
      if (/#lab\//.test(h) || /lab-web/.test(h) || (a && a.hasAttribute("aria-disabled"))) return "lab";
      return "lesson";
    };
    const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    Object.entries(groups).forEach(([n, g]) => {
      n = +n;
      const mine = STEPS.filter((st) => st.module === n && exists(st));
      const total = mine.length, done = mine.filter(stepDone).length;
      const allDone = total > 0 && done === total;
      const title = g.head.textContent.replace(/^\s*Module \d+\s*·\s*/, "");
      const here = n === module;
      // Small labels inside the module: "Lessons" / "Python guide" above runs of 2+ rows; labs are buttons of their own.
      let last = "";
      g.items.forEach((li, i) => {
        const k = kindOf(li); li.classList.add("nk-" + k);
        if (k !== last && k !== "lab") {
          let run = 0; for (let x = i; x < g.items.length && kindOf(g.items[x]) === k; x++) run++;
          if (run >= 2) { const sub = document.createElement("li"); sub.className = "nav-sub"; sub.textContent = k === "guide" ? "Python guide" : "Flowchart lessons"; li.before(sub); g.items.splice(i, 0, sub); }
        }
        last = k;
      });
      g.items = [...new Set(g.items)];
      const subs = []; let el = g.head.nextElementSibling;
      while (el && !el.classList.contains("nav-wk") && !el.classList.contains("nav-sep")) { subs.push(el); el = el.nextElementSibling; }
      // sideCurrentModuleOnly (site-config.js): the menu shows only the module of this page. false = the old look (other modules folded).
      if (CFG.sideCurrentModuleOnly && !here) { g.head.style.display = "none"; subs.forEach((li) => { li.style.display = "none"; }); return; }
      g.head.className = "nav-wk fold" + (here ? " here" : "") + (allDone ? " alldone" : "");
      g.head.innerHTML = `<button type="button"><span class="mb" aria-hidden="true">${allDone ? "✓" : n}</span><span class="mt"><small>Module ${n}</small>${esc(title)}</span>${total ? `<span class="fd${allDone ? " done" : ""}">${done}/${total}</span>` : ""}<span class="car" aria-hidden="true">▸</span></button>`;
      const btn = g.head.querySelector("button");
      const apply = (open) => {
        navOpen[n] = open; g.head.setAttribute("aria-expanded", open ? "true" : "false"); btn.setAttribute("aria-expanded", open ? "true" : "false");
        subs.forEach((li) => { li.hidden = !open; });
      };
      apply(navOpen[n] == null ? here : !!navOpen[n]);
      btn.addEventListener("click", () => apply(!navOpen[n]));
    });
  }
  // The module the menu should open on pages that are not a step (Sandbox, About).
  function nowModule() { const c = current(); return c ? c.module : Math.max(1, Math.min(CFG.openModules, CFG.modules.length)); }
  // How-to box that is open on the first visit and folded after that (the student can open it again).
  function howTo(id, title, html) {
    injectCss();
    const seen = get("ui", "how:" + id);
    const open = seen == null ? true : !!seen;
    if (seen == null) set("ui", "how:" + id, false);
    return `<details class="site-how" data-how="${id}"${open ? " open" : ""}><summary>${title}</summary>${html}</details>`;
  }
  // Remember the student's own open / close (a click on the summary), not the first paint.
  document.addEventListener("click", (e) => {
    const sm = e.target.closest && e.target.closest("details.site-how > summary");
    if (sm) { const d = sm.parentElement; setTimeout(() => set("ui", "how:" + d.dataset.how, d.open), 0); }
  });

  // "ID 68010001 · Not you?" for a page header.
  function whoHtml() {
    injectCss();
    if (!NEED_ID) return "";
    return `<span class="site-who">ID <b>${sid()}</b><button type="button" data-site-signout>Not you?</button></span>`;
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest("[data-site-signout]")) signOut();
  });


  /* ---------- Python syntax colours for code boxes (Care 2026-12-04) ----------
     Site.hlPy(text) -> HTML. Every plain <pre> with Python and every .code textarea is coloured
     automatically (a MutationObserver watches the page). Output boxes are left alone. */
  const PY_KW = new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
  const PY_BI = new Set("print len range int float str list dict tuple set input sum min max abs round sorted reversed enumerate zip type isinstance super open map filter any all bool self".split(" "));
  const hesc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function hlPy(src) {
    const re = /(#[^\n]*)|("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|\b[rbfRBF]{1,2}"(?:\\.|[^"\\\n])*"?|\b[rbfRBF]{1,2}'(?:\\.|[^'\\\n])*'?|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|([A-Za-z_]\w*)/g;
    let out = "", last = 0, prev = "", m;
    while ((m = re.exec(src))) {
      out += hesc(src.slice(last, m.index)); last = re.lastIndex;
      const t = m[0];
      const c = m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : PY_KW.has(t) ? "k" : (prev === "def" || prev === "class") ? "d" : PY_BI.has(t) ? "b" : "";
      out += c ? `<span class="hl-${c}">${hesc(t)}</span>` : hesc(t);
      if (m[4]) prev = t; else if (!m[1]) prev = "";
    }
    return out + hesc(src.slice(last));
  }
  const HL_SKIP = ".out,.output,.outbox,.pycode,.hl,[data-nohl]";
  const hlSeen = new WeakMap();
  function hlPre(pre) {
    if (pre.matches(HL_SKIP)) return;
    const t = pre.textContent;
    if (hlSeen.get(pre) === t) return;                // coloured already, text unchanged
    let host = pre;
    if (pre.childNodes.length === 1 && pre.firstElementChild && pre.firstElementChild.tagName === "CODE") host = pre.firstElementChild;
    if (host.children.length) return;                 // hand-made colours: keep them
    host.innerHTML = hlPy(t); hlSeen.set(pre, t);
  }
  const TA_VALUE = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value");
  function hlEditor(ta) {
    if (ta.dataset.hl) return; ta.dataset.hl = "1";
    const wrap = document.createElement("div"); wrap.className = "hlwrap";
    ta.parentNode.insertBefore(wrap, ta);
    const pre = document.createElement("pre"); pre.className = "hl"; pre.setAttribute("aria-hidden", "true");
    wrap.appendChild(pre); wrap.appendChild(ta);
    const cs = getComputedStyle(ta);
    for (const k of ["fontFamily", "fontSize", "lineHeight", "letterSpacing", "tabSize", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft"]) pre.style[k] = cs[k];
    const sync = () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; };
    const paint = () => { pre.innerHTML = hlPy(TA_VALUE.get.call(ta)) + "\n"; sync(); };
    Object.defineProperty(ta, "value", { configurable: true, get() { return TA_VALUE.get.call(this); }, set(v) { TA_VALUE.set.call(this, v); paint(); } });
    ta.addEventListener("input", paint);
    ta.addEventListener("scroll", sync);
    paint();
  }
  let hlQueued = false;
  function hlScan() {
    hlQueued = false;
    document.querySelectorAll(".code textarea:not([data-hl])").forEach(hlEditor);
    document.querySelectorAll("main pre, .lab-problem pre, .codeview pre").forEach(hlPre);
  }
  function hlStart() {
    hlScan();
    new MutationObserver(() => { if (!hlQueued) { hlQueued = true; requestAnimationFrame(hlScan); } })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) hlStart(); else document.addEventListener("DOMContentLoaded", hlStart);

  window.Site = {
    ROOT, CFG, LABS, STEPS, sid, setSid, validSid, signOut, requireSid, get, set,
    moduleOf, isOpen, exists, same, find, url, label, labNo, lessonNum, guideNum, guideTitle, inClass, flowProblems,
    lessonDone, guideDone, flowDone, flowCount, pyResults, pyPassed, stepDone, current, dueDate, pyStatus,
    nextBar, backBtn, prevStep, sideNav, initSide, lockedPage, whoHtml, injectCss, problemList, starsText,
    goals, progress, setProgress, foldNav, nowModule, howTo, hlPy, errorTip,
  };
})();

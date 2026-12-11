// ===================================================================
// Shared code for every page of the site:
//   index.html (student ID, Roadmap, Results) · flowchart-web/ · lab-web/
// Needs site-config.js and lab-data.js loaded first.
// A page that lives in a sub-folder sets  window.SITE_ROOT = "../"  first.
//
// Where things are saved (this browser only, one set per student ID):
//   site:<id>:lesson:<lesson-id>  {done, total, seen}   written by flowchart-web
//   site:<id>:flow:<lab>          {"1": {pass, json}}  (done = pass + .json saved; old data with png counts too)     written by flowchart-web
//   site:<id>:fcode:<lab>:<n>     flowchart program      written by flowchart-web
//   site:<id>:py:<lab>            {hash, results, firstPass}  written by lab-web
//   site:<id>:pycode:<lab>        Python code            written by lab-web
// Teacher mode uses the profile "teacher" (button on the ID page): no ID, all modules open.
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
  // Teacher mode: the "I'm a teacher" button on the ID page. No ID needed, every module is open. (No password: there is nothing secret here.)
  const TEACHER = "teacher";
  const isTeacher = () => sid() === TEACHER;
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
  const isOpen = (module) => isTeacher() || module <= CFG.openModules;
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
  function flowDone(st) { const f = get("flow", st.lab) || {}; return flowProblems(st).every((n) => f[n] && f[n].pass && (f[n].json || f[n].png)); }
  function flowCount(st) { const f = get("flow", st.lab) || {}; return flowProblems(st).filter((n) => f[n] && f[n].pass && (f[n].json || f[n].png)).length; }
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
/* pictures in a lab problem (inline SVG from lab*/fig_*.svg, built into lab-data.js) */
.figs{display:flex;flex-wrap:wrap;gap:14px;margin:12px 0}
.figs svg{display:block;max-width:100%;height:auto;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px;box-sizing:border-box}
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
.finish{background:var(--panel);border:1.5px solid var(--t-frame)}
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
/* "Clear my work" under the last page of a class day, and the question box */
.site-clear{max-width:var(--page-w,860px);margin:14px auto 0;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;font-size:14px;color:var(--muted)}
.site-clear button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:8px;padding:6px 12px;font:inherit;cursor:pointer}
.site-clear button:hover{background:var(--soft)}
dialog.site-dlg{border:1px solid var(--line);border-radius:14px;padding:0;width:min(460px,calc(100vw - 32px));background:var(--panel);color:var(--ink);box-shadow:0 20px 60px rgba(0,0,0,.25)}
dialog.site-dlg::backdrop{background:rgba(15,18,24,.45)}
dialog.site-dlg h3{margin:0;padding:18px 20px 6px;font-size:18px}
dialog.site-dlg .b{padding:0 20px 8px;font-size:15px}
dialog.site-dlg .b p{margin:8px 0}
dialog.site-dlg .f{display:flex;justify-content:flex-end;gap:8px;padding:12px 20px;border-top:1px solid var(--line);background:var(--soft);border-radius:0 0 14px 14px}
dialog.site-dlg .f button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:9px;padding:7px 14px;font:inherit;cursor:pointer}
dialog.site-dlg .f .red{border-color:var(--bad);color:var(--bad)}
@media (max-width:600px){.site-next{grid-template-columns:1fr 1.4fr}.site-next .site-back,.site-next .site-go{justify-self:stretch;width:auto;white-space:normal;text-align:center;justify-content:center;padding:11px 12px}.site-go{width:100%;justify-content:center;margin-left:0}.plist a{flex-wrap:wrap;gap:8px 12px;padding:12px 14px}.plist .pstars{margin-left:48px}.plist .ps{margin-left:auto}.plist .pt + .ps{margin-left:48px}}
/* "You will" row, style set by goalsStyle in site-config.js (html[data-goals]):
   boxes = three white cards (looks like buttons) · text = one quiet line, no boxes (default) · off = hidden */
/* Menu groups (sideCurrentModuleOnly): one box per kind of step, like the Roadmap cards */
.nav li.nav-grp{margin:0 0 10px;padding:6px 4px 4px;border:1px solid var(--line);border-radius:12px;background:var(--panel)}
.nav li.nav-grp:has(a.on){border-color:var(--t-frame);box-shadow:0 0 0 1px var(--t-frame)}
.nav .nav-gk{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);padding:2px 10px 4px}
.nav .nav-gl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}
.nav .nav-grp li.nk-lab a{border:1px solid transparent;background:none;margin:0}
.nav .nav-grp li.nk-lab a:hover,.nav .nav-grp li.nk-lab a.on{background:var(--t-bg)}
@media (max-width:900px){.nav li.nav-grp{display:contents}.nav .nav-gk{display:none}.nav .nav-gl{display:contents}}
/* "Back to roadmap": a solid blue button at the top of the menu */
.side .xlink{display:flex;align-items:center;justify-content:center;gap:6px;margin:6px 0 14px;padding:9px 12px;border-radius:10px;background:var(--accent);color:var(--accent-ink)!important;font-size:14px;font-weight:700;text-decoration:none;line-height:1.3}
.side .xlink:hover{filter:brightness(.92);text-decoration:none}
/* Next / previous module, at the bottom of the menu */
.nav li.nav-mod{display:flex;flex-direction:column;gap:6px;margin:12px 0 4px}
.nav .nav-mod a{text-decoration:none}
.nav .nm-next{display:flex;flex-direction:column;gap:1px;padding:10px 12px;border:1px solid #1f8a4c;border-radius:12px;background:#1f8a4c;color:#fff}
.nav .nm-next:hover{background:#187a41;border-color:#187a41;color:#fff}
.nav .nm-next .nm-k{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#fff;opacity:.9}
.nav .nm-next .nm-t{font-weight:700;font-size:14.5px;color:#fff}
.nav .nm-next.lock{border:1px dashed var(--line);background:var(--panel);color:var(--muted)}
.nav .nm-next.lock:hover{background:var(--panel);border-color:var(--line)}
.nav .nm-next.lock .nm-k,.nav .nm-next.lock .nm-t{color:var(--muted)}
@media (prefers-color-scheme: dark){.nav .nm-next:not(.lock){background:#2fa564;border-color:#2fa564}.nav .nm-next:not(.lock):hover{background:#38b873;border-color:#38b873}.nav .nm-next:not(.lock) .nm-k,.nav .nm-next:not(.lock) .nm-t{color:#0b1a11}}
.nav .nm-prev{font-size:13.5px;font-weight:600;color:var(--muted);padding:4px 12px}
.nav .nm-prev:hover{color:var(--ink);background:none}
@media (max-width:900px){.nav li.nav-mod{flex-direction:row;flex:none;align-items:center;margin:0}.nav .nm-next,.nav .nm-prev{white-space:nowrap;padding:6px 10px}.nav .nm-next .nm-k{display:none}.nav .nm-next .nm-t::before{content:"Next: "}}
/* ---------- projector mode (html.proj-on) ---------- */
.pj-open{display:flex;align-items:center;justify-content:center;gap:7px;width:100%;margin:-6px 0 14px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink);font:600 13.5px/1.3 var(--sans);cursor:pointer}
.pj-open:hover{background:var(--t-bg);border-color:var(--t-line)}
.pj-open[hidden]{display:none}
.pj-msg{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:3000;padding:10px 16px;border-radius:10px;background:var(--ink);color:var(--bg);font:600 14px var(--sans);box-shadow:0 6px 20px rgba(0,0,0,.25)}
html.proj-on{--pf-scale:1.25}
html.proj-on .side,html.proj-on .side-show,html.proj-on .site-next{display:none!important}
html.proj-on .app{display:block!important}
html.proj-on .proj-off{display:none!important}
html.proj-on main{zoom:var(--pf-scale);box-sizing:border-box;width:calc(100vw / var(--pf-scale));max-width:none!important;margin:0!important;padding:calc(86px / var(--pf-scale)) calc(40px / var(--pf-scale)) calc(100px / var(--pf-scale))!important}
html.proj-on main > header,html.proj-on main .pg,html.proj-on .lesson-body,html.proj-on .body{max-width:1180px!important;margin-left:auto!important;margin-right:auto!important}
html.proj-on .pg{padding:0!important}
html.proj-on .prose,html.proj-on .lesson-body > *,html.proj-on .body > *{max-width:none!important}
/* On the projector there is no frame inside a frame: the page heading and the cards lose their boxes. */
html.proj-on main > header,html.proj-on .pg > header{background:none!important;border:0!important;box-shadow:none!important;padding-left:0!important;padding-right:0!important}
html.proj-on main > header h1,html.proj-on .pg > header h1{font-size:2.1em}
html.proj-on .lesson-body > .card,html.proj-on .body > .card{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0!important}
html.proj-on .lesson-body > .prose,html.proj-on .body > .prose,html.proj-on .lesson-body > p,html.proj-on .body > p{font-size:1.2em;line-height:1.7}
html.proj-on .card > h3{font-size:1.45em;margin:.5em 0 .4em}
html.proj-on .card .do{max-width:none;font-size:1.08em}
/* A card with a flowchart, for a lecture-room projector: few things, all big.
   The question on top, the flowchart on the left (as big as it can be, following the block that is running),
   Variables / Output, the player and Check big on the right. The how-to steps are left out (the teacher says them). */
html.proj-on .card.proj-fit{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:12px 0;height:calc((100vh - 232px) / var(--pf-scale));min-height:320px;overflow:hidden;margin-bottom:0}
html.proj-on .proj-fit > .pj-left{grid-column:1;grid-row:1;overflow:visible;font-size:1.3em;line-height:1.4;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 16px}
html.proj-on .proj-fit > .pj-left .tag{display:inline-block;margin-bottom:2px}
html.proj-on .proj-fit > .pj-left > :is(h3,p){margin:2px 0}
html.proj-on .proj-fit > .pj-left :is(ol.do,details,.under){display:none}
html.proj-on .proj-fit > .host{grid-column:1;grid-row:2;min-height:0;display:flex;flex-direction:column}
html.proj-on .proj-fit .host > .wb{border:0!important;border-radius:0!important;background:none!important;overflow:visible;flex:1;min-height:0;margin-top:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(360px,35%);grid-template-rows:auto minmax(0,1fr) auto auto auto;column-gap:24px;row-gap:12px}
html.proj-on .proj-fit .wb-main,html.proj-on .proj-fit .wb-left{display:contents}
html.proj-on .proj-fit .wb-bar{grid-column:2;grid-row:1;border:0;padding:0;font-size:1.15em}
html.proj-on .proj-fit .wb-bar:not(:has(.argbox)){display:none}
html.proj-on .proj-fit .wb-stage{grid-column:1;grid-row:1 / span 5;min-height:0;display:flex;flex-direction:column;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--panel)}
html.proj-on .proj-fit .wb-tools{position:static;align-self:flex-end;margin:6px 8px 0 0;box-shadow:none}
html.proj-on .proj-fit .wb-chart{flex:1;min-height:0;overflow:auto}
html.proj-on .proj-fit .wb-chart.has-tools{padding-top:6px}
html.proj-on .proj-fit .wb-side{grid-column:2;grid-row:2;min-height:110px;max-height:none;overflow:auto;border:0;background:none;font-size:1.2em}
html.proj-on .proj-fit .wb-vars,html.proj-on .proj-fit .wb-inline .wb-vars{border:0;max-height:none;flex:none!important;overflow:visible!important}
html.proj-on .proj-fit .wb-side .tabs,html.proj-on .proj-fit .wb-side .tab-body{flex:none}
html.proj-on .proj-fit .tabs{border-bottom:1px solid var(--line)}
html.proj-on .proj-fit .wb-ctrl{grid-column:2;grid-row:3;flex-wrap:wrap;gap:10px;border:0;background:none;padding:4px 0 0}
html.proj-on .proj-fit .wb-ctrl .btn{min-height:56px;min-width:64px}
html.proj-on .proj-fit .wb-ctrl .btn svg{width:24px;height:24px}
html.proj-on .proj-fit .wb-player{margin-right:0}
html.proj-on .proj-fit .wb-ctrl .speed{display:none}
html.proj-on .proj-fit .wb-left > .wb-status{grid-column:2;grid-row:4;border:0;background:var(--soft);border-radius:10px;padding:8px 12px;min-height:0;font-size:1.05em;line-height:1.35}
html.proj-on .proj-fit .wb-tests{grid-column:2;grid-row:5;padding:4px 0 0;border:0;background:none;font-size:.95em}
html.proj-on .proj-fit .wb-tests .btn{min-height:52px;font-size:1em}
@media (max-width:1100px){html.proj-on .card.proj-fit{grid-template-rows:auto auto;height:auto;overflow:visible}html.proj-on .proj-fit .host > .wb{display:block}html.proj-on .proj-fit .wb-main,html.proj-on .proj-fit .wb-left{display:block}}
.pj-ui{font-family:var(--sans);color:var(--ink)}
.pj-top{position:fixed;top:0;left:0;right:0;z-index:2000;display:flex;align-items:center;gap:16px;height:52px;padding:0 16px;background:var(--panel);border-bottom:1px solid var(--line)}
.pj-title{min-width:0;flex:1;display:flex;align-items:baseline;gap:10px;white-space:nowrap;overflow:hidden}
.pj-title b{font-size:13px;letter-spacing:.05em;text-transform:uppercase;color:var(--accent)}
.pj-title span{font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis}
.pj-count{font-weight:700;font-size:15px;color:var(--muted)}
.pj-tools{display:flex;align-items:center;gap:8px}
.pj-ui button{font:600 14px var(--sans);color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:9px;padding:7px 12px;cursor:pointer;min-height:36px}
.pj-ui button:hover:not(:disabled){background:var(--t-bg);border-color:var(--t-line)}
.pj-ui button:disabled{opacity:.45;cursor:default}
.pj-ui button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.pj-fs{display:inline-flex;gap:6px}
.pj-val{min-width:58px;font-variant-numeric:tabular-nums}
.pj-ui kbd{font:600 11px var(--mono);border:1px solid var(--line);border-radius:5px;padding:1px 5px;margin-left:4px;color:var(--muted)}
.pj-dots{position:fixed;top:52px;left:0;right:0;z-index:2000;display:flex;gap:6px;padding:8px 16px;background:var(--bg)}
.pj-dots button{flex:1;height:8px;min-height:0;padding:0;border:0;border-radius:4px;background:var(--line)}
.pj-dots button.k-plain{background:var(--e-line)}
.pj-dots button.k-turn{background:var(--t-line)}
.pj-dots button:hover:not(:disabled){background:var(--accent);border:0}
.pj-dots button.on{background:var(--accent);outline:2px solid var(--accent);outline-offset:2px}
.pj-bottom{position:fixed;left:0;right:0;bottom:0;z-index:2000;display:flex;align-items:center;justify-content:space-between;gap:12px;height:68px;padding:0 20px;background:var(--panel);border-top:1px solid var(--line)}
.pj-hint{font-size:13px;color:var(--muted)}
.pj-nav{display:flex;gap:10px}
.pj-nav button{font-size:16px;padding:9px 20px;min-height:44px}
.pj-ui .pj-next:not(:disabled){background:#1f8a4c;border-color:#1f8a4c;color:#fff}
.pj-ui .pj-next:hover:not(:disabled){background:#187a41;border-color:#187a41;color:#fff}
@media (max-width:900px){.pj-open{display:none}.pj-hint{display:none}.pj-title b{display:none}.pj-ui kbd{display:none}}
.side .brand-k{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);line-height:1.4}
.side .brand-n{margin-left:10px;font-size:13px;font-weight:600;color:var(--muted);letter-spacing:0}
.side .brand-n.done{color:var(--ok)}
html[data-goals="off"] .site-goals{display:none}
html[data-goals="text"] .site-goals{display:flex;flex-direction:column;align-items:flex-start;gap:3px;margin:2px 0 12px;padding:0;background:none;border:0}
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
      return `<nav class="site-next">${prev}<span class="why">🔒 Module ${nxt.module} opens before its class. ${opts.why || ""}</span><a class="site-go" href="${ROOT}index.html">Back to the roadmap →</a></nav>${clearBox(here, nxt)}`;
    }
    if (!exists(nxt)) {
      return `<nav class="site-next">${prev}<span class="why">${label(nxt)} is not ready yet. ${opts.why || ""}</span><a class="site-go" href="${ROOT}index.html">Back to the roadmap →</a></nav>${clearBox(here, nxt)}`;
    }
    const title = nxt.module !== here.module ? `Next: Module ${nxt.module} →` : `Next: ${label(nxt)} →`;
    return `<nav class="site-next">${prev}${why}<a class="site-go" href="${url(nxt)}">${title}</a></nav>${clearBox(here, nxt)}`;
  }

  // "Clear my work on this computer": at the end of the last page of a class day (CFG.endOfDayModules).
  function clearBox(here, nxt) {
    const ends = CFG.endOfDayModules || [];
    if (!ends.includes(here.module) || (nxt && nxt.module === here.module)) return "";
    return `<div class="site-clear"><span>Finished for today? On a shared computer, clear your work before you leave.</span><button type="button" data-site-clear>Clear my work on this computer</button></div>`;
  }
  // A question the student must answer (Cancel is the focused button). Resolves true only for the red button.
  function ask(title, html, okText) {
    injectCss();
    return new Promise((res) => {
      const d = document.createElement("dialog");
      d.className = "site-dlg";
      d.innerHTML = `<form method="dialog"><h3></h3><div class="b"></div><div class="f"><button value="cancel" autofocus>Cancel</button><button value="ok" class="red"></button></div></form>`;
      d.querySelector("h3").textContent = title; d.querySelector(".b").innerHTML = html; d.querySelector(".red").textContent = okText;
      document.body.appendChild(d);
      let done = false;
      const end = (v) => { if (done) return; done = true; d.close(); d.remove(); res(v); };
      d.querySelector(".red").addEventListener("click", (e) => { e.preventDefault(); end(true); });
      d.querySelector("button[value=cancel]").addEventListener("click", (e) => { e.preventDefault(); end(false); });
      d.addEventListener("close", () => end(false));
      if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
    });
  }
  // Remove everything this site saved for the current ID in this browser, then go back to the ID page.
  async function clearMyWork() {
    const ok = await ask("Clear my work on this computer?",
      "<p>Your flowcharts, ticks, Python code and test results on <b>this computer</b> will be deleted.</p><p>Your saved <code>.json</code> and <code>.py</code> files are not touched. If you want to keep your flowcharts, press <b>Cancel</b> and save them first.</p><p>You cannot undo this.</p>",
      "Yes, clear my work");
    if (!ok) return;
    const id = sid(), prefixes = [`site:${id}:`, `fclab:${id}:`];
    try {
      Object.keys(localStorage).filter((k) => prefixes.some((p) => k.startsWith(p))).forEach((k) => localStorage.removeItem(k));
    } catch (e) { /* storage blocked: nothing to clear */ }
    if (NEED_ID) signOut(); else location.href = ROOT + "index.html";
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
      // sideCurrentModuleOnly (site-config.js): the menu shows only the module of this page. false = the old look (other modules folded).
      if (CFG.sideCurrentModuleOnly) {
        g.head.style.display = "none";
        if (!here) { g.items.forEach((li) => { li.style.display = "none"; }); return; }
        // The module card is gone: its heading takes the place of the page name at the top of the menu ("Flowchart Lab" / "Python Lab" / "Python guide").
        const brand = document.querySelector(".side .brand");
        if (brand) brand.innerHTML = `<span class="brand-k">Module ${n}</span>${esc(title)}${total ? `<span class="brand-n${allDone ? " done" : ""}">${allDone ? "✓" : done + "/" + total}</span>` : ""}`;
        // Group the rows like the Roadmap cards: Lessons · Python guide · Lab NN · Flowchart · Lab NN · Python.
        const runs = [];
        g.items.forEach((li) => {
          const k = kindOf(li); li.classList.add("nk-" + k);
          let key = k, kicker = k === "guide" ? "Python guide" : "Lessons";
          if (k === "lab") {
            const txt = li.textContent, flow = /Flowchart/.test(txt), num = (/Lab (\d+)/.exec(txt) || [])[1];
            const labId = num ? "lab" + String(num).padStart(2, "0") : "";
            key = "lab:" + (labId || runs.length) + (flow ? ":flow" : ":py"); kicker = labNo(labId) + " · " + (flow ? "Flowchart" : "Python");
            // The second line of the Roadmap card: "Problems 1–2" or the name of the lab.
            const span = li.querySelectorAll("a > span")[1], stp = STEPS.find((x) => x.kind === (flow ? "flow" : "python") && x.lab === labId);
            if (span && stp && exists(stp)) span.textContent = flow ? "Problems " + flowProblems(stp).join("–") : ((LABS[labId] && LABS[labId].title) || span.textContent).replace(/^Lab \d+\s*[—–-]\s*/, "");
          }
          const lastRun = runs[runs.length - 1];
          if (lastRun && lastRun.key === key) lastRun.items.push(li); else runs.push({ key, kicker, items: [li] });
        });
        runs.forEach((r) => {
          const grp = document.createElement("li"); grp.className = "nav-grp";
          grp.innerHTML = `<div class="nav-gk">${esc(r.kicker)}</div><ul class="nav-gl"></ul>`;
          r.items[0].before(grp);
          const gl = grp.querySelector(".nav-gl"); r.items.forEach((li) => gl.appendChild(li));
        });
        // At the bottom of the menu: go to the next module (grey with a lock while it is not open) or back to the one before.
        ul.querySelectorAll(".nav-mod").forEach((x) => x.remove());
        const firstOf = (m) => STEPS.find((st) => st.module === m && exists(st));
        const nextM = CFG.modules.find((x) => x.n === n + 1), prevM = CFG.modules.find((x) => x.n === n - 1);
        let mh = "";
        if (nextM && firstOf(nextM.n)) {
          const open = isOpen(nextM.n);
          mh += `<a class="nm-next${open ? "" : " lock"}" href="${url(firstOf(nextM.n))}"><span class="nm-k">${open ? "Next module →" : "🔒 Opens before its class"}</span><span class="nm-t">Module ${nextM.n} · ${esc(nextM.title)}</span></a>`;
        }
        if (prevM && firstOf(prevM.n)) mh += `<a class="nm-prev" href="${url(firstOf(prevM.n))}">← Module ${prevM.n} · ${esc(prevM.title)}</a>`;
        if (mh) { const mli = document.createElement("li"); mli.className = "nav-mod"; mli.innerHTML = mh; ul.appendChild(mli); }
        return;
      }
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
  function nowModule() { const c = current(); return c ? c.module : Math.max(1, Math.min(isTeacher() ? CFG.modules.length : CFG.openModules, CFG.modules.length)); }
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
    if (isTeacher()) return `<span class="site-who"><b>Teacher mode</b> · all modules open<button type="button" data-site-signout>Exit</button></span>`;
    return `<span class="site-who">ID <b>${sid()}</b><button type="button" data-site-signout>Not you?</button></span>`;
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest("[data-site-signout]")) signOut();
    if (e.target.closest && e.target.closest("[data-site-clear]")) clearMyWork();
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


  // ---------- projector mode ----------
  // A presentation view of a lesson / guide page for the classroom projector: one block at a time, big text, no menu.
  // It uses the real page (not a copy), so the flowcharts and code boxes keep working.
  // Slides: the page heading, then every card (Example / Your turn) on its own, and the text between cards together.
  const proj = { on: false, slides: [], kids: [], i: 0, ui: null };
  const PROJ_MIN = 0.8, PROJ_MAX = 2;
  // Text size: what the teacher chose (kept), or by default one that suits the height of the screen (1.8 on a 1080p projector, 1.2 on 720p).
  function projAuto() { return Math.round(Math.max(1.2, Math.min(1.8, window.innerHeight / 600)) * 10) / 10; }
  function projScale() { const v = +get("ui", "projScale"); return v >= PROJ_MIN && v <= PROJ_MAX ? v : projAuto(); }
  function projBuild() {
    const main = document.querySelector("main"), body = main && main.querySelector(".lesson-body, .body");
    if (!body) return false;
    const head = main.querySelector("header");
    const slides = [];
    if (head) slides.push({ els: [head], kind: "title" });
    let run = null;
    [...body.children].forEach((c) => {
      if (c.matches(".card")) { run = null; slides.push({ els: [c], kind: c.classList.contains("turn") ? "turn" : "plain" }); }
      else { if (!run) { run = { els: [], kind: "text" }; slides.push(run); } run.els.push(c); }
    });
    proj.slides = slides.filter((sl) => sl.els.some((e) => e.textContent.trim() || e.querySelector("svg,pre,img")));
    // A card with a flowchart gets a fixed layout: the words on the left, the flowchart (shrunk to fit the height) on the right.
    proj.fit = [];
    [...body.children].filter((c) => c.matches(".card") && c.querySelector(".host .wb")).forEach((c) => {
      const host = c.querySelector(":scope > .host"); if (!host || c.querySelector(":scope > .pj-left")) return;
      const order = [...c.children], left = document.createElement("div");
      left.className = "pj-left";
      order.filter((k) => k !== host).forEach((k) => left.appendChild(k));
      c.insertBefore(left, host);
      c.classList.add("proj-fit"); proj.fit.push({ card: c, order });
    });
    proj.kids = [head, ...body.children].filter(Boolean);
    proj.head = head;
    return proj.slides.length > 0;
  }
  function projShow(i) {
    proj.i = Math.max(0, Math.min(proj.slides.length - 1, i));
    const here = new Set(proj.slides[proj.i].els);
    proj.kids.forEach((e) => e.classList.toggle("proj-off", !here.has(e)));
    const ui = proj.ui, n = proj.slides.length;
    ui.querySelector(".pj-count").textContent = (proj.i + 1) + " / " + n;
    ui.querySelectorAll(".pj-dots button").forEach((b, k) => b.classList.toggle("on", k === proj.i));
    ui.querySelector('[data-p="prev"]').disabled = proj.i === 0;
    const go = document.querySelector("main .site-go"), last = proj.i === n - 1, nx = ui.querySelector('[data-p="next"]');
    nx.disabled = last && !go;
    nx.textContent = last && go ? "Next page →" : "Next →";
    window.scrollTo(0, 0);
    // Flowcharts measure themselves when they appear: tell them the size changed.
    setTimeout(() => window.dispatchEvent(new Event("resize")), 30);
  }
  function projScaleTo(v, keep = true) {
    v = Math.round(Math.max(PROJ_MIN, Math.min(PROJ_MAX, v)) * 100) / 100;
    if (keep) set("ui", "projScale", v); // only a size the teacher chose is kept
    document.documentElement.style.setProperty("--pf-scale", v);
    if (proj.ui) proj.ui.querySelector(".pj-val").textContent = Math.round(v * 100) + "%";
    setTimeout(() => window.dispatchEvent(new Event("resize")), 30);
  }
  function projUi() {
    const head = proj.head, kick = head && head.querySelector(".kicker"), h1 = head && head.querySelector("h1");
    const ui = document.createElement("div");
    ui.className = "pj-ui"; ui.id = "pj-ui";
    ui.innerHTML = `<div class="pj-top"><div class="pj-title"><b></b><span></span></div><span class="pj-count"></span>
        <div class="pj-tools"><span class="pj-fs" role="group" aria-label="Text size"><button type="button" data-p="down" title="Smaller text (-)" aria-label="Smaller text">A−</button><button type="button" data-p="reset" class="pj-val" title="Reset text size" aria-label="Reset text size"></button><button type="button" data-p="up" title="Larger text (+)" aria-label="Larger text">A+</button></span>
        <button type="button" data-p="full" title="Full screen (F)" aria-label="Full screen">⛶</button>
        <button type="button" data-p="exit" title="Exit (Esc)">✕ Exit <kbd>Esc</kbd></button></div></div>
      <div class="pj-dots" role="group" aria-label="Slides">${proj.slides.map((sl, k) => `<button type="button" class="k-${sl.kind}" data-k="${k}" aria-label="Slide ${k + 1}"></button>`).join("")}</div>
      <div class="pj-bottom"><span class="pj-hint">← → move · + − text size · F full screen</span><span class="pj-nav"><button type="button" data-p="prev">← Previous</button><button type="button" data-p="next" class="pj-next">Next →</button></span></div>`;
    ui.querySelector(".pj-title b").textContent = kick ? kick.textContent.replace(/\s+/g, " ").trim() : "";
    ui.querySelector(".pj-title span").textContent = h1 ? h1.textContent.trim() : document.title;
    ui.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.k != null) return projShow(+b.dataset.k);
      const a = b.dataset.p;
      if (a === "prev") projShow(proj.i - 1);
      else if (a === "next") { if (proj.i < proj.slides.length - 1) projShow(proj.i + 1); else { const go = document.querySelector("main .site-go"); if (go) go.click(); } }
      else if (a === "down") projScaleTo(projScale() - 0.1);
      else if (a === "up") projScaleTo(projScale() + 0.1);
      else if (a === "reset") { set("ui", "projScale", ""); projScaleTo(projAuto(), false); }
      else if (a === "full") projFull();
      else if (a === "exit") projClose();
    });
    return ui;
  }
  function projFull() {
    try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) { /* not allowed: ignore */ }
  }
  function projKey(e) {
    if (!proj.on || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") { if (!document.fullscreenElement) projClose(); return; }
    const t = e.target, typing = t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
    if (typing) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); proj.ui.querySelector('[data-p="next"]').click(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); proj.ui.querySelector('[data-p="prev"]').click(); }
    else if (e.key === "+" || e.key === "=") projScaleTo(projScale() + 0.1);
    else if (e.key === "-" || e.key === "_") projScaleTo(projScale() - 0.1);
    else if (e.key === "f" || e.key === "F") projFull();
  }
  function projOpen() {
    if (proj.on) return;
    if (!projBuild()) { projMsg("Projector mode works on lesson and Python guide pages."); return; }
    proj.on = true;
    proj.ui = projUi(); document.body.appendChild(proj.ui);
    document.documentElement.classList.add("proj-on");
    projScaleTo(projScale(), false);
    projShow(0);
    try { sessionStorage.setItem("site:proj", "1"); } catch (e) { /* ignore */ }
    proj.ui.querySelector('[data-p="next"]').focus({ preventScroll: true });
  }
  // Put the cards that were laid out for the projector back as they were.
  function projUnfit() {
    (proj.fit || []).forEach(({ card, order }) => {
      order.forEach((k) => card.appendChild(k));
      const left = card.querySelector(":scope > .pj-left"); if (left) left.remove();
      card.classList.remove("proj-fit");
    });
    proj.fit = [];
  }
  function projClose() {
    if (!proj.on) return;
    proj.on = false;
    projUnfit();
    proj.kids.forEach((e) => e.classList.remove("proj-off"));
    document.documentElement.classList.remove("proj-on");
    document.documentElement.style.removeProperty("--pf-scale");
    if (proj.ui) proj.ui.remove();
    proj.ui = null;
    try { sessionStorage.removeItem("site:proj"); } catch (e) { /* ignore */ }
    if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) { /* ignore */ } }
    setTimeout(() => window.dispatchEvent(new Event("resize")), 30);
  }
  function projMsg(t) {
    const old = document.getElementById("pj-msg"); if (old) old.remove();
    const m = document.createElement("div"); m.id = "pj-msg"; m.className = "pj-msg"; m.setAttribute("role", "status"); m.textContent = t;
    document.body.appendChild(m); setTimeout(() => m.remove(), 3500);
  }
  // The page changed while the projector is on (the Next button went to the next lesson): rebuild the slides.
  function projRoute() {
    if (!proj.on) return;
    setTimeout(() => {
      if (!proj.on) return;
      const old = proj.ui; proj.kids.forEach((e) => e.classList.remove("proj-off")); projUnfit();
      if (!projBuild()) { projClose(); return; }
      proj.ui = projUi(); old.replaceWith(proj.ui); projScaleTo(projScale(), false); projShow(0);
    }, 500);
  }
  // The "Projector mode" button sits in the menu, under "Back to roadmap". It is hidden on pages that have no slides.
  function projInit() {
    if (!CFG.projectorMode) return; // switched off in site-config.js (projectorMode: true brings the button back)
    const side = document.querySelector(".side"), anchor = side && side.querySelector(".xlink");
    if (!side || !anchor) return;
    injectCss();
    const b = document.createElement("button");
    b.type = "button"; b.className = "pj-open"; b.title = "Show this page big, one block at a time";
    b.innerHTML = `<span aria-hidden="true">▣</span> Projector mode`;
    b.addEventListener("click", projOpen);
    anchor.after(b);
    const sync = () => { b.hidden = !document.querySelector("main .lesson-body, main .body"); };
    sync();
    // The page is drawn after this script runs, and again on every route: look again whenever <main> changes.
    const mainEl = document.querySelector("main");
    if (mainEl && window.MutationObserver) new MutationObserver(sync).observe(mainEl, { childList: true });
    window.addEventListener("hashchange", () => { setTimeout(sync, 400); projRoute(); });
    document.addEventListener("keydown", projKey);
    // Came here from another page while the projector was on: keep it on.
    let resume = false;
    try { resume = sessionStorage.getItem("site:proj") === "1"; } catch (e) { /* ignore */ }
    if (resume) setTimeout(() => {
      if (document.querySelector("main .lesson-body, main .body")) projOpen();
      else { try { sessionStorage.removeItem("site:proj"); } catch (e) { /* ignore */ } }
    }, 900);
  }
  if (document.body) projInit(); else document.addEventListener("DOMContentLoaded", projInit);

  window.Site = {
    ROOT, CFG, LABS, STEPS, sid, setSid, validSid, isTeacher, TEACHER, signOut, clearMyWork, ask, requireSid, get, set,
    moduleOf, isOpen, exists, same, find, url, label, labNo, lessonNum, guideNum, guideTitle, inClass, flowProblems,
    lessonDone, guideDone, flowDone, flowCount, pyResults, pyPassed, stepDone, current, dueDate, pyStatus,
    nextBar, backBtn, prevStep, sideNav, initSide, lockedPage, whoHtml, injectCss, problemList, starsText,
    goals, progress, setProgress, foldNav, nowModule, howTo, hlPy, errorTip,
    projector: { open: projOpen, close: projClose },
  };
})();

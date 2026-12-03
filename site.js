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
  const CFG = window.SITE_CONFIG || { openWeeks: 0, weeks: [] };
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
  CFG.weeks.forEach((w) => w.steps.forEach((s) => {
    if (s.kind === "lessons") s.lessons.forEach((id) => STEPS.push({ week: w.n, kind: "lesson", id }));
    else STEPS.push({ week: w.n, kind: s.kind, lab: s.lab, problems: s.problems }); // eslint-disable-line
  }));
  const weekOf = (n) => CFG.weeks.find((w) => w.n === n);
  const isOpen = (week) => week <= CFG.openWeeks;
  const lessonNum = (id) => +String(id).replace(/\D/g, "");
  function exists(st) { return st.kind === "lesson" || !!LABS[st.lab]; }
  function same(a, b) { return a && b && a.kind === b.kind && (a.kind === "lesson" ? a.id === b.id : a.lab === b.lab); }
  function find(match) { return STEPS.findIndex((s) => same(s, match)); }
  function url(st) {
    if (st.kind === "lesson") return ROOT + "flowchart-web/index.html#" + st.id;
    if (st.kind === "flow") return ROOT + "flowchart-web/index.html#lab/" + st.lab;
    return ROOT + "lab-web/index.html#" + st.lab;
  }
  const labNo = (lab) => "Lab " + String(lab).replace(/\D/g, "");
  function label(st) {
    if (st.kind === "lesson") return (window.SITE_LESSON_TITLES && window.SITE_LESSON_TITLES[st.id]) ? `Lesson ${lessonNum(st.id)} — ${window.SITE_LESSON_TITLES[st.id]}` : `Lesson ${lessonNum(st.id)}`;
    return labNo(st.lab) + (st.kind === "flow" ? " · Flowchart" : " · Python");
  }
  function flowProblems(st) { return st.problems || [1, 2]; }
  function inClass(lab) { return (LABS[lab] ? LABS[lab].problems : []).filter((p) => /class/i.test(p.when)).map((p) => p.num); }

  // ---------- progress ----------
  function lessonDone(id) { const p = get("lesson", id); return !!p && p.seen && p.done >= p.total; }
  function flowDone(st) { const f = get("flow", st.lab) || {}; return flowProblems(st).every((n) => f[n] && f[n].pass && f[n].png); }
  function flowCount(st) { const f = get("flow", st.lab) || {}; return flowProblems(st).filter((n) => f[n] && f[n].pass && f[n].png).length; }
  function pyResults(lab) { return (get("py", lab) || {}).results || {}; }
  function pyPassed(lab, nums) { const r = pyResults(lab); return nums.filter((n) => r[n] && r[n].status === "pass").length; }
  function stepDone(st) {
    if (!exists(st)) return false;
    if (st.kind === "lesson") return lessonDone(st.id);
    if (st.kind === "flow") return flowDone(st);
    const ic = inClass(st.lab); return ic.length > 0 && pyPassed(st.lab, ic) === ic.length;
  }
  // The step the green Continue button should open.
  function current() {
    for (const st of STEPS) if (isOpen(st.week) && exists(st) && !stepDone(st)) return st;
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
@media (max-width:600px){.site-next{grid-template-columns:1fr 1.4fr}.site-next .site-back,.site-next .site-go{justify-self:stretch;width:auto;white-space:normal;text-align:center;justify-content:center;padding:11px 12px}.site-go{width:100%;justify-content:center;margin-left:0}.plist a{flex-wrap:wrap;gap:8px 12px;padding:12px 14px}.plist .pstars{margin-left:48px}.plist .ps{margin-left:auto}.plist .pt + .ps{margin-left:48px}}`;
  function injectCss() {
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
    if (!isOpen(nxt.week)) {
      return `<nav class="site-next">${prev}<span class="why">🔒 Week ${nxt.week} opens before the Week ${nxt.week} class. ${opts.why || ""}</span><a class="site-go" href="${ROOT}index.html">Back to the roadmap →</a></nav>`;
    }
    if (!exists(nxt)) {
      return `<nav class="site-next">${prev}<span class="why">${label(nxt)} is not ready yet. ${opts.why || ""}</span><a class="site-go" href="${ROOT}index.html">Back to the roadmap →</a></nav>`;
    }
    const title = nxt.week !== here.week ? `Next: Week ${nxt.week} →` : `Next: ${label(nxt)} →`;
    return `<nav class="site-next">${prev}${why}<a class="site-go" href="${url(nxt)}">${title}</a></nav>`;
  }

  // The left menu (same as the Flowchart Lab) for pages that do not build it themselves.
  // here = the step this page shows, e.g. {kind: "python", lab: "lab01"}.
  function sideNav(here) {
    const e = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    let html = "";
    for (const w of CFG.weeks) {
      if (!isOpen(w.n)) continue;
      html += `<li class="nav-wk">Week ${w.n} · ${e(w.title)}</li>`;
      for (const st of w.steps) {
        if (st.kind === "lessons") {
          st.lessons.forEach((id) => {
            const p = get("lesson", id), titles = window.SITE_LESSON_TITLES || {};
            const prog = p ? (p.seen && p.done >= p.total ? '<span class="prog done">✓</span>' : `<span class="prog">${p.done}/${p.total}</span>`) : "";
            html += `<li><a href="${ROOT}flowchart-web/index.html#${id}"><span class="num">${lessonNum(id)}</span><span>${e(titles[id] || "Lesson " + lessonNum(id))}</span>${prog}</a></li>`;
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

  // HTML shown instead of a page whose week is not open yet.
  function lockedPage(st) {
    injectCss();
    const w = weekOf(st.week);
    return `<div class="site-lock"><p class="kicker">Week ${st.week}${w ? " · " + w.title : ""}</p><h1>🔒 Not open yet</h1>
      <p>Week ${st.week} opens before the Week ${st.week} class. Finish the open weeks first.</p>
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

  // "ID 68010001 · Not you?" for a page header.
  function whoHtml() {
    injectCss();
    if (!NEED_ID) return "";
    return `<span class="site-who">ID <b>${sid()}</b><button type="button" data-site-signout>Not you?</button></span>`;
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest("[data-site-signout]")) signOut();
  });

  window.Site = {
    ROOT, CFG, LABS, STEPS, sid, setSid, validSid, signOut, requireSid, get, set,
    weekOf, isOpen, exists, same, find, url, label, labNo, lessonNum, inClass, flowProblems,
    lessonDone, flowDone, flowCount, pyResults, pyPassed, stepDone, current, dueDate, pyStatus,
    nextBar, backBtn, prevStep, sideNav, initSide, lockedPage, whoHtml, injectCss, problemList, starsText,
  };
})();

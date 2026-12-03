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

  function sid() { try { return sessionStorage.getItem(SID_KEY) || ""; } catch (e) { return window.__sid || ""; } }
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
.site-next{display:flex;align-items:center;flex-wrap:wrap;gap:10px 16px;margin:40px auto 0;padding-top:18px;border-top:1px solid var(--line)}
.site-next .why{font-size:14px;color:var(--muted);flex:1 1 240px}
.site-next .prev{font-weight:600;text-decoration:none}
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
@media (max-width:600px){.site-go{width:100%;justify-content:center;margin-left:0}}`;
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
    const prev = opts.prev || "";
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

  // HTML shown instead of a page whose week is not open yet.
  function lockedPage(st) {
    injectCss();
    const w = weekOf(st.week);
    return `<div class="site-lock"><p class="kicker">Week ${st.week}${w ? " · " + w.title : ""}</p><h1>🔒 Not open yet</h1>
      <p>Week ${st.week} opens before the Week ${st.week} class. Finish the open weeks first.</p>
      <p><a class="site-go" style="margin:0 auto" href="${ROOT}index.html">Back to the roadmap →</a></p></div>`;
  }

  // "ID 68010001 · Not you?" for a page header.
  function whoHtml() {
    injectCss();
    return `<span class="site-who">ID <b>${sid()}</b><button type="button" data-site-signout>Not you?</button></span>`;
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest("[data-site-signout]")) signOut();
  });

  window.Site = {
    ROOT, CFG, LABS, STEPS, sid, setSid, validSid, signOut, requireSid, get, set,
    weekOf, isOpen, exists, same, find, url, label, labNo, lessonNum, inClass, flowProblems,
    lessonDone, flowDone, flowCount, pyResults, pyPassed, stepDone, current, dueDate, pyStatus,
    nextBar, lockedPage, whoHtml, injectCss,
  };
})();

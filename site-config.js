// ===================================================================
// Site settings. TAs edit this file, then push.
//
// requireId: true  = students type their 8-digit ID first (the ID page).
//            false = no ID page. Everyone uses one shared "guest" profile.
//                    Use this for a demo only. Teachers use the "I'm a teacher" button on the ID page
//                    (no ID, every module open), so students can type their ID as normal.
// openModules: how many modules students can open. Before each class,
//            change the number (1 -> 2 -> 3 -> 4) and push.
// modules:     the order students walk through. Do not change it during
//            the semester unless you also tell the students.
//
// Step kinds:
//   lessons  Flowchart Lab lessons (ids from flowchart-web/index.html)
//   flow     Lab Flowchart: draw problems in the Sandbox, checked with
//            the test cases of labNN (problems = which ones)
//   guides   Python guide pages (guide-web): read, run the examples, do the small exercises
//   python   Python Lab: write labNN_p1.py ... (one file per problem) and run the tests in the browser
// ===================================================================
// Lesson titles for the menu on pages that do not hold the lessons (Python Lab).
// Keep in sync with LESSONS in flowchart-web/index.html (that page uses its own titles).
window.SITE_LESSON_TITLES = {
  "lesson-1": "What is a flowchart?", "lesson-2": "Variables and operators", "lesson-mod": "The remainder operator %", "lesson-3": "Decisions: if / else",
  "lesson-4": "Functions: input → output", "lesson-5": "Loops: while", "lesson-for": "Loops: for", "lesson-6": "From problem to flowchart",
};
// Titles of the Python guide pages (guide-web/index.html). Keep in sync with PAGES in that file.
window.SITE_GUIDE_TITLES = {
  "py-setup": "Set up Python", "py-strings": "Strings", "py-lists": "Lists", "py-tuples": "Tuples", "py-dicts": "Dictionaries", "py-functions": "More about functions",
  "py-plots": "Graphs with matplotlib", "py-steps": "Counting steps", "py-bigo": "Big-O", "py-timeit": "Measuring time with timeit",
  "py-classes": "Classes and objects", "py-methods": "Methods", "py-objlists": "Objects that hold a list", "py-inherit": "Inheritance (short)",
};
window.SITE_CONFIG = {
  // Projector mode (the "Projector mode" button in the menu). false = hidden for now; the code is kept. Set true to bring it back.
  projectorMode: false,
  // Left menu: true = show only the module of this page (less to read). false = the old look: every module in the menu, the others folded.
  sideCurrentModuleOnly: true,
  // The "You will: 1 2 3" row under each page title. "text" = one quiet line (not like buttons) · "boxes" = the old three white cards · "off" = hide it.
  goalsStyle: "text",
  requireId: true,
  // Modules that end a class day. On the last page of these modules the student sees "Clear my work on this computer"
  // (Modules 1 and 2 are taught on the same day, so the first day ends after Module 2).
  endOfDayModules: [2, 3, 4],
  openModules: 4, // all open so the lecturer can check every module (set 2 for the first class: Modules 1-2 are taught the same day)
  modules: [
    {
      n: 1, title: "if / else",
      steps: [
        { kind: "lessons", lessons: ["lesson-1", "lesson-2", "lesson-mod", "lesson-3", "lesson-4"] },
        { kind: "flow", lab: "lab01", problems: [1, 2] },
        { kind: "guides", pages: ["py-setup"] }, // install Python, open / save / upload a .py file
        { kind: "python", lab: "lab01" },
      ],
    },
    {
      n: 2, title: "Loops",
      steps: [
        { kind: "lessons", lessons: ["lesson-5", "lesson-for", "lesson-6"] },
        { kind: "flow", lab: "lab02", problems: [1, 2] },
        { kind: "guides", pages: ["py-strings", "py-lists", "py-tuples", "py-dicts", "py-functions"] },
        { kind: "python", lab: "lab02" },
      ],
    },
    {
      n: 3, title: "matplotlib + Big-O",
      steps: [
        { kind: "guides", pages: ["py-plots", "py-steps", "py-bigo", "py-timeit"] },
        { kind: "python", lab: "lab03" },
      ],
    },
    {
      n: 4, title: "Basic OOP",
      steps: [
        { kind: "guides", pages: ["py-classes", "py-methods", "py-objlists", "py-inherit"] },
        { kind: "python", lab: "lab04" },
      ],
    },
  ],
};

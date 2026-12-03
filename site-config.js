// ===================================================================
// Site settings. TAs edit this file, then push.
//
// requireId: true  = students type their 8-digit ID first (the ID page).
//            false = no ID page. Everyone uses one shared "guest" profile.
//                    Use this for a demo; set true again before real classes.
// openWeeks: how many weeks students can open. Before each class,
//            change the number (1 -> 2 -> 3 -> 4) and push.
// weeks:     the order students walk through. Do not change it during
//            the semester unless you also tell the students.
//
// Step kinds:
//   lessons  Flowchart Lab lessons (ids from flowchart-web/index.html)
//   flow     Lab Flowchart: draw problems in the Sandbox, checked with
//            the test cases of labNN (problems = which ones)
//   python   Python Lab: write labNN_p1.py ... (one file per problem) and run the tests in the browser
// ===================================================================
// Lesson titles for the menu on pages that do not hold the lessons (Python Lab).
// Keep in sync with LESSONS in flowchart-web/index.html (that page uses its own titles).
window.SITE_LESSON_TITLES = {
  "lesson-1": "What is a flowchart?", "lesson-2": "Sequence and variables", "lesson-3": "Decisions: if / else",
  "lesson-4": "Functions: input → output", "lesson-5": "Loops: while", "lesson-6": "From problem to flowchart",
};
window.SITE_CONFIG = {
  requireId: false,
  openWeeks: 1,
  weeks: [
    {
      n: 1, title: "if / else",
      steps: [
        { kind: "lessons", lessons: ["lesson-1", "lesson-2", "lesson-3", "lesson-4"] },
        { kind: "flow", lab: "lab01", problems: [1, 2] },
        { kind: "python", lab: "lab01" },
      ],
    },
    {
      n: 2, title: "Loops",
      steps: [
        { kind: "lessons", lessons: ["lesson-5", "lesson-6"] },
        { kind: "flow", lab: "lab02", problems: [1, 2] },
        { kind: "python", lab: "lab02" },
      ],
    },
    { n: 3, title: "matplotlib + Big-O", steps: [{ kind: "python", lab: "lab03" }] },
    { n: 4, title: "Basic OOP", steps: [{ kind: "python", lab: "lab04" }] },
  ],
};

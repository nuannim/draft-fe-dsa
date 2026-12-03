// ===================================================================
// Site settings. TAs edit this file, then push.
//
// openWeeks: how many weeks students can open. Before each class,
//            change the number (1 -> 2 -> 3 -> 4) and push.
// weeks:     the order students walk through. Do not change it during
//            the semester unless you also tell the students.
//
// Step kinds:
//   lessons  Flowchart Lab lessons (ids from flowchart-web/index.html)
//   flow     Lab Flowchart: draw problems in the Sandbox, checked with
//            the test cases of labNN (problems = which ones)
//   python   Python Lab: write labNN.py and run the tests in the browser
// ===================================================================
window.SITE_CONFIG = {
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

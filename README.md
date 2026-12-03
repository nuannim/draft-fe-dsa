# draft-fe-dsa

**Website:** <https://nuannim.github.io/draft-fe-dsa/>

Python warm-up labs for the first 4 weeks of **Data Structures & Algorithms** (FE), before the Searching + Sorting + `timeit` labs.

Every lab problem is a **function**. Students do not use `input()`: a test file calls their functions and checks what they `return`.

## Plan for the 4 weeks

| Lab | Topic | Flowchart | Status |
|---|---|---|---|
| Lab 01 | Functions + if / else | Draw first, then write Python | ✅ ready (pilot) |
| Lab 02 | Loops (`while`, `for`) | Draw first, then write Python | planned |
| Lab 03 | matplotlib + Big-O | Python only | planned |
| Lab 04 | Basic OOP | Python only | planned |

Each lab: 6 problems — 2 submitted **in class**, 4 as **homework**.

## Folders

```
lab01/
  lab01.md          problem sheet (English) with 3 hints per problem
  lab01_p1.py ...   one starter file per problem (lab01_p1.py to lab01_p6.py):
                    students write the function in each file
  test_lab01.py     tests: python test_lab01.py  (or: python test_lab01.py 3)
flowchart-web/
  index.html        Flowchart Lab: 6 lessons + Sandbox (open in any browser, works offline)
ta-only/
  lab01_solution/   answer key, one file per problem (same names as the starter files)
  lab01_flowcharts/ answer flowcharts for problems 1–2 (open in the Sandbox)
  ta-notes.md       common mistakes and coaching questions
```

## Flowchart Lab

Open `flowchart-web/index.html` in a browser. No install, no internet needed.

- **Lessons 1–6** teach flowcharts step by step: what the shapes mean, variables, if / else, functions, while loops, and how to go from a problem to a flowchart. Every example can be run one block at a time, with a Variables panel and the matching Python.
- **Sandbox** is where students draw the flowcharts for their lab problems, run them with their own values, and **Export PNG** (with their student ID) to submit. Python is hidden in the Sandbox by default, so students translate the flowchart themselves.

Work is saved in the browser. Students can also **Save .json** / **Open .json**.

## Running the tests

```
cd lab01
python test_lab01.py
```

Needs Python 3 only (no pytest).

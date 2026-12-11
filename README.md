# draft-fe-dsa

**Website:** <https://nuannim.github.io/draft-fe-dsa/>

Python warm-up labs (4 modules) for the start of **Data Structures & Algorithms** (FE), before the Searching + Sorting + `timeit` labs.

Every lab problem is a **function**. Students do not use `input()`: a test file calls their functions and checks what they `return`.

## Plan for the 4 modules

Modules 1 and 2 are taught on the first day: Module 1 (if / else) in the morning, Module 2 (loops and collections) in the afternoon.

| Lab | Topic | Flowchart | Status |
|---|---|---|---|
| Lab 01 | Functions + if / else + `%` | Draw first, then write Python | ✅ ready (pilot) |
| Lab 02 | Loops + str / list / tuple / dict | Draw first (problems 1–2), then write Python | ✅ ready (draft deadlines) |
| Lab 03 | Counting steps + Big-O (guide: matplotlib, `timeit`) | Python only | ✅ ready (draft deadlines) |
| Lab 04 | Classes: stack, circular queue, hash table | Python only | ✅ ready (draft deadlines) |

Each lab: 6 problems — 2 submitted **in class**, 4 as **homework**.

## Folders

```
lab01/
  lab01.md          problem sheet (English) with 3 hints per problem
  lab01_p1.py ...   one starter file per problem (lab01_p1.py to lab01_p6.py):
                    students write the function in each file
  test_lab01.py     tests: python test_lab01.py  (or: python test_lab01.py 3)
lab02/ lab03/ lab04/  the same files for Labs 02-04 (labNN.md, labNN_p1.py ... labNN_p6.py, test_labNN.py)
index.html          roadmap + results page (start here)
site.js, site-config.js   shared code and the order of the steps (openModules)
lab-data.js         built from lab*/ by: python tools/build_lab_data.py  (do not edit by hand)
flowchart-web/
  index.html        Flowchart Lab: 8 lessons + Sandbox + lab flowcharts (works offline)
guide-web/
  index.html        Python guide: collections and functions (Module 2), graphs and Big-O (Module 3),
                    classes (Module 4). Needs internet.
lab-web/
  index.html        Python Lab: upload your .py file and run the tests (needs internet)
ta-only/
  labNN_solution/   answer key, one file per problem (same names as the starter files)
  labNN_flowcharts/ answer flowcharts for problems 1–2 (open in the Sandbox)
  ta-notes.md       common mistakes and coaching questions (Labs 01-04)
```

## Flowchart Lab

Open `flowchart-web/index.html` in a browser. No install, no internet needed.

- **Lessons 1–8** teach flowcharts step by step: Print, variables, the remainder operator `%`, if / else, functions, while loops, for loops, and how to go from a problem to a flowchart. Lessons 1–3 use short programs with no function. Every example can be run one block at a time, with a Variables panel and the matching Python.
- **Sandbox** is where students draw the flowcharts for their lab problems, run them with their own values, and **Save .json** to keep them. A PNG picture is optional; the TA checks by having the student open the `.json` and run it live. Python is hidden in the Sandbox by default, so students translate the flowchart themselves.

Work is saved in the browser. Students can also **Save .json** / **Open .json**.

## Running the tests

```
cd lab01
python test_lab01.py
```

The same for the other labs: `cd lab02` and `python test_lab02.py`, and so on. Lab 03 also has a 5-second limit for each problem. Matplotlib is only needed for the graphs on the guide pages; the tests do not need it.

Needs Python 3 only (no pytest).

# Lab 01 — TA notes

For TAs only. Answer key: the folder `lab01_solution/` (one file per problem, `lab01_p1.py` … `lab01_p6.py`). Flowchart answers for problems 1–2: `lab01_flowcharts/p1.json`, `p2.json` (Sandbox → **Open .json**).

## How to coach a stuck student

Do not give the answer. Walk them through the 5 steps from lesson 6 of Flowchart Lab, one question at a time:

1. "What goes in? What comes out? Is the output a number, a string, or True/False?"
2. "Pick one example from the table. Work it out on paper. What did you do first?"
3. "What did you ask yourself while doing it?" → each question is a diamond.
4. "Draw only that much in the Sandbox. Run it with your example."
5. "Now write one line of Python for each block."

If their flowchart runs but the test fails: ask them to type the failing call from the `FAIL` line into the Sandbox and press **Step**.

## Reading the test output

| Output | Meaning | Ask the student |
|---|---|---|
| `NOT DONE` | Every call returned `None` | "Where is your `return`? Did you `print` instead?" |
| `FAIL ... expected 'A', got 'B+'` | Wrong branch | "Which diamond decided this? Step through it with that value." |
| `crashed: TypeError` | Usually `input()` left in, or a string mixed with a number | "Show me the line Python is talking about." |
| `MISSING` | Function renamed | "Does the name match the lab sheet exactly?" |
| `could not load lab01_p3.py` | Syntax error, or `input()` at the top of the file | Read the line number in the message together. Only that problem fails; the others still run. |
| `NO FILE` | The file for that problem is not uploaded / not in the folder | "Is the file named exactly `lab01_p3.py`?" |
| `TIMEOUT` (web only) | A loop that never ends | "Which `while` can never become False?" |

## Per problem

### 1. grade (in class)
- **Common mistakes:** checks `score > 80` instead of `>= 80` (80 becomes B+); checks from the bottom up with `>=` (everything becomes D); forgets the `"ERR"` check, or puts it last; returns `A` without quotes (NameError).
- **Ask:** "What should `grade(80)` give? And `grade(79.5)`? Which diamond answers that?"
- **Flowchart check:** the ERR diamond comes first; then one diamond per grade on the False side; the last False is `"F"`. A long staircase to the right is normal.

### 2. quadrant (in class)
- **Common mistakes:** checks the quadrants first, so `(5, 0)` falls into `Q4` or `Q1`; checks `x == 0` before the origin, so `(0, 0)` returns `"Y"`; uses `=` instead of `==` (Flowchart Lab shows a hint for this).
- **Ask:** "Try `(0, 0)` in your flowchart. Which diamond catches it first?"
- **Flowchart check:** origin → y-axis → x-axis → Q1 → Q2 → Q3 → else Q4 (any correct order passes; the origin must come before the axes).

### 3. in_circle
- **Common mistakes:** uses `<` instead of `<=` (the point on the edge fails); returns the strings `"True"`/`"False"`; computes `sqrt` with `** 1/2` (that is `(x ** 1) / 2`, not a square root).
- **Ask:** "`(3, 4)` with radius 5 — is it inside, outside or on the edge?"
- Good extension for fast students: return the comparison directly instead of using `if`.

### 4. heron
- **Common mistakes:** calculates the area before checking, then `(negative) ** 0.5` gives a complex number and the test shows a strange value; checks only `a + b > c`; forgets `round(..., 2)`; uses `>=` in the triangle check, so `(1, 2, 3)` passes as a triangle.
- **Ask:** "Can you draw a triangle with sides 1, 2 and 3? Why not?"

### 5. century
- **Common mistakes:** `year // 100 + 1` (gives 21 for 2000 — the 2000 test catches it); converts BE with `+ 543` instead of `- 543`; checks `era == AD` without quotes; forgets the `-1` for an unknown era.
- **Ask:** "Which century is the year 100? The year 101?"

### 6. tax
- **Common mistakes:** taxes the **whole** income at the top rate (`income * 10 / 100`); returns a float (`17500.0` still passes the test, but ask them to use `//` as the sheet says); uses `<` instead of `<=` at the boundaries.
- **Ask:** "Work out `tax(400000)` on paper with the example from the sheet. Now `tax(300000)` — what is the tax of all the full steps below 300,001?"
- Cumulative tax at each boundary: 300k → 7,500 · 500k → 27,500 · 750k → 65,000 · 1M → 115,000 · 2M → 365,000 · 5M → 1,265,000.

## Checking the flowchart PNGs (problems 1–2)

- The student ID and function name are printed at the top of the picture.
- Each diamond holds one clear question; True goes left, False goes right.
- The flowchart and the Python in `lab01_p1.py` / `lab01_p2.py` should match block for block. If the Python passes but the flowchart is very different, ask the student to explain one branch.

## Running the tests on the answer key

Copy the six files of `lab01_solution/` to a scratch folder together with `lab01/test_lab01.py` (never commit the copy), then run `python test_lab01.py`. Expected: `Score: 6/6`.

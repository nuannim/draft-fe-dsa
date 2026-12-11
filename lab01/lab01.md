# Lab 01 — Functions and if / else

**Goal:** turn a problem into a flowchart, then turn the flowchart into a Python function.

You will **not** use `input()` in this lab. Each problem is a **function**. It gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> New to flowcharts? Read lessons 1–5 in the **Flowchart Lab** website first (`flowchart-web/index.html`). Lesson 8 shows what to do when you are stuck.

---

## How to work

1. Read the problem. Write down the **inputs** (parameters) and the **output** (what you return).
2. Work out 2–3 examples by hand.
3. Draw the flowchart in the **Sandbox** of the Flowchart Lab website. Run it with the examples.
4. Translate the flowchart into Python, one block at a time. Each problem has its own file: `lab01_p1.py` for problem 1, `lab01_p2.py` for problem 2, and so on.
5. Run the tests. **On the website:** open **Lab 01 · Python** on the Roadmap, open a problem, upload your file and press **Run problem N**. **On your computer:** put your files in the same folder as `test_lab01.py`, then run:

   ```
   python test_lab01.py        # all problems you have files for
   python test_lab01.py 2      # only problem 2
   ```

6. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix and run again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- No loops (`for`, `while`). `if` / `elif` / `else` is enough for every problem here.
- Do not edit `test_lab01.py`.

### What to submit

| Problem | When | Submit |
|---|---|---|
| 1, 2 | **In class** | Your flowchart as a **`.json` file** (**Save .json** on the website) **and** `lab01_p1.py`, `lab01_p2.py`. Your TA will ask you to open the `.json` and run it live. A PNG picture is optional. |
| 3, 4, 5, 6 | **Homework** | `lab01_p3.py`, `lab01_p4.py`, `lab01_p5.py`, `lab01_p6.py` |

The website names the files `p1_<studentID>.json` and `p2_<studentID>.json`.

---

## Problem 1 — Letter Grade *(in class)*

<!-- stars: 1 · due: 2026-12-10 12:00 -->

Your teacher gives a score from 0 to 100. Turn it into a letter grade.

| Score | Grade |
|---|---|
| 80 – 100 | `"A"` |
| 75 – less than 80 | `"B+"` |
| 70 – less than 75 | `"B"` |
| 65 – less than 70 | `"C+"` |
| 60 – less than 65 | `"C"` |
| 55 – less than 60 | `"D+"` |
| 50 – less than 55 | `"D"` |
| less than 50 | `"F"` |

A score below 0 or above 100 is a mistake. Return `"ERR"`.

```python
def grade(score):
```

| Call | Returns |
|---|---|
| `grade(85)` | `"A"` |
| `grade(79.5)` | `"B+"` |
| `grade(50)` | `"D"` |
| `grade(120)` | `"ERR"` |

**Note:** the score can be a decimal number such as `79.5`.

<details><summary>Hint 1 — the idea</summary>

You only need to ask "is the score at least ...?" from the top grade down. The first "yes" is the answer.

</details>

<details><summary>Hint 2 — the flowchart</summary>

First diamond: is the score outside 0–100? If yes, return `"ERR"`.
Then a chain of diamonds on the False side: `score >= 80`? → `"A"`. Otherwise `score >= 75`? → `"B+"`. ... The last False is `"F"`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
if score is below 0 or above 100: return "ERR"
else if score >= 80: return "A"
else if score >= 75: return "B+"
...
else: return "F"
```

In Python, "else if" is written `elif`.

</details>

---

## Problem 2 — Quadrant *(in class)*

<!-- stars: 1.5 · due: 2026-12-10 12:00 -->

A point `(x, y)` is on a graph. Tell where it is.

| Where | Return |
|---|---|
| x > 0 and y > 0 | `"Q1"` |
| x < 0 and y > 0 | `"Q2"` |
| x < 0 and y < 0 | `"Q3"` |
| x > 0 and y < 0 | `"Q4"` |
| on the x-axis (y is 0), not the origin | `"X"` |
| on the y-axis (x is 0), not the origin | `"Y"` |
| the origin (0, 0) | `"O"` |

<img src="fig_quadrant.svg" alt="The four zones Q1, Q2, Q3, Q4 and the points (3, 4), (-3, -4), (5, 0), (0, 3) and (0, 0)" width="420">

```python
def quadrant(x, y):
```

| Call | Returns |
|---|---|
| `quadrant(3, 4)` | `"Q1"` |
| `quadrant(-3, -4)` | `"Q3"` |
| `quadrant(5, 0)` | `"X"` |
| `quadrant(0, 0)` | `"O"` |

<details><summary>Hint 1 — the idea</summary>

The special points (on an axis or at the origin) are easy to forget. Check them **first**, then the four quadrants.

</details>

<details><summary>Hint 2 — the flowchart</summary>

Order of the diamonds: `x == 0 and y == 0`? → `x == 0`? → `y == 0`? → then the quadrants.
Why this order? `(0, 0)` has `x == 0` too, so the origin must be checked before the y-axis.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
if x is 0 and y is 0: return "O"
else if x is 0: return "Y"
else if y is 0: return "X"
else if x > 0 and y > 0: return "Q1"
...
```

</details>

---

## Problem 3 — Point in Circle *(homework)*

<!-- stars: 2 · due: 2026-12-17 23:59 -->

A circle has its center at `(cx, cy)` and radius `r`. Is the point `(x, y)` inside the circle or on its edge?

```python
def in_circle(x, y, cx, cy, r):
```

| Call | Returns |
|---|---|
| `in_circle(3, 4, 0, 0, 5)` | `True` (on the edge) |
| `in_circle(1, 1, 0, 0, 1)` | `False` |
| `in_circle(5, 5, 4, 4, 2)` | `True` |

<img src="fig_circle_in.svg" alt="in_circle(3, 4, 0, 0, 5): the point (3, 4) is on the edge of the circle" width="300">
<img src="fig_circle_out.svg" alt="in_circle(1, 1, 0, 0, 1): the point (1, 1) is outside the circle" width="300">

**Note:** return the bool `True` / `False`, not the strings `"True"` / `"False"`.

<details><summary>Hint 1 — the idea</summary>

The point is inside when its **distance** to the center is at most `r`. Distance = √((x − cx)² + (y − cy)²).

</details>

<details><summary>Hint 2 — the flowchart</summary>

Two Assign blocks: `dx = x - cx`, `dy = y - cy`. One diamond: `dx * dx + dy * dy <= r * r`. Comparing the squares means you do not need a square root.

</details>

<details><summary>Hint 3 — shorter Python</summary>

A comparison already gives `True` or `False`. You can `return` it directly:

```
return <your comparison>
```

</details>

---

## Problem 4 — Heron's Formula *(homework)*

<!-- stars: 2.5 · due: 2026-12-17 23:59 -->

You know the three sides `a`, `b`, `c` of a triangle. Heron's formula gives the area:

```
s = (a + b + c) / 2
area = √( s × (s − a) × (s − b) × (s − c) )
```

Return the area **rounded to 2 decimal places**. If the three sides cannot make a triangle, return `-1`.

Three sides make a triangle only when every side is more than 0 **and** any two sides added together are longer than the third side.

```python
def heron(a, b, c):
```

| Call | Returns |
|---|---|
| `heron(3, 4, 5)` | `6.0` |
| `heron(7, 8, 9)` | `26.83` |
| `heron(1, 2, 3)` | `-1` (1 + 2 is not longer than 3) |

<img src="fig_heron_ok.svg" alt="heron(3, 4, 5): a triangle with sides 3, 4, 5 has area 6.0" width="300">
<img src="fig_heron_bad.svg" alt="heron(1, 2, 3): the sides 1 and 2 lie flat on the side 3, so it is not a triangle" width="300">

<details><summary>Hint 1 — the idea</summary>

Check first, calculate after. If you calculate first, a bad triangle can give an error or a strange number.

</details>

<details><summary>Hint 2 — the flowchart</summary>

Diamond 1: any side `<= 0`? → return `-1`.
Diamond 2: `a + b <= c or a + c <= b or b + c <= a`? → return `-1`.
Then Assign `s`, Assign `area`, Return `round(area, 2)`.

</details>

<details><summary>Hint 3 — Python tools</summary>

Square root without importing anything: `x ** 0.5`.
Rounding: `round(10.8253, 2)` gives `10.83`.

</details>

---

## Problem 5 — Which Century? *(homework)*

<!-- stars: 3 · due: 2026-12-17 23:59 -->

Return the century of a year as an `int`. The 21st century is the years 2001 to 2100 AD, so 2000 AD is still in the 20th century.

The year can be in two eras:

- `"AD"` — Christian Era (ค.ศ.)
- `"BE"` — Buddhist Era (พ.ศ.). BE = AD + 543.

If `era` is not `"AD"` or `"BE"`, or the year is before 1 AD, return `-1`.

```python
def century(year, era):
```

| Call | Returns |
|---|---|
| `century(2024, "AD")` | `21` |
| `century(2000, "AD")` | `20` |
| `century(2567, "BE")` | `21` (2567 BE = 2024 AD) |
| `century(2024, "CE")` | `-1` |

<details><summary>Hint 1 — the idea</summary>

Do it in two steps. Step 1: turn the year into AD. Step 2: work out the century of an AD year.

</details>

<details><summary>Hint 2 — the flowchart</summary>

Diamond on `era`: `"AD"` → `ad = year`; `"BE"` → `ad = year - 543`; anything else → return `-1`.
Then a diamond `ad < 1` → return `-1`. Then work out the century.

</details>

<details><summary>Hint 3 — the century</summary>

Try these by hand: 1 → 1, 100 → 1, 101 → 2, 2000 → 20, 2001 → 21.
`(ad - 1) // 100` gives 0 for years 1–100, 1 for years 101–200, ... What do you add to get the century?

</details>

---

## Problem 6 — Progressive Tax *(homework)*

<!-- stars: 3.5 · due: 2026-12-17 23:59 -->

Thailand uses a **progressive** income tax. The income is cut into steps, and each step has its own rate. Only the money **inside** a step is taxed at that step's rate.

| Yearly net income (baht) | Rate for this step |
|---|---|
| 0 – 150,000 | 0% |
| 150,001 – 300,000 | 5% |
| 300,001 – 500,000 | 10% |
| 500,001 – 750,000 | 15% |
| 750,001 – 1,000,000 | 20% |
| 1,000,001 – 2,000,000 | 25% |
| 2,000,001 – 5,000,000 | 30% |
| more than 5,000,000 | 35% |

**Example:** income 400,000

- first 150,000 → 0
- next 150,000 (150,001 – 300,000) → 5% = 7,500
- last 100,000 (300,001 – 400,000) → 10% = 10,000
- total = **17,500**

Return the tax as an `int`, rounded down. `income` is a whole number, 0 or more.

```python
def tax(income):
```

| Call | Returns |
|---|---|
| `tax(100000)` | `0` |
| `tax(200000)` | `2500` |
| `tax(400000)` | `17500` |
| `tax(1500000)` | `240000` |

<details><summary>Hint 1 — the idea</summary>

The tax for all the **full** steps below is always the same number. Work these numbers out by hand first:
tax at exactly 300,000 = ? · at 500,000 = ? · at 750,000 = ? · ...

</details>

<details><summary>Hint 2 — the flowchart</summary>

A chain of diamonds from the bottom step up: `income <= 150000`? → `income <= 300000`? → ...
In each step: tax = (tax of all full steps below) + (income − start of this step) × rate.

</details>

<details><summary>Hint 3 — keep it an int</summary>

`(income - 300000) * 10 / 100` gives a float such as `10000.0`.
`(income - 300000) * 10 // 100` gives the int `10000` and rounds down.

</details>

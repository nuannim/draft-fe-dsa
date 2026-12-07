# Lab 03 — Counting steps and Big-O

**Goal:** count how much work a function does, and write code that stays fast when the input is big.

Like the other labs, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: the Python guide pages of Module 3 (graphs with matplotlib, counting steps, Big-O, measuring time with `timeit`).

---

## How to work

1. Read the problem. Write down the **inputs** (parameters) and the **output** (what you return).
2. Work out 2–3 examples by hand. For the "steps" problems, count the steps on paper too.
3. Write the Python. Each problem has its own file: `lab03_p1.py` for problem 1, `lab03_p2.py` for problem 2, and so on.
4. Run the tests. **On the website:** open **Lab 03 · Python** on the Roadmap, open a problem, upload your file and press **Run problem N**. **On your computer:** put your files in the same folder as `test_lab03.py`, then run:

   ```
   python test_lab03.py        # all problems you have files for
   python test_lab03.py 5      # only problem 5
   ```

5. Read every `FAIL` line and fix. A `TOO SLOW` line means your answer may be right, but your code needs too many steps for a big input. Think about Big-O.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- The tests do **not** need matplotlib. Drawing graphs is for practice (see "Draw it" under problems 1 and 2).
- Problems 5 and 6 have one **big** test (100,000 numbers). Each problem must finish in 5 seconds.
- Do not edit `test_lab03.py`.

### What to submit

| Problem | When | Submit |
|---|---|---|
| 1, 2 | **In class** | `lab03_p1.py`, `lab03_p2.py` |
| 3, 4, 5, 6 | **Homework** | `lab03_p3.py`, `lab03_p4.py`, `lab03_p5.py`, `lab03_p6.py` |

---

## Problem 1 — Count the Pairs *(in class)*

<!-- stars: 1.5 · due: 2026-12-24 16:00 -->

This code looks at every **pair** of positions `i` and `j` with `i < j`:

```python
for i in range(n):
    for j in range(i + 1, n):
        ...   # one step
```

Return how many steps it does for a given `n`. Use the two loops and count. (For fun: can you find a formula after?)

```python
def count_pairs(n):
```

| Call | Returns |
|---|---|
| `count_pairs(0)` | `0` |
| `count_pairs(2)` | `1` |
| `count_pairs(4)` | `6` |
| `count_pairs(10)` | `45` |

**Draw it (optional):** make `xs = list(range(1, 51))` and `ys = [count_pairs(n) for n in xs]`, then `plt.plot(xs, ys)`. The curve bends up: this is **O(N²)**.

<details><summary>Hint 1 — the idea</summary>

Start a counter at 0. Put `count = count + 1` where the `...` is. Return the counter after both loops.

</details>

<details><summary>Hint 2 — the steps</summary>

`count = 0` · `for i in range(n):` · inside it `for j in range(i + 1, n):` · inside that `count = count + 1` · after the loops `return count`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
count = 0
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        count = count + 1
return count
```

</details>

---

## Problem 2 — Linear Search with Steps *(in class)*

<!-- stars: 2 · due: 2026-12-24 16:00 -->

Look for `target` in the list `nums`, from the first item to the last. Each item you look at is **one step**.

Return a **tuple** `(index, steps)`: the index where you found `target` (the first one), and how many items you looked at. If `target` is not in the list, return `(-1, steps)`.

Do not use `nums.index()` or `in`: use a loop.

```python
def linear_search(nums, target):
```

| Call | Returns |
|---|---|
| `linear_search([4, 8, 1, 9], 1)` | `(2, 3)` |
| `linear_search([4, 8, 1, 9], 4)` | `(0, 1)` |
| `linear_search([4, 8, 1, 9], 7)` | `(-1, 4)` |
| `linear_search([], 7)` | `(-1, 0)` |

**Draw it (optional):** for N = 10, 20, … 100, search for a number that is not in `list(range(N))`, and plot the steps against N. The line is straight: this is **O(N)**.

<details><summary>Hint 1 — the idea</summary>

Go over the indexes. Add 1 to `steps` before you compare. When the item is `target`, return at once.

</details>

<details><summary>Hint 2 — the steps</summary>

`steps = 0` · `for i in range(len(nums)):` · `steps = steps + 1` · `if nums[i] == target: return (i, steps)` · after the loop `return (-1, steps)`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
steps = 0
for each index i of nums:
    steps = steps + 1
    if nums[i] is target: return (i, steps)
return (-1, steps)
```

</details>

---

## Problem 3 — Halvings *(homework)*

<!-- stars: 1.5 · due: 2026-12-31 23:59 -->

Start with `n`. Divide it by 2 (with `//`) again and again until it is 1. Return how many times you divided.

This number grows very slowly: it is about **log₂ n**. Binary search (problem 4) works the same way.

```python
def halvings(n):
```

| Call | Returns |
|---|---|
| `halvings(1)` | `0` |
| `halvings(8)` | `3` |
| `halvings(10)` | `3` |
| `halvings(1000000)` | `19` |

`n` is 1 or more. `10 → 5 → 2 → 1` is 3 times.

<details><summary>Hint 1 — the idea</summary>

A while loop that runs while `n > 1`. Each time, halve `n` and add 1 to the count.

</details>

<details><summary>Hint 2 — the steps</summary>

`count = 0` · `while n > 1:` · `n = n // 2` and `count = count + 1` · after the loop `return count`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
count = 0
while n > 1:
    n = n // 2
    count = count + 1
return count
```

</details>

---

## Problem 4 — Binary Search with Steps *(homework)*

<!-- stars: 3 · due: 2026-12-31 23:59 -->

`nums` is **sorted** from small to big, with no repeated numbers. Find `target` with **binary search**:

- Keep two ends: `lo = 0` and `hi = len(nums) - 1`.
- While `lo <= hi`: look at the middle `mid = (lo + hi) // 2`. That is **one step**.
  - If `nums[mid]` is `target`, you found it.
  - If `nums[mid]` is smaller than `target`, the answer can only be on the right: `lo = mid + 1`.
  - Else it can only be on the left: `hi = mid - 1`.

Return a **tuple** `(index, steps)`. If `target` is not there, return `(-1, steps)`.

```python
def binary_search(nums, target):
```

| Call | Returns |
|---|---|
| `binary_search([1, 3, 5, 7, 9, 11, 13], 7)` | `(3, 1)` |
| `binary_search([1, 3, 5, 7, 9, 11, 13], 11)` | `(5, 2)` |
| `binary_search([1, 3, 5, 7, 9, 11, 13], 4)` | `(-1, 3)` |
| `binary_search([], 4)` | `(-1, 0)` |

For 1,000,000 numbers, linear search can need 1,000,000 steps. Binary search needs at most 20: **O(log N)**.

<details><summary>Hint 1 — the idea</summary>

Each step looks at the middle and throws away half of what is left. Count one step each time you compute `mid`.

</details>

<details><summary>Hint 2 — the steps</summary>

`lo, hi, steps = 0, len(nums) - 1, 0` · `while lo <= hi:` · `mid = (lo + hi) // 2` · `steps += 1` · three cases: `==` → `return (mid, steps)`, `<` → `lo = mid + 1`, else `hi = mid - 1` · after the loop `return (-1, steps)`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
lo = 0, hi = last index, steps = 0
while lo <= hi:
    mid = (lo + hi) // 2
    steps = steps + 1
    if nums[mid] == target: return (mid, steps)
    if nums[mid] < target: lo = mid + 1
    else: hi = mid - 1
return (-1, steps)
```

</details>

---

## Problem 5 — Has a Duplicate? *(homework)*

<!-- stars: 3 · due: 2026-12-31 23:59 · speed -->

Return `True` if some number appears **more than once** in `nums`, else `False`.

The big test has 100,000 numbers and must finish in 5 seconds. Comparing every pair is O(N²): about 5,000,000,000 comparisons. That is too slow. Find an **O(N)** way.

```python
def has_duplicate(nums):
```

| Call | Returns |
|---|---|
| `has_duplicate([3, 1, 4, 1, 5])` | `True` |
| `has_duplicate([3, 1, 4])` | `False` |
| `has_duplicate([])` | `False` |
| `has_duplicate([7, 7])` | `True` |

<details><summary>Hint 1 — the idea</summary>

Remember the numbers you have already seen. `x in seen` is O(1) when `seen` is a **set** or a **dictionary**, but O(N) when it is a list.

</details>

<details><summary>Hint 2 — the steps</summary>

`seen = set()` · `for x in nums:` · if `x in seen`: return `True` · else `seen.add(x)` · after the loop return `False`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
seen = empty set
for each x in nums:
    if x is in seen: return True
    add x to seen
return False
```

</details>

---

## Problem 6 — Two Sum *(homework)*

<!-- stars: 3.5 · due: 2026-12-31 23:59 · speed -->

Find two **different positions** `i < j` with `nums[i] + nums[j] == target`. Return the tuple `(i, j)`.

If there are many answers, return the one with the **smallest `j`**. If that `j` has many `i`, return the **smallest `i`**. If there is no answer, return `(-1, -1)`.

The big test has 100,000 numbers: checking every pair is too slow. Find an **O(N)** way.

```python
def two_sum(nums, target):
```

| Call | Returns |
|---|---|
| `two_sum([2, 7, 11, 15], 9)` | `(0, 1)` |
| `two_sum([3, 2, 4], 6)` | `(1, 2)` |
| `two_sum([3, 3, 3], 6)` | `(0, 1)` |
| `two_sum([1, 2], 7)` | `(-1, -1)` |

<details><summary>Hint 1 — the idea</summary>

Go from left to right. At position `j`, the partner you need is `target - nums[j]`. Keep a **dictionary** from a number to the **first** index where you saw it. Then "have I seen the partner?" is one O(1) look-up.

</details>

<details><summary>Hint 2 — the steps</summary>

`first = {}` · `for j in range(len(nums)):` · `need = target - nums[j]` · if `need in first`: `return (first[need], j)` · if `nums[j]` is not in `first` yet: `first[nums[j]] = j` · after the loop `return (-1, -1)`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
first = empty dictionary
for j from 0 to the last index:
    need = target - nums[j]
    if need is a key of first: return (first[need], j)
    if nums[j] is not a key of first: first[nums[j]] = j
return (-1, -1)
```

Check the order: look for the partner **before** you add `nums[j]`, so `i` and `j` are never the same position.

</details>

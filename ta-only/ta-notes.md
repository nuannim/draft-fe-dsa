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

## Checking the flowcharts live (problems 1–2)

Ask the student to open their saved `.json` (**Open .json** on the problem page), type a value next to **Call**, and press Run or Step while explaining what happens. Do not grade from a picture. A PNG is only an optional extra.

The saved `.json` has the student ID inside: `owner` is who made the flowchart first, `savedBy` is who saved this copy. If a student opens a classmate's file, the page shows a yellow note ("made by student …") and every file saved from it still says the first `owner`. If `owner` and the student ID in front of you differ, ask them to explain the flowchart block by block. `edited: true` means the file was changed outside the website (for example the ID was edited in a text editor). This is a deterrent, not proof: a determined student can still draw the same flowchart again.

- Ask for one value that goes to each branch (for Letter Grade: `85`, `79.5`, `120`).
- Each diamond holds one clear question; True goes left, False goes right.
- The flowchart and the Python in `lab01_p1.py` / `lab01_p2.py` should match block for block. If the Python passes but the flowchart is very different, ask the student to explain one branch.

## Running the tests on the answer key

Copy the six files of `lab01_solution/` to a scratch folder together with `DSA_AIEE/docs/lab01/test_lab01.py` (never commit the copy), then run `python test_lab01.py`. Expected: `Score: 6/6`.

---

# Lab 02 — TA notes

Lab 02 is the afternoon lab of the first day (Module 2: loops, str, list, tuple, dict). Problems 1 and 7 are in class (problem 2, to_binary, is greyed out as not needed since 2026-12-14) and need a flowchart (saved as `.json`, run live for the TA); problems 3–6 are homework. The coaching steps above work the same way. The answer key is `lab02_solution/`, and the flowchart answers for problems 1–2 are `lab02_flowcharts/p1.json` and `p2.json` (open them in the Sandbox with **Open .json**).

## Per problem

### 1. is_harshad (in class)
- **Common mistakes:** changes `n` inside the loop, then checks `n % total` with `n == 0` (always True or ZeroDivisionError); forgets `total = 0` before the loop; uses `/ 10` instead of `// 10` (the loop never ends and Flowchart Lab stops it); returns `"True"` as a string.
- **Ask:** "Write the digits of 18 on paper. How do you get the last digit with `%`? How do you remove it with `//`?"
- **Flowchart check:** a copy of `n` (e.g. `m`) goes into the While loop; the loop body has two blocks (add the last digit, remove it); one diamond after the loop.

### 2. to_binary (in class)
- **Common mistakes:** adds the new bit at the end (`bits + str(n % 2)`), so the answer is backwards; forgets the `n == 0` case (returns `""`); uses `bin()` (not allowed on the sheet); returns an int instead of a string.
- **Ask:** "Divide 6 by 2 on paper again and again. Write the remainders. Which one is the last digit of the answer?"
- **Flowchart check:** the `n == 0` diamond comes first; the While body puts `str(n % 2)` **in front of** `bits`.

### 3. fizzbuzz
- **Common mistakes:** checks `% 3` before `% 15`, so 15 becomes `"Fizz"`; uses `range(n)` (starts at 0, misses `n`); puts numbers as strings (`"1"`) instead of ints; prints instead of returning the list.
- **Ask:** "What does your list hold for 15? Which `if` catches 15 first?"

### 4. letter_count
- **Common mistakes:** `d[ch] += 1` without first checking `ch in d` (KeyError); resets `counts = {}` inside the loop; returns a list of pairs instead of a dict. Every character counts, spaces too, and there is no `.lower()` on the sheet.
- **Ask:** "What is in your dict after the first letter? What happens the second time you see the same letter?"

### 5. rotate
- **Common mistakes:** changes `nums` in place (the test checks a new list is returned and the old one is the same); `k` bigger than the length gives IndexError — they need `k % len(nums)`; the empty list gives ZeroDivisionError (check `len(nums) == 0` first); rotates left instead of right.
- **Ask:** "Rotate `[1, 2, 3]` by 1 on paper. Where does index 0 go? Write the new index as a formula with `%`."

### 6. top_word
- **Common mistakes:** picks the **last** word on a tie (uses `>=`); uses `max(d, key=d.get)` — this works only because dicts keep insertion order, so ask them to explain it; returns a list `[word, count]` instead of a tuple; loops over the characters of `text` instead of `text.split()`.
- **Ask:** "`"a b a b"` — both have 2. Which one should win, and where does your code decide it?"

## Running the tests on the answer key

### 7. collatz_length (in class, added 2026-12-14 instead of to_binary)

- Common mistakes: starting `count` at 0 (answer is 1 short) · using `/` instead of `//` (gives `5.0`, the tests still pass for whole numbers but the chart shows floats) · putting `count = count + 1` inside only one branch of the diamond.
- `while n != 1` and `while n > 1` give the same result for n >= 1.
- Ask: "Why can n not be 0?" (0 is even, 0 // 2 = 0, the loop never ends.) · "Which start below 30 gives the longest list?" (27, 112 numbers.)

Same as Lab 01: copy `lab02_solution/` (7 files) with `DSA_AIEE/docs/lab02/test_lab02.py` to a scratch folder and run `python test_lab02.py`. Expected: `Score: 7/7`.

---

# Lab 03 — TA notes

Lab 03 goes with Module 3 (matplotlib + Big-O). There is no flowchart and no graph to submit: the website is a learning guide, the graphs are practice on the guide pages. Problems 1–2 are in class (code only), 3–6 are homework, 7 (timeit + graph) is in class and checked by the TA. The answer key is `lab03_solution/`.

Problems 5 and 6 have a **big test** (100,000 numbers). The time limit is 5 seconds for the whole problem, on the website and in `test_lab03.py` on a computer. Measured on 2026-12-04: the answer key takes under 1 second in the browser; a loop inside a loop, or `x in list` / `nums[:j]` inside a loop, stops with TIMEOUT (website) or TOO SLOW (computer). A `sorted()` answer for problem 5 (O(N log N)) passes, and that is fine.

## Per problem

### 1. count_pairs (in class)
- **Common mistakes:** `range(n)` for both loops (counts every (i, j), gives n²); `range(i, n)` (counts i == j too); returns the formula without loops (passes, but ask them to write the loops first, then show the formula n(n−1)/2).
- **Ask:** "List the pairs for n = 4 on paper. How many? Which loop makes j start after i?"

### 2. linear_search (in class)
- **Common mistakes:** counts steps after the compare, so a hit at index 0 gives 0 steps; uses `nums.index()` or `in` (not allowed); returns `-1` instead of the tuple `(-1, steps)`; returns the **last** match instead of the first.
- **Ask:** "How many items did you look at to find 4 in [4, 8, 1, 9]?"

### 3. halvings
- **Common mistakes:** `while n > 0` (one step too many); `n / 2` (float; the loop still ends but the count can be wrong for some n); counts with a for loop over `range(n)`.
- **Ask:** "Write 10 → 5 → 2 → 1. How many arrows?"

### 4. binary_search
- **Common mistakes:** `while lo < hi` (misses the last item, `[5]` with 5 fails); `lo = mid` / `hi = mid` (loop never ends: TIMEOUT); counts steps only on the "found" branch; slices the list (`nums[mid:]`) and loses the original index.
- **Ask:** "Trace `[1, 3, 5, 7, 9, 11, 13]` looking for 4. Write lo, hi and mid on each line."

### 5. has_duplicate (speed)
- **Common mistakes:** `nums.count(x) > 1` or `x in nums[i+1:]` inside a loop: right answer, O(N²) → TIMEOUT; `len(set(nums)) != len(nums)` passes (good one-line answer: ask why it is O(N)).
- **Ask:** "How many comparisons for 100,000 numbers with two loops? How many with a set?"

### 6. two_sum (speed)
- **Common mistakes:** two loops (TIMEOUT); `i` outer and `j` inner gives the wrong pair for `[5, 1, 4, 0, 1]` (smallest i, not smallest j); adds `nums[j]` to the dict before looking, so `[3, 3, 3]` with target 6 returns `(0, 0)`; overwrites the dict value, so `i` is not the smallest.
- **Ask:** "At position j, which number do you need? Where do you look for it in one step?"

### 7. Time it and plot it (in class, checked by TA, not scored)
Added 2026-12-18 (plan 400): the real DSA labs measure Big-O with `timeit` + `np.linspace` + a graph, so students practise it once here. No starter `.py`, no test: the website shows "Checked by your TA in class". The answer is the last code cell of `lab03_solution/lab03_solution.ipynb`. Easiest in Colab (the starter notebook has the cell); on a computer it needs `pip install matplotlib numpy`.
- **Check by eye:** 20 sizes from `np.linspace(10, 500, 20, dtype=int)` · both lines in **one** graph · xlabel, ylabel, title, legend · `timeit` with `number=10`.
- **Common mistakes:** `setup=f'n={n}'` left out (NameError: n) · `globals=globals()` left out (NameError: count_pairs) · the cell of problem 1 not run first · `plt.show()` before the second `plot` (two graphs).
- **Ask (the 3 questions on the sheet):** which line grows faster and why (count_pairs: a loop in a loop) · Big-O of each (O(N²), O(N)) · n two times bigger → about 4 times longer vs about 2 times longer. Times jump a little: look at the shape, not single points.

## Running the tests on the answer key

Copy `lab03_solution/` with `DSA_AIEE/docs/lab03/test_lab03.py` to a scratch folder and run `python test_lab03.py`. Expected: `Score: 6/6` in under a second.

**Colab notebook:** `lab03_solution/lab03_solution.ipynb` is the starter notebook with every answer filled in. Upload it on any Lab 03 problem page of the website: every problem should pass (6/6). Students may hand in one `.ipynb` instead of six `.py` files: the website takes only the `import`, `def`, `class` (and `NAME = constant`) lines, so timing / graph / print cells never run in the tests.

---

# Lab 04 — TA notes

Lab 04 goes with Module 4 (basic OOP). Every problem is a **class**: the test makes an object, calls the methods in order and compares what each returns. A FAIL line prints all the steps, for example `s = Stack(); s.push(3); s.pop() -> expected 3, got None`. Problems 1–2 are in class (code only), 3–7 are homework. The answer key is `lab04_solution/`.

The test adds a hint for the two most common mistakes: a method without `self` ("did you forget `self`…?") and an attribute that was never stored with `self.` ("did you store it with self.x = … in `__init__`?").

## Per problem

### 1. Rectangle (in class)
- **Common mistakes:** `width = width` without `self.` (AttributeError later); `def area():` without `self`; `print` instead of `return`.
- **Ask:** "After `r = Rectangle(3, 4)`, where are the 3 and the 4 kept?"

### 2. BankAccount (in class)
- **Common mistakes:** `withdraw` takes the money first and checks after (balance goes negative); `withdraw` returns nothing; `deposit` returns nothing (must return the new balance); the balance is stored as a class variable shared by every account.
- **Ask:** "What should happen to the balance when withdraw says False?"

### 3. Clock
- **Common mistakes:** adds minutes without carrying into the hour (`09:65`); forgets `% 24` (`24:05`); handles only `minutes < 60` (the `tick(1500)` test catches it); `show` without the leading zero (`9:5`). f-strings with `:02d` are fine if they know them.
- **Ask:** "What time is it 1,500 minutes after midnight? How many whole hours is that?"

### 4. Stack
- **Common mistakes:** `self.items = []` written in the class body instead of `__init__` (every stack shares one list); `pop()` on an empty list crashes (must return None); `peek` removes the item.
- **Ask:** "Make two stacks, push on one. Is the other still empty?"

### 5. CircularQueue
- **Common mistakes:** uses `append` / `pop(0)` (the tests pass, but it is not circular: the sheet says not to; check the code by eye); forgets `% capacity` and gets IndexError after a wrap; keeps `head` and `tail` without `count` and cannot tell full from empty.
- **Ask:** "Capacity 3: put in 1, 2, 3, take one out, put in 4. Which index does 4 go to?"
- This is the circular queue the lecturer wants `%` for.

### 6. HashTable
- **Common mistakes:** `[[]] * size` (one list shared by every bucket: `count()` and `get` go wrong); `put` with an existing key adds a second pair (count is 2 instead of 1); uses a Python dict (the sheet says not to; check by eye); searches every bucket in `get` (works, but misses the point: only one bucket).
- **Ask:** "Size 10: which bucket do 3, 13 and 23 go to? How does `get(13)` find the right one?"

### 7. Chain — Follow the Chain (homework, counted like the others)
Added 2026-12-18 (plan 400): almost a linked list. Items sit in a list, but the order comes from `nxt` (the index of the next item) starting at `head`. The real Lab 6 uses Node objects with `_element` / `_next`; the walk `i = nxt[i]` here is the same as `node = node._next` there.
- **Common mistakes:** `to_list` returns `values` as it is, or loops `for x in self.values` (the first test catches it: A, B, C is not the list order) · `length` returns `len(self.values)` (fails the test with an item that is not in the chain) · `insert_after` sets `nxt[i] = new` **before** copying the old `nxt[i]` (the rest of the chain is lost) · `while self.nxt[i] is not None` (stops one item early) · empty chain (`head = None`) crashes.
- **Ask:** "Write the indexes you visit for values C, A, B with nxt [None, 2, 0], head 1." · "Why must you copy nxt[i] before you change it?" · "How is this like a train where each car only knows the next car?"

## Running the tests on the answer key

Copy `lab04_solution/` with `DSA_AIEE/docs/lab04/test_lab04.py` to a scratch folder and run `python test_lab04.py`. Expected: `Score: 7/7`.

**Colab notebook:** `lab04_solution/lab04_solution.ipynb` passes 7/7 when uploaded on any Lab 04 problem page.

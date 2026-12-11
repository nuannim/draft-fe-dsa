# Lab 02 — Loops, strings, lists, tuples and dictionaries

**Goal:** use loops to repeat work, and use Python's collections (str, list, tuple, dict) to keep many values.

Like Lab 01, you will **not** use `input()`. Each problem is a **function**: it gets its values from its **parameters** and gives the answer back with **`return`**. A test file calls your functions and checks the answers.

> Before this lab: Flowchart lessons 6–8 (while, for, from problem to flowchart) and the Python guide pages (strings, lists, tuples, dictionaries, more about functions).

---

## How to work

1. Read the problem. Write down the **inputs** (parameters) and the **output** (what you return). Is the output a number, a string, a list, a tuple or a dictionary?
2. Work out 2–3 examples by hand. Write down every step you repeat: that is your loop.
3. Problems 1–2: draw the flowchart in the **Lab Flowchart** page first. Problems 3–6 use lists, dictionaries and tuples, which a flowchart cannot hold: plan the steps on paper first.
4. Write the Python. Each problem has its own file: `lab02_p1.py` for problem 1, `lab02_p2.py` for problem 2, and so on.
5. Run the tests. **On the website:** open **Lab 02 · Python** on the Roadmap, open a problem, upload your file and press **Run problem N**. **On your computer:** put your files in the same folder as `test_lab02.py`, then run:

   ```
   python test_lab02.py        # all problems you have files for
   python test_lab02.py 2      # only problem 2
   ```

6. Read every `FAIL` line. It shows the call, the expected answer and your answer. Fix and run again.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Loops (`for`, `while`) are allowed, and you need them.
- Do not use a ready-made function that does the whole job for you (for example `bin()` in problem 2). The problem says which ones.
- Do not edit `test_lab02.py`.

### What to submit

| Problem | When | Submit |
|---|---|---|
| 1, 2 | **In class** | Your flowchart as a **`.json` file** (**Save .json** on the website) **and** `lab02_p1.py`, `lab02_p2.py`. Your TA will ask you to open the `.json` and run it live. A PNG picture is optional. |
| 3, 4, 5, 6 | **Homework** | `lab02_p3.py`, `lab02_p4.py`, `lab02_p5.py`, `lab02_p6.py` |

---

## Problem 1 — Harshad Number *(in class)*

<!-- stars: 1.5 · due: 2026-12-10 16:00 -->

A **Harshad number** can be divided by the sum of its own digits with nothing left over.

- `18`: the digits add up to 1 + 8 = 9, and 18 ÷ 9 = 2 with nothing left over. **Harshad.**
- `19`: 1 + 9 = 10, and 19 ÷ 10 leaves 9. **Not Harshad.**

Return `True` or `False`. `n` is a whole number, 1 or more.

```python
def is_harshad(n):
```

| Call | Returns |
|---|---|
| `is_harshad(18)` | `True` |
| `is_harshad(19)` | `False` |
| `is_harshad(1729)` | `True` |
| `is_harshad(11)` | `False` |

<details><summary>Hint 1 — the idea</summary>

Two steps. First find the digit sum with a loop. Then check the remainder with `%`.
Careful: the loop changes the number, so keep a copy of `n` for the last step.

</details>

<details><summary>Hint 2 — the flowchart</summary>

`total = 0` and `m = n`. A while loop `m > 0`: inside it, `total = total + m % 10` and `m = m // 10`.
After the loop, a diamond `n % total == 0`: True → return `True`, False → return `False`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
total = 0
m = n
while m > 0:
    add the last digit of m to total
    remove the last digit of m
return (n divided by total leaves 0)
```

</details>

---

## Problem 2 — To Binary *(in class)*

<!-- stars: 2 · due: 2026-12-10 16:00 -->

Turn a whole number into its **binary** (base 2) digits, as a string. Do **not** use `bin()` or `format()`.

**What is binary?** We write numbers with 10 digits, 0 to 9. Binary uses only 2 digits: 0 and 1. Each place is worth **2 times** the place on its right: 1, 2, 4, 8, 16, …

<img src="fig_binary_places.svg" alt="1101 in binary: the places are worth 8, 4, 2, 1, so 1101 = 8 + 4 + 0 + 1 = 13" width="300">

**How to turn a number into binary:** divide by 2 again and again, and keep each remainder. Stop when the number is 0. Then read the remainders **from the last one to the first one** (from the bottom up).

<img src="fig_binary_divide.svg" alt="13 // 2 = 6 remainder 1, 6 // 2 = 3 remainder 0, 3 // 2 = 1 remainder 1, 1 // 2 = 0 remainder 1. Read up: 1101" width="300">

`n` is 0 or more. `to_binary(0)` is `"0"`.

```python
def to_binary(n):
```

| Call | Returns |
|---|---|
| `to_binary(6)` | `"110"` |
| `to_binary(10)` | `"1010"` |
| `to_binary(1)` | `"1"` |
| `to_binary(0)` | `"0"` |

<details><summary>Hint 1 — the idea</summary>

Look at what `%` and `//` do to a binary number:

- `n % 2` is the **last** binary digit. 13 is `1101`, and `13 % 2` is `1`.
- `n // 2` **removes** the last digit. `13 // 2` is `6`, and 6 is `110`.

So: take the last digit, remove it, and do it again until `n` is 0. You get the digits from right to left, so put each new digit in **front** of the others: `bits = str(n % 2) + bits`.

</details>

<details><summary>Hint 2 — the flowchart</summary>

A diamond `n == 0` first: True → return `"0"`.
Then `bits = ""` and a while loop `n > 0`: inside it, `bits = str(n % 2) + bits` and `n = n // 2`. After the loop, return `bits`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
if n is 0: return "0"
bits = ""
while n > 0:
    put the remainder of n ÷ 2 in front of bits
    n = n // 2
return bits
```

</details>

---

## Problem 3 — FizzBuzz List *(homework)*

<!-- stars: 2 · due: 2026-12-17 23:59 -->

Return a **list** of strings for the numbers 1, 2, …, n:

- a number that can be divided by 3 **and** by 5 → `"FizzBuzz"`
- a number that can be divided by 3 → `"Fizz"`
- a number that can be divided by 5 → `"Buzz"`
- any other number → the number as a string, for example `"7"`

`n` is 0 or more. `fizzbuzz(0)` is the empty list `[]`.

```python
def fizzbuzz(n):
```

| Call | Returns |
|---|---|
| `fizzbuzz(5)` | `["1", "2", "Fizz", "4", "Buzz"]` |
| `fizzbuzz(1)` | `["1"]` |
| `fizzbuzz(0)` | `[]` |

`fizzbuzz(15)` ends with `"13", "14", "FizzBuzz"`.

<details><summary>Hint 1 — the idea</summary>

Start with an empty list. Go over 1 to n. For each number, find the right string, and `append` it.

</details>

<details><summary>Hint 2 — the steps</summary>

`result = []`. A for loop over `range(1, n + 1)`. Inside: diamonds in this order: `i % 15 == 0`? → `i % 3 == 0`? → `i % 5 == 0`? → else. Each path appends one string.
Why check 15 first? Because 15 can also be divided by 3, so the `"Fizz"` diamond would catch it.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
result = empty list
for i from 1 to n:
    if i can be divided by 3 and by 5: add "FizzBuzz"
    else if i can be divided by 3: add "Fizz"
    else if i can be divided by 5: add "Buzz"
    else: add str(i)
return result
```

</details>

---

## Problem 4 — Letter Count *(homework)*

<!-- stars: 2.5 · due: 2026-12-17 23:59 -->

Return a **dictionary**: each character of `word` is a key, and its value is how many times the character appears.

```python
def letter_count(word):
```

| Call | Returns |
|---|---|
| `letter_count("banana")` | `{"b": 1, "a": 3, "n": 2}` |
| `letter_count("aaa")` | `{"a": 3}` |
| `letter_count("")` | `{}` |

The order of the keys does not matter: `{"a": 3, "b": 1, "n": 2}` is the same dictionary.

<details><summary>Hint 1 — the idea</summary>

Start with an empty dictionary. Go over the characters. If a character is already a key, add 1 to its value. If not, add it with the value 1.

</details>

<details><summary>Hint 2 — the steps</summary>

`counts = {}`. A for loop `ch` over `word`. Inside: a diamond `ch in counts`: True → `counts[ch] = counts[ch] + 1`, False → `counts[ch] = 1`. After the loop, return `counts`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
counts = empty dictionary
for each character ch in word:
    if ch is a key of counts: add 1 to counts[ch]
    else: counts[ch] = 1
return counts
```

A shorter way: `counts[ch] = counts.get(ch, 0) + 1`.

</details>

---

## Problem 5 — Rotate a List *(homework)*

<!-- stars: 3 · due: 2026-12-17 23:59 -->

Move every item of `nums` **k places to the right**. An item that falls off the end comes back at the start, like seats around a round table.

`rotate([1, 2, 3, 4, 5], 2)` is `[4, 5, 1, 2, 3]`.

Return a **new** list and do not change `nums`. `k` is 0 or more, and it can be bigger than the length of the list. An empty list gives an empty list.

```python
def rotate(nums, k):
```

| Call | Returns |
|---|---|
| `rotate([1, 2, 3, 4, 5], 2)` | `[4, 5, 1, 2, 3]` |
| `rotate([1, 2, 3, 4, 5], 0)` | `[1, 2, 3, 4, 5]` |
| `rotate([1, 2, 3, 4, 5], 7)` | `[4, 5, 1, 2, 3]` |
| `rotate([], 3)` | `[]` |

<details><summary>Hint 1 — the idea</summary>

The item at index `i` goes to index `(i + k) % n`, where `n` is the length. `%` makes the index wrap around to the start. This is the same idea as a **circular queue**.

</details>

<details><summary>Hint 2 — the steps</summary>

`n = len(nums)`. If `n == 0`, return `[]`.
Make a list of n zeros: `result = [0] * n`. A for loop `i` over `range(n)`: inside, `result[(i + k) % n] = nums[i]`. Return `result`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
n = length of nums
if n is 0: return []
result = a list of n zeros
for i from 0 to n - 1:
    result[(i + k) % n] = nums[i]
return result
```

Another way: with `k = k % n`, the answer is `nums[n - k:] + nums[:n - k]`.

</details>

---

## Problem 6 — Top Word *(homework)*

<!-- stars: 3.5 · due: 2026-12-17 23:59 -->

`text` has words in small letters, with one space between them. Return a **tuple** `(word, count)`: the word that appears the most, and how many times.

If two words appear the same number of times, return the one that appears **first** in the text. `text` always has at least one word.

```python
def top_word(text):
```

| Call | Returns |
|---|---|
| `top_word("the cat and the hat")` | `("the", 2)` |
| `top_word("to be or not to be")` | `("to", 2)` |
| `top_word("hello")` | `("hello", 1)` |

In `"to be or not to be"`, both `"to"` and `"be"` appear 2 times. `"to"` comes first, so the answer is `("to", 2)`.

<details><summary>Hint 1 — the idea</summary>

Two loops. The first loop counts every word in a dictionary (like problem 4, but with `text.split()`). The second loop finds the biggest count.

</details>

<details><summary>Hint 2 — the steps</summary>

Loop 1: `for w in words:` count into `counts`.
Loop 2: `best = words[0]`. `for w in words:` a diamond `counts[w] > counts[best]` → `best = w`.
Going over `words` (not over the dictionary) in loop 2, and using `>` (not `>=`), keeps the first word when there is a tie.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
words = text.split()
counts = empty dictionary
for each w in words: add 1 to counts[w]
best = the first word
for each w in words:
    if counts[w] > counts[best]: best = w
return (best, counts[best])
```

</details>

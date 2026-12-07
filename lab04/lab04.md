# Lab 04 — Classes and objects

**Goal:** write your own classes, and build the first data structures of the course: a stack, a circular queue and a hash table.

Like the other labs, you will **not** use `input()`. Each problem is a **class**. The test file makes objects from your class, calls the methods, and checks what they `return`.

> Before this lab: the Python guide pages of Module 4 (classes and objects, methods, objects that hold a list, inheritance).

---

## How to work

1. Read the problem. Write down the **attributes** (what each object remembers, set in `__init__`) and the **methods** (what each one returns).
2. Work out an example by hand: make an object, call the methods one by one, and write down what each returns.
3. Write the Python. Each problem has its own file: `lab04_p1.py` for problem 1, and so on.
4. Run the tests. **On the website:** open **Lab 04 · Python** on the Roadmap, open a problem, upload your file and press **Run problem N**. **On your computer:** put your files in the same folder as `test_lab04.py`, then run:

   ```
   python test_lab04.py        # all problems you have files for
   python test_lab04.py 4      # only problem 4
   ```

5. A `FAIL` line shows every step of the test, then what went wrong: `s = Stack(); s.push(3); s.pop() -> expected 3, got None`.

### Rules

- No `input()`. No `print()` for the answer — use `return`.
- Every method has `self` as its first parameter.
- Keep the class name and the method names exactly as written.
- Do not edit `test_lab04.py`.

### What to submit

| Problem | When | Submit |
|---|---|---|
| 1, 2 | **In class** | `lab04_p1.py`, `lab04_p2.py` |
| 3, 4, 5, 6 | **Homework** | `lab04_p3.py`, `lab04_p4.py`, `lab04_p5.py`, `lab04_p6.py` |

---

## Problem 1 — Rectangle *(in class)*

<!-- stars: 1.5 · due: 2027-01-07 16:00 -->

A rectangle remembers its `width` and `height`.

```python
class Rectangle:
    def __init__(self, width, height):
```

| Method | Returns |
|---|---|
| `area()` | width × height |
| `perimeter()` | 2 × (width + height) |
| `is_square()` | `True` if width and height are the same |

The attributes must be called `self.width` and `self.height`.

```python
r = Rectangle(3, 4)
r.area()        # 12
r.perimeter()   # 14
r.is_square()   # False
```

<details><summary>Hint 1 — the idea</summary>

`__init__` stores the two numbers on the object. Each method reads them back with `self.`.

</details>

<details><summary>Hint 2 — the steps</summary>

In `__init__`: `self.width = width` and `self.height = height`. In `area`: `return self.width * self.height`. The other two are the same idea.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
__init__(self, width, height): remember width and height
area(self):      return width * height
perimeter(self): return 2 * (width + height)
is_square(self): return width == height
```

</details>

---

## Problem 2 — Bank Account *(in class)*

<!-- stars: 2 · due: 2027-01-07 16:00 -->

A bank account has an `owner` (a name) and a balance that starts at 0.

```python
class BankAccount:
    def __init__(self, owner):
```

| Method | What it does | Returns |
|---|---|---|
| `deposit(amount)` | adds `amount` to the balance | the new balance |
| `withdraw(amount)` | takes `amount` out, **only if** the balance is big enough | `True` if it worked, `False` if not (then nothing changes) |
| `get_balance()` | — | the balance |

The owner must be in `self.owner`.

```python
a = BankAccount("Ann")
a.deposit(100)      # 100
a.withdraw(130)     # False (not enough money)
a.withdraw(30)      # True
a.get_balance()     # 70
```

<details><summary>Hint 1 — the idea</summary>

The object must remember two things: the owner and the balance. Every method changes or reads `self.balance`.

</details>

<details><summary>Hint 2 — the steps</summary>

`__init__`: `self.owner = owner` and `self.balance = 0`. `withdraw`: if `amount > self.balance`, return `False` at once. Else take it out and return `True`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
deposit(amount):  balance = balance + amount; return balance
withdraw(amount): if amount > balance: return False
                  balance = balance - amount; return True
get_balance():    return balance
```

</details>

---

## Problem 3 — Clock *(homework)*

<!-- stars: 2.5 · due: 2027-01-14 23:59 -->

A 24-hour clock remembers an hour (0–23) and a minute (0–59).

```python
class Clock:
    def __init__(self, hour, minute):
```

| Method | What it does | Returns |
|---|---|---|
| `tick(minutes)` | moves the clock forward by `minutes` (can be more than 60, even more than a day) | nothing |
| `show()` | — | the time as a string `"HH:MM"`, always 2 digits each: `"09:05"` |

```python
c = Clock(23, 50)
c.tick(15)
c.show()      # "00:05"
```

After 23:59 comes 00:00. This is the `%` you used for the clock in Module 1.

<details><summary>Hint 1 — the idea</summary>

Turn the time into minutes since 00:00, add, then turn it back: hours with `//` and `%`, minutes with `%`.

</details>

<details><summary>Hint 2 — the steps</summary>

`total = self.hour * 60 + self.minute + minutes` · `self.hour = (total // 60) % 24` · `self.minute = total % 60`. In `show`, add a `"0"` in front of a number with one digit.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
tick(minutes):
    total = hour * 60 + minute + minutes
    hour = (total // 60) % 24
    minute = total % 60
show():
    h = str(hour), m = str(minute)
    if h has 1 character: h = "0" + h   (the same for m)
    return h + ":" + m
```

</details>

---

## Problem 4 — Stack *(homework)*

<!-- stars: 2.5 · due: 2027-01-14 23:59 -->

A **stack** is like a pile of plates: you add on top and take from the top. The last item in is the first item out.

Keep the items in a list inside the object. The top of the stack is the **end** of the list.

```python
class Stack:
    def __init__(self):
```

| Method | What it does | Returns |
|---|---|---|
| `push(item)` | puts `item` on top | nothing |
| `pop()` | takes the top item off | that item, or `None` if the stack is empty |
| `peek()` | looks at the top item (does not take it) | that item, or `None` if empty |
| `is_empty()` | — | `True` or `False` |
| `size()` | — | how many items |

```python
s = Stack()
s.push(3)
s.push(5)
s.pop()       # 5
s.peek()      # 3
s.size()      # 1
```

<details><summary>Hint 1 — the idea</summary>

`__init__` makes an empty list: `self.items = []`. A list already has `append` and `pop()` for the end.

</details>

<details><summary>Hint 2 — the steps</summary>

`push`: `self.items.append(item)`. `pop`: if empty return `None`, else `return self.items.pop()`. `peek`: `self.items[-1]`. `size`: `len(self.items)`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
__init__():   items = empty list
push(item):   add item to the end of items
pop():        if items is empty: return None
              remove the last item and return it
peek():       if empty: return None, else return the last item
is_empty():   return len(items) == 0
size():       return len(items)
```

</details>

---

## Problem 5 — Circular Queue *(homework)*

<!-- stars: 3.5 · due: 2027-01-14 23:59 -->

A **queue** is a line at a shop: the first item in is the first item out. A **circular queue** keeps the items in a **fixed** list of `capacity` places, and wraps around to index 0 when it reaches the end, with `%`.

Do **not** use `append`, `insert` or `pop(0)`. Make the list once in `__init__` (`[None] * capacity`) and keep two numbers: `head` (the index of the first item) and `count` (how many items).

```python
class CircularQueue:
    def __init__(self, capacity):
```

| Method | What it does | Returns |
|---|---|---|
| `enqueue(item)` | adds `item` at the back | `True`, or `False` if the queue is full (then nothing changes) |
| `dequeue()` | takes the item at the front | that item, or `None` if empty |
| `is_empty()`, `is_full()` | — | `True` or `False` |
| `size()` | — | how many items |

```python
q = CircularQueue(3)
q.enqueue(1); q.enqueue(2); q.enqueue(3)
q.enqueue(4)     # False (full)
q.dequeue()      # 1
q.enqueue(4)     # True: it goes into index 0 again
```

<details><summary>Hint 1 — the idea</summary>

The back of the queue is `count` places after `head`. Wrap it with `% capacity`. When you take the front item, move `head` one place forward, again with `%`.

</details>

<details><summary>Hint 2 — the steps</summary>

`enqueue`: if full return `False` · `tail = (self.head + self.count) % self.capacity` · `self.items[tail] = item` · `self.count += 1` · return `True`.
`dequeue`: if empty return `None` · `item = self.items[self.head]` · `self.head = (self.head + 1) % self.capacity` · `self.count -= 1` · return `item`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
__init__(capacity): items = [None] * capacity, head = 0, count = 0
enqueue(item): if count == capacity: return False
               items[(head + count) % capacity] = item
               count = count + 1; return True
dequeue():     if count == 0: return None
               item = items[head]
               head = (head + 1) % capacity
               count = count - 1; return item
```

</details>

---

## Problem 6 — Hash Table *(homework)*

<!-- stars: 4 · due: 2027-01-14 23:59 -->

A **hash table** finds a value by its key in about one step, like a dictionary. It has `size` **buckets** (a list of lists). The key (a whole number) goes into bucket `key % size`. Two keys can land in the same bucket (for example 3 and 13 when size is 10), so each bucket is a **list** of `[key, value]` pairs.

Do **not** use a Python dictionary in this problem.

```python
class HashTable:
    def __init__(self, size):
```

| Method | What it does | Returns |
|---|---|---|
| `bucket_of(key)` | — | `key % size` |
| `put(key, value)` | stores the pair; if `key` is there already, changes its value | nothing |
| `get(key)` | — | the value, or `None` if the key is not there |
| `count()` | — | how many keys are stored |

```python
h = HashTable(10)
h.put(3, "cat")
h.put(13, "dog")      # the same bucket as 3
h.get(13)             # "dog"
h.get(23)             # None
h.count()             # 2
```

<details><summary>Hint 1 — the idea</summary>

`put` and `get` only look in **one** bucket: `self.buckets[self.bucket_of(key)]`. Inside that bucket, go over the pairs and compare the keys.

</details>

<details><summary>Hint 2 — the steps</summary>

`__init__`: `self.buckets = []` then `size` times `self.buckets.append([])`. `put`: in the bucket, if a pair has this key, change `pair[1]` and return; else append `[key, value]`. `get`: the same loop, return `pair[1]`; after the loop return `None`.

</details>

<details><summary>Hint 3 — pseudo-code</summary>

```
put(key, value):
    bucket = buckets[key % size]
    for each pair in bucket:
        if pair[0] == key: pair[1] = value; return
    add [key, value] to bucket
get(key):
    for each pair in buckets[key % size]:
        if pair[0] == key: return pair[1]
    return None
count(): add up the length of every bucket
```

Careful: `[[]] * size` makes **one** list shared by every bucket. Use a loop with `append([])`.

</details>

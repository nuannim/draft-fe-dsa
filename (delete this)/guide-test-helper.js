// Scratch test helper for the Python guide (not part of the site). Loaded with eval(await (await fetch(...)).text()).
window.SOL = {
'py-strings:t1': 'def first_last(s):\n    return s[0] + s[-1]\n',
'py-strings:t2': 'def count_vowels(s):\n    count = 0\n    for ch in s:\n        if ch in "aeiou":\n            count += 1\n    return count\n',
'py-strings:t3': 'def is_palindrome(s):\n    return s == s[::-1]\n',
'py-lists:t1': 'def total(nums):\n    result = 0\n    for n in nums:\n        result += n\n    return result\n',
'py-lists:t2': 'def evens(nums):\n    result = []\n    for n in nums:\n        if n % 2 == 0:\n            result.append(n)\n    return result\n',
'py-lists:t3': 'def max_index(nums):\n    best = 0\n    for i in range(len(nums)):\n        if nums[i] > nums[best]:\n            best = i\n    return best\n',
'py-tuples:t1': 'def swap_pair(p):\n    a, b = p\n    return (b, a)\n',
'py-tuples:t2': 'def add_points(p, q):\n    return (p[0] + q[0], p[1] + q[1])\n',
'py-dicts:t1': 'def lookup(book, name):\n    return book.get(name, "unknown")\n',
'py-dicts:t2': 'def count_words(text):\n    counts = {}\n    for word in text.split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n',
'py-functions:t1': 'def min_max(nums):\n    lo = nums[0]\n    hi = nums[0]\n    for n in nums:\n        if n < lo:\n            lo = n\n        if n > hi:\n            hi = n\n    return lo, hi\n',
'py-functions:t2': 'def stats(nums, places=2):\n    total = sum(nums)\n    avg = round(total / len(nums), places)\n    return total, avg\n',
'py-plots:t1': 'import matplotlib.pyplot as plt\n\ndef table(n):\n    xs = []\n    ys = []\n    for x in range(1, n + 1):\n        xs.append(x)\n        ys.append(2 * x)\n    return xs, ys\n\nxs, ys = table(10)\nplt.plot(xs, ys, "o")\nplt.show()\n',
'py-steps:t1': 'def count_triples(n):\n    steps = 0\n    for i in range(n):\n        for j in range(n):\n            for k in range(n):\n                steps += 1\n    return steps\n',
'py-timeit:t1': 'import timeit\n\ndef time_sum(n):\n    nums = list(range(n))\n    return timeit.timeit(lambda: sum(nums), number=10) / 10\n',
'py-classes:t1': 'class Student:\n    def __init__(self, name, year):\n        self.name = name\n        self.year = year\n',
'py-methods:t1': 'class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count += 1\n\n    def reset(self):\n        self.count = 0\n\n    def value(self):\n        return self.count\n',
'py-objlists:t1': 'class Playlist:\n    def __init__(self):\n        self.items = []\n\n    def add(self, song):\n        self.items.append(song)\n\n    def remove(self, song):\n        if song in self.items:\n            self.items.remove(song)\n            return True\n        return False\n\n    def songs(self):\n        return self.items\n',
'py-inherit:t1': 'class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\nclass Square(Rectangle):\n    def __init__(self, side):\n        super().__init__(side, side)\n',
};
window.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// One exercise: run the starter (should not pass), then the solution (should pass).
window.guideOne = async (pageId, i) => {
  const pg = PAGES.find((p) => p.id === pageId);
  const tries = pg.blocks.filter((b) => b.type === 'try');
  const b = tries[i];
  const c = [...document.querySelectorAll('.card')].filter((x) => x.querySelector('.code textarea') && x.querySelector('.res'))[i];
  const ta = c.querySelector('textarea'), res = c.querySelector('.res');
  const k = pageId + ':' + b.key;
  const runRead = async () => {
    if (res) res.innerHTML = '';
    c.querySelector('[data-run]').click();
    for (let t = 0; t < 70; t++) {
      await sleep(400);
      const txt = res ? res.innerText : '';
      if (/checks pass|Fix the error/.test(txt)) return txt.split('\n').filter((x) => /checks pass|Fix/.test(x)).pop();
    }
    return 'NO RESULT';
  };
  const stub = await runRead();
  ta.value = SOL[k]; ta.dispatchEvent(new Event('input'));
  const sol = await runRead();
  return { k, stub, sol, tag: c.querySelector('.tag').textContent };
};
// Background job: window.__job fills up; poll it.
window.guideJob = (pages) => {
  window.__job = { done: false, res: [], cur: '' };
  (async () => {
    try {
      for (const pageId of pages) {
        window.__job.cur = pageId;
        location.hash = '#' + pageId;
        await sleep(1200);
        const n = PAGES.find((p) => p.id === pageId).blocks.filter((b) => b.type === 'try').length;
        for (let i = 0; i < n; i++) window.__job.res.push(await guideOne(pageId, i));
      }
    } catch (e) { window.__job.err = String(e); }
    window.__job.done = true;
  })();
};

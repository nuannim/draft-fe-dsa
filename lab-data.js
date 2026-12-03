// Built by tools/build_lab_data.py from lab*/ - do not edit by hand.
window.LAB_DATA = {
 "labs": {
  "lab01": {
   "id": "lab01",
   "title": "Lab 01 — Functions and if / else",
   "intro": "<p><b>Goal:<\/b> turn a problem into a flowchart, then turn the flowchart into a Python function.<\/p>\n<p>You will <b>not<\/b> use <code>input()<\/code> in this lab. Each problem is a <b>function<\/b>. It gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>New to flowcharts? Read lessons 1–4 in the <b>Flowchart Lab<\/b> website first (<code>flowchart-web/index.html<\/code>). Lesson 6 shows what to do when you are stuck.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<ol><li>Read the problem. Write down the <b>inputs<\/b> (parameters) and the <b>output<\/b> (what you return).<\/li><li>Work out 2–3 examples by hand.<\/li><li>Draw the flowchart in the <b>Sandbox<\/b> of the Flowchart Lab website. Run it with the examples.<\/li><li>Translate the flowchart into Python, one block at a time. Each problem has its own file: <code>lab01_p1.py<\/code> for problem 1, <code>lab01_p2.py<\/code> for problem 2, and so on.<\/li><li><p>Run the tests:<\/p>\n<pre><code>python test_lab01.py        # all problems you have files for\npython test_lab01.py 2      # only problem 2<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix and run again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>No loops (<code>for<\/code>, <code>while<\/code>). <code>if<\/code> / <code>elif<\/code> / <code>else<\/code> is enough for every problem here.<\/li><li>Do not edit <code>test_lab01.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>When<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1, 2<\/td><td><b>In class<\/b><\/td><td>Flowchart PNG from the Sandbox (type your student ID first) <b>and<\/b> <code>lab01_p1.py<\/code>, <code>lab01_p2.py<\/code><\/td><\/tr><tr><td>3, 4, 5, 6<\/td><td><b>Homework<\/b><\/td><td><code>lab01_p3.py<\/code>, <code>lab01_p4.py<\/code>, <code>lab01_p5.py<\/code>, <code>lab01_p6.py<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>Name the PNG files <code>p1_&lt;studentID&gt;.png<\/code> and <code>p2_&lt;studentID&gt;.png<\/code>.<\/p>",
   "problems": [
    {
     "num": 1,
     "title": "Letter Grade",
     "when": "in class",
     "stars": 1.0,
     "due": "2026-12-10 12:00",
     "fn": "grade",
     "params": [
      "score"
     ],
     "html": "<p>Your teacher gives a score from 0 to 100. Turn it into a letter grade.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Score<\/th><th>Grade<\/th><\/tr><\/thead><tbody><tr><td>80 – 100<\/td><td><code>\"A\"<\/code><\/td><\/tr><tr><td>75 – less than 80<\/td><td><code>\"B+\"<\/code><\/td><\/tr><tr><td>70 – less than 75<\/td><td><code>\"B\"<\/code><\/td><\/tr><tr><td>65 – less than 70<\/td><td><code>\"C+\"<\/code><\/td><\/tr><tr><td>60 – less than 65<\/td><td><code>\"C\"<\/code><\/td><\/tr><tr><td>55 – less than 60<\/td><td><code>\"D+\"<\/code><\/td><\/tr><tr><td>50 – less than 55<\/td><td><code>\"D\"<\/code><\/td><\/tr><tr><td>less than 50<\/td><td><code>\"F\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>A score below 0 or above 100 is a mistake. Return <code>\"ERR\"<\/code>.<\/p>\n<pre><code class=\"lang-python\">def grade(score):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>grade(85)<\/code><\/td><td><code>\"A\"<\/code><\/td><\/tr><tr><td><code>grade(79.5)<\/code><\/td><td><code>\"B+\"<\/code><\/td><\/tr><tr><td><code>grade(50)<\/code><\/td><td><code>\"D\"<\/code><\/td><\/tr><tr><td><code>grade(120)<\/code><\/td><td><code>\"ERR\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><b>Note:<\/b> the score can be a decimal number such as <code>79.5<\/code>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>You only need to ask \"is the score at least ...?\" from the top grade down. The first \"yes\" is the answer.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>First diamond: is the score outside 0–100? If yes, return <code>\"ERR\"<\/code>.<br>Then a chain of diamonds on the False side: <code>score &gt;= 80<\/code>? → <code>\"A\"<\/code>. Otherwise <code>score &gt;= 75<\/code>? → <code>\"B+\"<\/code>. ... The last False is <code>\"F\"<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>if score is below 0 or above 100: return \"ERR\"\nelse if score &gt;= 80: return \"A\"\nelse if score &gt;= 75: return \"B+\"\n...\nelse: return \"F\"<\/code><\/pre>\n<p>In Python, \"else if\" is written <code>elif<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "100"
       ],
       "expect": "'A'"
      },
      {
       "args": [
        "80"
       ],
       "expect": "'A'"
      },
      {
       "args": [
        "79.5"
       ],
       "expect": "'B+'"
      },
      {
       "args": [
        "75"
       ],
       "expect": "'B+'"
      },
      {
       "args": [
        "74"
       ],
       "expect": "'B'"
      },
      {
       "args": [
        "65"
       ],
       "expect": "'C+'"
      },
      {
       "args": [
        "60"
       ],
       "expect": "'C'"
      },
      {
       "args": [
        "55"
       ],
       "expect": "'D+'"
      },
      {
       "args": [
        "50"
       ],
       "expect": "'D'"
      },
      {
       "args": [
        "49.9"
       ],
       "expect": "'F'"
      },
      {
       "args": [
        "0"
       ],
       "expect": "'F'"
      },
      {
       "args": [
        "-1"
       ],
       "expect": "'ERR'"
      },
      {
       "args": [
        "101"
       ],
       "expect": "'ERR'"
      }
     ]
    },
    {
     "num": 2,
     "title": "Quadrant",
     "when": "in class",
     "stars": 1.5,
     "due": "2026-12-10 12:00",
     "fn": "quadrant",
     "params": [
      "x",
      "y"
     ],
     "html": "<p>A point <code>(x, y)<\/code> is on a graph. Tell where it is.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Where<\/th><th>Return<\/th><\/tr><\/thead><tbody><tr><td>x &gt; 0 and y &gt; 0<\/td><td><code>\"Q1\"<\/code><\/td><\/tr><tr><td>x &lt; 0 and y &gt; 0<\/td><td><code>\"Q2\"<\/code><\/td><\/tr><tr><td>x &lt; 0 and y &lt; 0<\/td><td><code>\"Q3\"<\/code><\/td><\/tr><tr><td>x &gt; 0 and y &lt; 0<\/td><td><code>\"Q4\"<\/code><\/td><\/tr><tr><td>on the x-axis (y is 0), not the origin<\/td><td><code>\"X\"<\/code><\/td><\/tr><tr><td>on the y-axis (x is 0), not the origin<\/td><td><code>\"Y\"<\/code><\/td><\/tr><tr><td>the origin (0, 0)<\/td><td><code>\"O\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">def quadrant(x, y):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>quadrant(3, 4)<\/code><\/td><td><code>\"Q1\"<\/code><\/td><\/tr><tr><td><code>quadrant(-3, -4)<\/code><\/td><td><code>\"Q3\"<\/code><\/td><\/tr><tr><td><code>quadrant(5, 0)<\/code><\/td><td><code>\"X\"<\/code><\/td><\/tr><tr><td><code>quadrant(0, 0)<\/code><\/td><td><code>\"O\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The special points (on an axis or at the origin) are easy to forget. Check them <b>first<\/b>, then the four quadrants.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Order of the diamonds: <code>x == 0 and y == 0<\/code>? → <code>x == 0<\/code>? → <code>y == 0<\/code>? → then the quadrants.<br>Why this order? <code>(0, 0)<\/code> has <code>x == 0<\/code> too, so the origin must be checked before the y-axis.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>if x is 0 and y is 0: return \"O\"\nelse if x is 0: return \"Y\"\nelse if y is 0: return \"X\"\nelse if x &gt; 0 and y &gt; 0: return \"Q1\"\n...<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "3",
        "4"
       ],
       "expect": "'Q1'"
      },
      {
       "args": [
        "-3",
        "4"
       ],
       "expect": "'Q2'"
      },
      {
       "args": [
        "-3",
        "-4"
       ],
       "expect": "'Q3'"
      },
      {
       "args": [
        "3",
        "-4"
       ],
       "expect": "'Q4'"
      },
      {
       "args": [
        "5",
        "0"
       ],
       "expect": "'X'"
      },
      {
       "args": [
        "-5",
        "0"
       ],
       "expect": "'X'"
      },
      {
       "args": [
        "0",
        "7"
       ],
       "expect": "'Y'"
      },
      {
       "args": [
        "0",
        "0"
       ],
       "expect": "'O'"
      },
      {
       "args": [
        "0.5",
        "-0.5"
       ],
       "expect": "'Q4'"
      }
     ]
    },
    {
     "num": 3,
     "title": "Point in Circle",
     "when": "homework",
     "stars": 2.0,
     "due": "2026-12-17 23:59",
     "fn": "in_circle",
     "params": [
      "x",
      "y",
      "cx",
      "cy",
      "r"
     ],
     "html": "<p>A circle has its center at <code>(cx, cy)<\/code> and radius <code>r<\/code>. Is the point <code>(x, y)<\/code> inside the circle or on its edge?<\/p>\n<pre><code class=\"lang-python\">def in_circle(x, y, cx, cy, r):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>in_circle(3, 4, 0, 0, 5)<\/code><\/td><td><code>True<\/code> (on the edge)<\/td><\/tr><tr><td><code>in_circle(1, 1, 0, 0, 1)<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>in_circle(5, 5, 4, 4, 2)<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><b>Note:<\/b> return the bool <code>True<\/code> / <code>False<\/code>, not the strings <code>\"True\"<\/code> / <code>\"False\"<\/code>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The point is inside when its <b>distance<\/b> to the center is at most <code>r<\/code>. Distance = √((x − cx)² + (y − cy)²).<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Two Assign blocks: <code>dx = x - cx<\/code>, <code>dy = y - cy<\/code>. One diamond: <code>dx * dx + dy * dy &lt;= r * r<\/code>. Comparing the squares means you do not need a square root.<\/p>\n<\/details>\n<details><summary>Hint 3 — shorter Python<\/summary>\n<p>A comparison already gives <code>True<\/code> or <code>False<\/code>. You can <code>return<\/code> it directly:<\/p>\n<pre><code>return &lt;your comparison&gt;<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "0",
        "0",
        "0",
        "0",
        "1"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1",
        "0",
        "0",
        "0",
        "1"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1",
        "1",
        "0",
        "0",
        "1"
       ],
       "expect": "False"
      },
      {
       "args": [
        "3",
        "4",
        "0",
        "0",
        "5"
       ],
       "expect": "True"
      },
      {
       "args": [
        "3",
        "4",
        "0",
        "0",
        "4.99"
       ],
       "expect": "False"
      },
      {
       "args": [
        "5",
        "5",
        "4",
        "4",
        "2"
       ],
       "expect": "True"
      },
      {
       "args": [
        "-2",
        "1",
        "1",
        "1",
        "3"
       ],
       "expect": "True"
      },
      {
       "args": [
        "10",
        "10",
        "0",
        "0",
        "14"
       ],
       "expect": "False"
      }
     ]
    },
    {
     "num": 4,
     "title": "Heron's Formula",
     "when": "homework",
     "stars": 2.5,
     "due": "2026-12-17 23:59",
     "fn": "heron",
     "params": [
      "a",
      "b",
      "c"
     ],
     "html": "<p>You know the three sides <code>a<\/code>, <code>b<\/code>, <code>c<\/code> of a triangle. Heron's formula gives the area:<\/p>\n<pre><code>s = (a + b + c) / 2\narea = √( s × (s − a) × (s − b) × (s − c) )<\/code><\/pre>\n<p>Return the area <b>rounded to 2 decimal places<\/b>. If the three sides cannot make a triangle, return <code>-1<\/code>.<\/p>\n<p>Three sides make a triangle only when every side is more than 0 <b>and<\/b> any two sides added together are longer than the third side.<\/p>\n<pre><code class=\"lang-python\">def heron(a, b, c):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>heron(3, 4, 5)<\/code><\/td><td><code>6.0<\/code><\/td><\/tr><tr><td><code>heron(7, 8, 9)<\/code><\/td><td><code>26.83<\/code><\/td><\/tr><tr><td><code>heron(1, 2, 3)<\/code><\/td><td><code>-1<\/code> (1 + 2 is not longer than 3)<\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Check first, calculate after. If you calculate first, a bad triangle can give an error or a strange number.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Diamond 1: any side <code>&lt;= 0<\/code>? → return <code>-1<\/code>.<br>Diamond 2: <code>a + b &lt;= c or a + c &lt;= b or b + c &lt;= a<\/code>? → return <code>-1<\/code>.<br>Then Assign <code>s<\/code>, Assign <code>area<\/code>, Return <code>round(area, 2)<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — Python tools<\/summary>\n<p>Square root without importing anything: <code>x ** 0.5<\/code>.<br>Rounding: <code>round(10.8253, 2)<\/code> gives <code>10.83<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "3",
        "4",
        "5"
       ],
       "expect": "6.0"
      },
      {
       "args": [
        "5",
        "5",
        "5"
       ],
       "expect": "10.83"
      },
      {
       "args": [
        "7",
        "8",
        "9"
       ],
       "expect": "26.83"
      },
      {
       "args": [
        "2.5",
        "2.5",
        "4"
       ],
       "expect": "3.0"
      },
      {
       "args": [
        "1",
        "2",
        "3"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "1",
        "1",
        "5"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "0",
        "4",
        "5"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "-3",
        "4",
        "5"
       ],
       "expect": "-1"
      }
     ]
    },
    {
     "num": 5,
     "title": "Which Century?",
     "when": "homework",
     "stars": 3.0,
     "due": "2026-12-17 23:59",
     "fn": "century",
     "params": [
      "year",
      "era"
     ],
     "html": "<p>Return the century of a year as an <code>int<\/code>. The 21st century is the years 2001 to 2100 AD, so 2000 AD is still in the 20th century.<\/p>\n<p>The year can be in two eras:<\/p>\n<ul><li><code>\"AD\"<\/code> — Christian Era (ค.ศ.)<\/li><li><code>\"BE\"<\/code> — Buddhist Era (พ.ศ.). BE = AD + 543.<\/li><\/ul>\n<p>If <code>era<\/code> is not <code>\"AD\"<\/code> or <code>\"BE\"<\/code>, or the year is before 1 AD, return <code>-1<\/code>.<\/p>\n<pre><code class=\"lang-python\">def century(year, era):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>century(2024, \"AD\")<\/code><\/td><td><code>21<\/code><\/td><\/tr><tr><td><code>century(2000, \"AD\")<\/code><\/td><td><code>20<\/code><\/td><\/tr><tr><td><code>century(2567, \"BE\")<\/code><\/td><td><code>21<\/code> (2567 BE = 2024 AD)<\/td><\/tr><tr><td><code>century(2024, \"CE\")<\/code><\/td><td><code>-1<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Do it in two steps. Step 1: turn the year into AD. Step 2: work out the century of an AD year.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Diamond on <code>era<\/code>: <code>\"AD\"<\/code> → <code>ad = year<\/code>; <code>\"BE\"<\/code> → <code>ad = year - 543<\/code>; anything else → return <code>-1<\/code>.<br>Then a diamond <code>ad &lt; 1<\/code> → return <code>-1<\/code>. Then work out the century.<\/p>\n<\/details>\n<details><summary>Hint 3 — the century<\/summary>\n<p>Try these by hand: 1 → 1, 100 → 1, 101 → 2, 2000 → 20, 2001 → 21.<br><code>(ad - 1) // 100<\/code> gives 0 for years 1–100, 1 for years 101–200, ... What do you add to get the century?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "2024",
        "'AD'"
       ],
       "expect": "21"
      },
      {
       "args": [
        "2000",
        "'AD'"
       ],
       "expect": "20"
      },
      {
       "args": [
        "2001",
        "'AD'"
       ],
       "expect": "21"
      },
      {
       "args": [
        "1",
        "'AD'"
       ],
       "expect": "1"
      },
      {
       "args": [
        "100",
        "'AD'"
       ],
       "expect": "1"
      },
      {
       "args": [
        "101",
        "'AD'"
       ],
       "expect": "2"
      },
      {
       "args": [
        "2567",
        "'BE'"
       ],
       "expect": "21"
      },
      {
       "args": [
        "2543",
        "'BE'"
       ],
       "expect": "20"
      },
      {
       "args": [
        "543",
        "'BE'"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "0",
        "'AD'"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "2024",
        "'CE'"
       ],
       "expect": "-1"
      }
     ]
    },
    {
     "num": 6,
     "title": "Progressive Tax",
     "when": "homework",
     "stars": 3.5,
     "due": "2026-12-17 23:59",
     "fn": "tax",
     "params": [
      "income"
     ],
     "html": "<p>Thailand uses a <b>progressive<\/b> income tax. The income is cut into steps, and each step has its own rate. Only the money <b>inside<\/b> a step is taxed at that step's rate.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Yearly net income (baht)<\/th><th>Rate for this step<\/th><\/tr><\/thead><tbody><tr><td>0 – 150,000<\/td><td>0%<\/td><\/tr><tr><td>150,001 – 300,000<\/td><td>5%<\/td><\/tr><tr><td>300,001 – 500,000<\/td><td>10%<\/td><\/tr><tr><td>500,001 – 750,000<\/td><td>15%<\/td><\/tr><tr><td>750,001 – 1,000,000<\/td><td>20%<\/td><\/tr><tr><td>1,000,001 – 2,000,000<\/td><td>25%<\/td><\/tr><tr><td>2,000,001 – 5,000,000<\/td><td>30%<\/td><\/tr><tr><td>more than 5,000,000<\/td><td>35%<\/td><\/tr><\/tbody><\/table><\/div>\n<p><b>Example:<\/b> income 400,000<\/p>\n<ul><li>first 150,000 → 0<\/li><li>next 150,000 (150,001 – 300,000) → 5% = 7,500<\/li><li>last 100,000 (300,001 – 400,000) → 10% = 10,000<\/li><li>total = <b>17,500<\/b><\/li><\/ul>\n<p>Return the tax as an <code>int<\/code>, rounded down. <code>income<\/code> is a whole number, 0 or more.<\/p>\n<pre><code class=\"lang-python\">def tax(income):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>tax(100000)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>tax(200000)<\/code><\/td><td><code>2500<\/code><\/td><\/tr><tr><td><code>tax(400000)<\/code><\/td><td><code>17500<\/code><\/td><\/tr><tr><td><code>tax(1500000)<\/code><\/td><td><code>240000<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The tax for all the <b>full<\/b> steps below is always the same number. Work these numbers out by hand first:<br>tax at exactly 300,000 = ? · at 500,000 = ? · at 750,000 = ? · ...<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>A chain of diamonds from the bottom step up: <code>income &lt;= 150000<\/code>? → <code>income &lt;= 300000<\/code>? → ...<br>In each step: tax = (tax of all full steps below) + (income − start of this step) × rate.<\/p>\n<\/details>\n<details><summary>Hint 3 — keep it an int<\/summary>\n<p><code>(income - 300000) * 10 / 100<\/code> gives a float such as <code>10000.0<\/code>.<br><code>(income - 300000) * 10 // 100<\/code> gives the int <code>10000<\/code> and rounds down.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "0"
       ],
       "expect": "0"
      },
      {
       "args": [
        "150000"
       ],
       "expect": "0"
      },
      {
       "args": [
        "150001"
       ],
       "expect": "0"
      },
      {
       "args": [
        "200000"
       ],
       "expect": "2500"
      },
      {
       "args": [
        "300000"
       ],
       "expect": "7500"
      },
      {
       "args": [
        "400000"
       ],
       "expect": "17500"
      },
      {
       "args": [
        "500000"
       ],
       "expect": "27500"
      },
      {
       "args": [
        "750000"
       ],
       "expect": "65000"
      },
      {
       "args": [
        "1000000"
       ],
       "expect": "115000"
      },
      {
       "args": [
        "1500000"
       ],
       "expect": "240000"
      },
      {
       "args": [
        "2000000"
       ],
       "expect": "365000"
      },
      {
       "args": [
        "5000000"
       ],
       "expect": "1265000"
      },
      {
       "args": [
        "6000000"
       ],
       "expect": "1615000"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 01, Problem 1 (in class) - Letter Grade\n\nWrite the body of the function below. Save this file as lab01_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 1\n\"\"\"\n\n\ndef grade(score):\n    \"\"\"Return the letter grade for a score from 0 to 100.\n\n    80-100 -> \"A\", 75-79.99 -> \"B+\", 70 -> \"B\", 65 -> \"C+\",\n    60 -> \"C\", 55 -> \"D+\", 50 -> \"D\", below 50 -> \"F\".\n    A score below 0 or above 100 -> \"ERR\".\n    \"\"\"\n    pass\n\n\nif __name__ == \"__main__\":\n    # Try your function here: press F5 in IDLE, or run the file in VS Code.\n    # The tests do not run this part.\n    print(grade(85))\n",
    "2": "\"\"\"\nLab 01, Problem 2 (in class) - Quadrant\n\nWrite the body of the function below. Save this file as lab01_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 2\n\"\"\"\n\n\ndef quadrant(x, y):\n    \"\"\"Return where the point (x, y) is.\n\n    \"Q1\", \"Q2\", \"Q3\", \"Q4\" for the four quadrants,\n    \"X\" if the point is on the x-axis (but not the origin),\n    \"Y\" if the point is on the y-axis (but not the origin),\n    \"O\" if the point is the origin (0, 0).\n    \"\"\"\n    pass\n\n\nif __name__ == \"__main__\":\n    # Try your function here: press F5 in IDLE, or run the file in VS Code.\n    # The tests do not run this part.\n    print(quadrant(3, 4))\n",
    "3": "\"\"\"\nLab 01, Problem 3 (homework) - Point in Circle\n\nWrite the body of the function below. Save this file as lab01_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 3\n\"\"\"\n\n\ndef in_circle(x, y, cx, cy, r):\n    \"\"\"Return True if the point (x, y) is inside the circle or on its edge.\n\n    The circle has its center at (cx, cy) and radius r.\n    Otherwise return False.\n    \"\"\"\n    pass\n\n\nif __name__ == \"__main__\":\n    # Try your function here: press F5 in IDLE, or run the file in VS Code.\n    # The tests do not run this part.\n    print(in_circle(0, 0, 0, 0, 1))\n",
    "4": "\"\"\"\nLab 01, Problem 4 (homework) - Heron's Formula\n\nWrite the body of the function below. Save this file as lab01_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 4\n\"\"\"\n\n\ndef heron(a, b, c):\n    \"\"\"Return the area of a triangle with sides a, b, c, rounded to 2 decimals.\n\n    If the three sides cannot make a triangle, return -1.\n    \"\"\"\n    pass\n\n\nif __name__ == \"__main__\":\n    # Try your function here: press F5 in IDLE, or run the file in VS Code.\n    # The tests do not run this part.\n    print(heron(3, 4, 5))\n",
    "5": "\"\"\"\nLab 01, Problem 5 (homework) - Which Century?\n\nWrite the body of the function below. Save this file as lab01_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 5\n\"\"\"\n\n\ndef century(year, era):\n    \"\"\"Return the century (an int) of the given year.\n\n    era is \"AD\" (Christian Era) or \"BE\" (Buddhist Era, BE = AD + 543).\n    If era is something else, or the year is before 1 AD, return -1.\n    \"\"\"\n    pass\n\n\nif __name__ == \"__main__\":\n    # Try your function here: press F5 in IDLE, or run the file in VS Code.\n    # The tests do not run this part.\n    print(century(2024, \"AD\"))\n",
    "6": "\"\"\"\nLab 01, Problem 6 (homework) - Progressive Tax\n\nWrite the body of the function below. Save this file as lab01_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 6\n\"\"\"\n\n\ndef tax(income):\n    \"\"\"Return the income tax (an int, rounded down) for a yearly net income.\n\n    See the tax table in lab01.md.\n    \"\"\"\n    pass\n\n\nif __name__ == \"__main__\":\n    # Try your function here: press F5 in IDLE, or run the file in VS Code.\n    # The tests do not run this part.\n    print(tax(400000))\n"
   },
   "test": "\"\"\"\nTests for Lab 01. Do not edit this file.\n\nEach problem has its own file: lab01_p1.py ... lab01_p6.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab01.py\nRun one problem only:  python test_lab01.py 3\n\"\"\"\n\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\nPROBLEMS = [\n    (\"grade\", [\n        ((100,), \"A\"),\n        ((80,), \"A\"),\n        ((79.5,), \"B+\"),\n        ((75,), \"B+\"),\n        ((74,), \"B\"),\n        ((65,), \"C+\"),\n        ((60,), \"C\"),\n        ((55,), \"D+\"),\n        ((50,), \"D\"),\n        ((49.9,), \"F\"),\n        ((0,), \"F\"),\n        ((-1,), \"ERR\"),\n        ((101,), \"ERR\"),\n    ]),\n    (\"quadrant\", [\n        ((3, 4), \"Q1\"),\n        ((-3, 4), \"Q2\"),\n        ((-3, -4), \"Q3\"),\n        ((3, -4), \"Q4\"),\n        ((5, 0), \"X\"),\n        ((-5, 0), \"X\"),\n        ((0, 7), \"Y\"),\n        ((0, 0), \"O\"),\n        ((0.5, -0.5), \"Q4\"),\n    ]),\n    (\"in_circle\", [\n        ((0, 0, 0, 0, 1), True),\n        ((1, 0, 0, 0, 1), True),\n        ((1, 1, 0, 0, 1), False),\n        ((3, 4, 0, 0, 5), True),\n        ((3, 4, 0, 0, 4.99), False),\n        ((5, 5, 4, 4, 2), True),\n        ((-2, 1, 1, 1, 3), True),\n        ((10, 10, 0, 0, 14), False),\n    ]),\n    (\"heron\", [\n        ((3, 4, 5), 6.0),\n        ((5, 5, 5), 10.83),\n        ((7, 8, 9), 26.83),\n        ((2.5, 2.5, 4), 3.0),\n        ((1, 2, 3), -1),\n        ((1, 1, 5), -1),\n        ((0, 4, 5), -1),\n        ((-3, 4, 5), -1),\n    ]),\n    (\"century\", [\n        ((2024, \"AD\"), 21),\n        ((2000, \"AD\"), 20),\n        ((2001, \"AD\"), 21),\n        ((1, \"AD\"), 1),\n        ((100, \"AD\"), 1),\n        ((101, \"AD\"), 2),\n        ((2567, \"BE\"), 21),\n        ((2543, \"BE\"), 20),\n        ((543, \"BE\"), -1),\n        ((0, \"AD\"), -1),\n        ((2024, \"CE\"), -1),\n    ]),\n    (\"tax\", [\n        ((0,), 0),\n        ((150000,), 0),\n        ((150001,), 0),\n        ((200000,), 2500),\n        ((300000,), 7500),\n        ((400000,), 17500),\n        ((500000,), 27500),\n        ((750000,), 65000),\n        ((1000000,), 115000),\n        ((1500000,), 240000),\n        ((2000000,), 365000),\n        ((5000000,), 1265000),\n        ((6000000,), 1615000),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(got, (bool, str)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab01_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab01_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab01_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab01_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab01_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    for args, expected in cases:\n        try:\n            got = func(*args)\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d of %d cases wrong)\"\n              % (title, len(failures), len(cases)))\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS\" % title)\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab01.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n"
  }
 }
};

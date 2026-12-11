// Built by tools/build_lab_data.py from lab*/ - do not edit by hand.
window.LAB_DATA = {
 "labs": {
  "lab01": {
   "id": "lab01",
   "title": "Lab 01 — Functions and if / else",
   "intro": "<p><b>Goal:<\/b> turn a problem into a flowchart, then turn the flowchart into a Python function.<\/p>\n<p>You will <b>not<\/b> use <code>input()<\/code> in this lab. Each problem is a <b>function<\/b>. It gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>New to flowcharts? Read lessons 1–5 in the <b>Flowchart Lab<\/b> website first (<code>flowchart-web/index.html<\/code>). Lesson 8 shows what to do when you are stuck.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<ol><li>Read the problem. Write down the <b>inputs<\/b> (parameters) and the <b>output<\/b> (what you return).<\/li><li>Work out 2–3 examples by hand.<\/li><li>Draw the flowchart in the <b>Sandbox<\/b> of the Flowchart Lab website. Run it with the examples.<\/li><li>Translate the flowchart into Python, one block at a time. Each problem has its own file: <code>lab01_p1.py<\/code> for problem 1, <code>lab01_p2.py<\/code> for problem 2, and so on.<\/li><li><p>Run the tests. <b>On the website:<\/b> open <b>Lab 01 · Python<\/b> on the Roadmap, open a problem, upload your file and press <b>Run problem N<\/b>. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab01.py<\/code>, then run:<\/p>\n<pre><code>python test_lab01.py        # all problems you have files for\npython test_lab01.py 2      # only problem 2<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix and run again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>No loops (<code>for<\/code>, <code>while<\/code>). <code>if<\/code> / <code>elif<\/code> / <code>else<\/code> is enough for every problem here.<\/li><li>Do not edit <code>test_lab01.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>When<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1, 2<\/td><td><b>In class<\/b><\/td><td>Your flowchart as a <b><code>.json<\/code> file<\/b> (<b>Save .json<\/b> on the website) <b>and<\/b> <code>lab01_p1.py<\/code>, <code>lab01_p2.py<\/code>. Your TA will ask you to open the <code>.json<\/code> and run it live. A PNG picture is optional.<\/td><\/tr><tr><td>3, 4, 5, 6<\/td><td><b>Homework<\/b><\/td><td><code>lab01_p3.py<\/code>, <code>lab01_p4.py<\/code>, <code>lab01_p5.py<\/code>, <code>lab01_p6.py<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>The website names the files <code>p1_&lt;studentID&gt;.json<\/code> and <code>p2_&lt;studentID&gt;.json<\/code>.<\/p>",
   "problems": [
    {
     "num": 1,
     "title": "Letter Grade",
     "when": "in class",
     "stars": 1.0,
     "due": "2026-12-10 12:00",
     "speed": false,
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
     "speed": false,
     "fn": "quadrant",
     "params": [
      "x",
      "y"
     ],
     "html": "<p>A point <code>(x, y)<\/code> is on a graph. Tell where it is.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Where<\/th><th>Return<\/th><\/tr><\/thead><tbody><tr><td>x &gt; 0 and y &gt; 0<\/td><td><code>\"Q1\"<\/code><\/td><\/tr><tr><td>x &lt; 0 and y &gt; 0<\/td><td><code>\"Q2\"<\/code><\/td><\/tr><tr><td>x &lt; 0 and y &lt; 0<\/td><td><code>\"Q3\"<\/code><\/td><\/tr><tr><td>x &gt; 0 and y &lt; 0<\/td><td><code>\"Q4\"<\/code><\/td><\/tr><tr><td>on the x-axis (y is 0), not the origin<\/td><td><code>\"X\"<\/code><\/td><\/tr><tr><td>on the y-axis (x is 0), not the origin<\/td><td><code>\"Y\"<\/code><\/td><\/tr><tr><td>the origin (0, 0)<\/td><td><code>\"O\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 320\" width=\"420\" role=\"img\" aria-label=\"A graph with the x-axis and the y-axis. Top right is Q1, top left is Q2, bottom left is Q3, bottom right is Q4. The point (3, 4) is in Q1. The point (-3, -4) is in Q3. The point (5, 0) is on the x-axis. The point (0, 3) is on the y-axis. The point (0, 0) is the origin.\"> <style> .fgq-t{font-family:\"IBM Plex Sans\",\"Segoe UI\",Arial,sans-serif;fill:#0f172a} .fgq-m{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgq-q{font-size:20px;font-weight:700;fill:#1d4ed8} .fgq-grid{stroke:#e2e8f0;stroke-width:1} .fgq-ax{stroke:#334155;stroke-width:2;fill:none} .fgq-axf{fill:#334155} .fgq-a{fill:#eff6ff}.fgq-b{fill:#f5f3ff} .fgq-pt{fill:#7c3aed;stroke:#fff;stroke-width:2} .fgq-o{fill:#dc6803;stroke:#fff;stroke-width:2} @media (prefers-color-scheme: dark){ .fgq-t{fill:#e2e8f0}.fgq-m{fill:#cbd5e1}.fgq-q{fill:#93c5fd} .fgq-grid{stroke:#283041}.fgq-ax{stroke:#cbd5e1}.fgq-axf{fill:#cbd5e1} .fgq-a{fill:#16213a}.fgq-b{fill:#1f1a35} .fgq-pt{fill:#c084fc;stroke:#0f1115}.fgq-o{fill:#f59e0b;stroke:#0f1115} } <\/style> <rect class=\"fgq-a\" x=\"210\" y=\"33\" width=\"154\" height=\"132\"/> <rect class=\"fgq-b\" x=\"56\" y=\"33\" width=\"154\" height=\"132\"/> <rect class=\"fgq-a\" x=\"56\" y=\"165\" width=\"154\" height=\"132\"/> <rect class=\"fgq-b\" x=\"210\" y=\"165\" width=\"154\" height=\"132\"/> <g class=\"fgq-grid\"> <path d=\"M56 33V297M78 33V297M100 33V297M122 33V297M144 33V297M166 33V297M188 33V297M232 33V297M254 33V297M276 33V297M298 33V297M320 33V297M342 33V297M364 33V297\"/> <path d=\"M56 33H364M56 55H364M56 77H364M56 99H364M56 121H364M56 143H364M56 187H364M56 209H364M56 231H364M56 253H364M56 275H364M56 297H364\"/> <\/g> <path class=\"fgq-ax\" d=\"M40 165H382M210 310V20\"/> <path class=\"fgq-axf\" d=\"M392 165l-11-5v10zM210 10l-5 11h10z\"/> <text class=\"fgq-t\" x=\"398\" y=\"186\" font-size=\"15\" font-style=\"italic\">x<\/text> <text class=\"fgq-t\" x=\"220\" y=\"20\" font-size=\"15\" font-style=\"italic\">y<\/text> <text class=\"fgq-t fgq-q\" x=\"356\" y=\"50\" text-anchor=\"end\">Q1<\/text> <text class=\"fgq-m\" x=\"356\" y=\"66\" text-anchor=\"end\">x &gt; 0, y &gt; 0<\/text> <text class=\"fgq-t fgq-q\" x=\"64\" y=\"50\">Q2<\/text> <text class=\"fgq-m\" x=\"64\" y=\"66\">x &lt; 0, y &gt; 0<\/text> <text class=\"fgq-t fgq-q\" x=\"68\" y=\"268\">Q3<\/text> <text class=\"fgq-m\" x=\"68\" y=\"286\">x &lt; 0, y &lt; 0<\/text> <text class=\"fgq-t fgq-q\" x=\"352\" y=\"268\" text-anchor=\"end\">Q4<\/text> <text class=\"fgq-m\" x=\"352\" y=\"286\" text-anchor=\"end\">x &gt; 0, y &lt; 0<\/text> <circle class=\"fgq-pt\" cx=\"276\" cy=\"77\" r=\"6\"/> <text class=\"fgq-m\" x=\"284\" y=\"104\">(3, 4) → Q1<\/text> <circle class=\"fgq-pt\" cx=\"144\" cy=\"253\" r=\"6\"/> <text class=\"fgq-m\" x=\"136\" y=\"238\" text-anchor=\"end\">(−3, −4) → Q3<\/text> <circle class=\"fgq-o\" cx=\"320\" cy=\"165\" r=\"6\"/> <text class=\"fgq-m\" x=\"320\" y=\"152\" text-anchor=\"middle\">(5, 0) → X<\/text> <circle class=\"fgq-o\" cx=\"210\" cy=\"99\" r=\"6\"/> <text class=\"fgq-m\" x=\"200\" y=\"103\" text-anchor=\"end\">(0, 3) → Y<\/text> <circle class=\"fgq-o\" cx=\"210\" cy=\"165\" r=\"6\"/> <text class=\"fgq-m\" x=\"202\" y=\"186\" text-anchor=\"end\">(0, 0) → O<\/text> <\/svg><\/div>\n<pre><code class=\"lang-python\">def quadrant(x, y):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>quadrant(3, 4)<\/code><\/td><td><code>\"Q1\"<\/code><\/td><\/tr><tr><td><code>quadrant(-3, -4)<\/code><\/td><td><code>\"Q3\"<\/code><\/td><\/tr><tr><td><code>quadrant(5, 0)<\/code><\/td><td><code>\"X\"<\/code><\/td><\/tr><tr><td><code>quadrant(0, 0)<\/code><\/td><td><code>\"O\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The special points (on an axis or at the origin) are easy to forget. Check them <b>first<\/b>, then the four quadrants.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Order of the diamonds: <code>x == 0 and y == 0<\/code>? → <code>x == 0<\/code>? → <code>y == 0<\/code>? → then the quadrants.<br>Why this order? <code>(0, 0)<\/code> has <code>x == 0<\/code> too, so the origin must be checked before the y-axis.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>if x is 0 and y is 0: return \"O\"\nelse if x is 0: return \"Y\"\nelse if y is 0: return \"X\"\nelse if x &gt; 0 and y &gt; 0: return \"Q1\"\n...<\/code><\/pre>\n<\/details>",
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
     "speed": false,
     "fn": "in_circle",
     "params": [
      "x",
      "y",
      "cx",
      "cy",
      "r"
     ],
     "html": "<p>A circle has its center at <code>(cx, cy)<\/code> and radius <code>r<\/code>. Is the point <code>(x, y)<\/code> inside the circle or on its edge?<\/p>\n<pre><code class=\"lang-python\">def in_circle(x, y, cx, cy, r):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>in_circle(3, 4, 0, 0, 5)<\/code><\/td><td><code>True<\/code> (on the edge)<\/td><\/tr><tr><td><code>in_circle(1, 1, 0, 0, 1)<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>in_circle(5, 5, 4, 4, 2)<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 310\" width=\"300\" role=\"img\" aria-label=\"in_circle(3, 4, 0, 0, 5) is True. The circle has center (0, 0) and radius 5. The point (3, 4) is on the edge: dx is 3, dy is 4, and the distance is 5.\"> <style> .fgc-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgc-h{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:13.5px;font-weight:600;fill:#0f172a} .fgc-ok{fill:#1f8a4c;font-weight:700} .fgc-c{fill:#eff6ff;stroke:#1d4ed8;stroke-width:2} .fgc-d{stroke:#64748b;stroke-width:1.6;stroke-dasharray:5 4;fill:none} .fgc-r{stroke:#7c3aed;stroke-width:2.4} .fgc-pt{fill:#7c3aed;stroke:#fff;stroke-width:2}.fgc-ce{fill:#1d4ed8} @media (prefers-color-scheme: dark){ .fgc-t{fill:#cbd5e1}.fgc-h{fill:#e2e8f0}.fgc-ok{fill:#5ccb8b} .fgc-c{fill:#16213a;stroke:#60a5fa}.fgc-d{stroke:#94a3b8} .fgc-r{stroke:#c084fc}.fgc-pt{fill:#c084fc;stroke:#0f1115}.fgc-ce{fill:#60a5fa} } <\/style> <text class=\"fgc-h\" x=\"10\" y=\"20\">in_circle(3, 4, 0, 0, 5)<\/text> <text class=\"fgc-t\" x=\"10\" y=\"40\">→ <tspan class=\"fgc-ok\">True<\/tspan> (on the edge)<\/text> <circle class=\"fgc-c\" cx=\"120\" cy=\"170\" r=\"110\"/> <path class=\"fgc-d\" d=\"M120 170H186V82\"/> <line class=\"fgc-r\" x1=\"120\" y1=\"170\" x2=\"186\" y2=\"82\"/> <circle class=\"fgc-ce\" cx=\"120\" cy=\"170\" r=\"4\"/> <circle class=\"fgc-pt\" cx=\"186\" cy=\"82\" r=\"6\"/> <text class=\"fgc-t\" x=\"120\" y=\"190\" text-anchor=\"middle\">(0, 0)<\/text> <text class=\"fgc-t\" x=\"196\" y=\"78\">(3, 4)<\/text> <text class=\"fgc-t\" x=\"153\" y=\"164\" text-anchor=\"middle\">dx = 3<\/text> <text class=\"fgc-t\" x=\"230\" y=\"136\">dy = 4<\/text> <text class=\"fgc-t\" x=\"146\" y=\"118\" text-anchor=\"end\">distance 5<\/text> <text class=\"fgc-t\" x=\"10\" y=\"302\">3×3 + 4×4 = 25 &lt;= 5×5 → True<\/text> <\/svg><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 310\" width=\"300\" role=\"img\" aria-label=\"in_circle(1, 1, 0, 0, 1) is False. The circle has center (0, 0) and radius 1. The point (1, 1) is outside: dx is 1, dy is 1, and the distance is about 1.41, more than the radius 1.\"> <style> .fgc-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgc-h{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:13.5px;font-weight:600;fill:#0f172a} .fgc-no{fill:#c2410c;font-weight:700} .fgc-c{fill:#eff6ff;stroke:#1d4ed8;stroke-width:2} .fgc-d{stroke:#64748b;stroke-width:1.6;stroke-dasharray:5 4;fill:none} .fgc-r{stroke:#7c3aed;stroke-width:2.4} .fgc-rr{stroke:#1d4ed8;stroke-width:2} .fgc-pt{fill:#7c3aed;stroke:#fff;stroke-width:2}.fgc-ce{fill:#1d4ed8} @media (prefers-color-scheme: dark){ .fgc-t{fill:#cbd5e1}.fgc-h{fill:#e2e8f0}.fgc-no{fill:#fb923c} .fgc-c{fill:#16213a;stroke:#60a5fa}.fgc-d{stroke:#94a3b8}.fgc-rr{stroke:#60a5fa} .fgc-r{stroke:#c084fc}.fgc-pt{fill:#c084fc;stroke:#0f1115}.fgc-ce{fill:#60a5fa} } <\/style> <text class=\"fgc-h\" x=\"10\" y=\"20\">in_circle(1, 1, 0, 0, 1)<\/text> <text class=\"fgc-t\" x=\"10\" y=\"40\">→ <tspan class=\"fgc-no\">False<\/tspan> (outside)<\/text> <circle class=\"fgc-c\" cx=\"120\" cy=\"180\" r=\"80\"/> <line class=\"fgc-rr\" x1=\"120\" y1=\"180\" x2=\"120\" y2=\"260\"/> <text class=\"fgc-t\" x=\"128\" y=\"232\">r = 1<\/text> <path class=\"fgc-d\" d=\"M120 180H200V100\"/> <line class=\"fgc-r\" x1=\"120\" y1=\"180\" x2=\"200\" y2=\"100\"/> <circle class=\"fgc-ce\" cx=\"120\" cy=\"180\" r=\"4\"/> <circle class=\"fgc-pt\" cx=\"200\" cy=\"100\" r=\"6\"/> <text class=\"fgc-t\" x=\"112\" y=\"176\" text-anchor=\"end\">(0, 0)<\/text> <text class=\"fgc-t\" x=\"210\" y=\"96\">(1, 1)<\/text> <text class=\"fgc-t\" x=\"160\" y=\"198\" text-anchor=\"middle\">dx = 1<\/text> <text class=\"fgc-t\" x=\"208\" y=\"146\">dy = 1<\/text> <text class=\"fgc-t\" x=\"152\" y=\"126\" text-anchor=\"end\">1.41<\/text> <text class=\"fgc-t\" x=\"10\" y=\"302\">1×1 + 1×1 = 2 &gt; 1×1 → False<\/text> <\/svg><\/div>\n<p><b>Note:<\/b> return the bool <code>True<\/code> / <code>False<\/code>, not the strings <code>\"True\"<\/code> / <code>\"False\"<\/code>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The point is inside when its <b>distance<\/b> to the center is at most <code>r<\/code>. Distance = √((x − cx)² + (y − cy)²).<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Two Assign blocks: <code>dx = x - cx<\/code>, <code>dy = y - cy<\/code>. One diamond: <code>dx * dx + dy * dy &lt;= r * r<\/code>. Comparing the squares means you do not need a square root.<\/p>\n<\/details>\n<details><summary>Hint 3 — shorter Python<\/summary>\n<p>A comparison already gives <code>True<\/code> or <code>False<\/code>. You can <code>return<\/code> it directly:<\/p>\n<pre><code>return &lt;your comparison&gt;<\/code><\/pre>\n<\/details>",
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
     "speed": false,
     "fn": "heron",
     "params": [
      "a",
      "b",
      "c"
     ],
     "html": "<p>You know the three sides <code>a<\/code>, <code>b<\/code>, <code>c<\/code> of a triangle. Heron's formula gives the area:<\/p>\n<pre><code>s = (a + b + c) / 2\narea = √( s × (s − a) × (s − b) × (s − c) )<\/code><\/pre>\n<p>Return the area <b>rounded to 2 decimal places<\/b>. If the three sides cannot make a triangle, return <code>-1<\/code>.<\/p>\n<p>Three sides make a triangle only when every side is more than 0 <b>and<\/b> any two sides added together are longer than the third side.<\/p>\n<pre><code class=\"lang-python\">def heron(a, b, c):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>heron(3, 4, 5)<\/code><\/td><td><code>6.0<\/code><\/td><\/tr><tr><td><code>heron(7, 8, 9)<\/code><\/td><td><code>26.83<\/code><\/td><\/tr><tr><td><code>heron(1, 2, 3)<\/code><\/td><td><code>-1<\/code> (1 + 2 is not longer than 3)<\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 300\" width=\"300\" role=\"img\" aria-label=\"heron(3, 4, 5) returns 6.0. A triangle with sides a = 3, b = 4 and c = 5. s = (3 + 4 + 5) / 2 = 6. area = square root of (6 × 3 × 2 × 1) = square root of 36 = 6.0.\"> <style> .fgh-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgh-h{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:13.5px;font-weight:600;fill:#0f172a} .fgh-ok{fill:#1f8a4c;font-weight:700} .fgh-s{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:14px;font-weight:700;fill:#1d4ed8} .fgh-tri{fill:#eff6ff;stroke:#1d4ed8;stroke-width:2.4;stroke-linejoin:round} .fgh-sq{fill:none;stroke:#64748b;stroke-width:1.4} .fgh-in{font-family:\"IBM Plex Sans\",\"Segoe UI\",Arial,sans-serif;font-size:14px;font-weight:600;fill:#7c3aed} @media (prefers-color-scheme: dark){ .fgh-t{fill:#cbd5e1}.fgh-h{fill:#e2e8f0}.fgh-ok{fill:#5ccb8b}.fgh-s{fill:#93c5fd} .fgh-tri{fill:#16213a;stroke:#60a5fa}.fgh-sq{stroke:#94a3b8}.fgh-in{fill:#c084fc} } <\/style> <text class=\"fgh-h\" x=\"10\" y=\"20\">heron(3, 4, 5)<\/text> <text class=\"fgh-t\" x=\"10\" y=\"40\">→ <tspan class=\"fgh-ok\">6.0<\/tspan><\/text> <path class=\"fgh-tri\" d=\"M60 70L60 190L220 190Z\"/> <path class=\"fgh-sq\" d=\"M60 176H74V190\"/> <text class=\"fgh-s\" x=\"52\" y=\"135\" text-anchor=\"end\">a = 3<\/text> <text class=\"fgh-s\" x=\"140\" y=\"210\" text-anchor=\"middle\">b = 4<\/text> <text class=\"fgh-s\" x=\"150\" y=\"120\">c = 5<\/text> <text class=\"fgh-in\" x=\"104\" y=\"164\" text-anchor=\"middle\">area?<\/text> <text class=\"fgh-t\" x=\"10\" y=\"240\">s = (3 + 4 + 5) / 2 = 6<\/text> <text class=\"fgh-t\" x=\"10\" y=\"262\">area = √(6 × 3 × 2 × 1)<\/text> <text class=\"fgh-t\" x=\"56\" y=\"284\">= √36 = 6.0<\/text> <\/svg><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 300\" width=\"300\" role=\"img\" aria-label=\"heron(1, 2, 3) returns -1. 1 + 2 is 3, not longer than 3. The two short sides lie flat on the long side, so there is no triangle.\"> <style> .fgh-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgh-h{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:13.5px;font-weight:600;fill:#0f172a} .fgh-no{fill:#c2410c;font-weight:700} .fgh-s{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:14px;font-weight:700;fill:#1d4ed8} .fgh-p{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:14px;font-weight:700;fill:#7c3aed} .fgh-base{stroke:#1d4ed8;stroke-width:3;stroke-linecap:round} .fgh-sh{stroke:#7c3aed;stroke-width:3;stroke-linecap:round} .fgh-dot{fill:#7c3aed} .fgh-gh{fill:none;stroke:#94a3b8;stroke-width:1.4;stroke-dasharray:4 4} @media (prefers-color-scheme: dark){ .fgh-t{fill:#cbd5e1}.fgh-h{fill:#e2e8f0}.fgh-no{fill:#fb923c}.fgh-s{fill:#93c5fd}.fgh-p{fill:#c084fc} .fgh-base{stroke:#60a5fa}.fgh-sh{stroke:#c084fc}.fgh-dot{fill:#c084fc}.fgh-gh{stroke:#64748b} } <\/style> <text class=\"fgh-h\" x=\"10\" y=\"20\">heron(1, 2, 3)<\/text> <text class=\"fgh-t\" x=\"10\" y=\"40\">→ <tspan class=\"fgh-no\">-1<\/tspan> (not a triangle)<\/text> <path class=\"fgh-gh\" d=\"M110 150A70 70 0 0 0 40 80M110 150A140 140 0 0 1 142.8 60\"/> <line class=\"fgh-sh\" x1=\"40\" y1=\"150\" x2=\"108\" y2=\"150\"/> <line class=\"fgh-sh\" x1=\"112\" y1=\"150\" x2=\"250\" y2=\"150\"/> <circle class=\"fgh-dot\" cx=\"110\" cy=\"150\" r=\"4\"/> <line class=\"fgh-base\" x1=\"40\" y1=\"166\" x2=\"250\" y2=\"166\"/> <text class=\"fgh-p\" x=\"75\" y=\"140\" text-anchor=\"middle\">1<\/text> <text class=\"fgh-p\" x=\"180\" y=\"140\" text-anchor=\"middle\">2<\/text> <text class=\"fgh-s\" x=\"145\" y=\"188\" text-anchor=\"middle\">3<\/text> <text class=\"fgh-t\" x=\"10\" y=\"226\">1 + 2 = 3, not longer than 3.<\/text> <text class=\"fgh-t\" x=\"10\" y=\"248\">The two short sides lie flat<\/text> <text class=\"fgh-t\" x=\"10\" y=\"270\">on the long side: no corner<\/text> <text class=\"fgh-t\" x=\"10\" y=\"292\">at the top, no area.<\/text> <\/svg><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Check first, calculate after. If you calculate first, a bad triangle can give an error or a strange number.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Diamond 1: any side <code>&lt;= 0<\/code>? → return <code>-1<\/code>.<br>Diamond 2: <code>a + b &lt;= c or a + c &lt;= b or b + c &lt;= a<\/code>? → return <code>-1<\/code>.<br>Then Assign <code>s<\/code>, Assign <code>area<\/code>, Return <code>round(area, 2)<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — Python tools<\/summary>\n<p>Square root without importing anything: <code>x ** 0.5<\/code>.<br>Rounding: <code>round(10.8253, 2)<\/code> gives <code>10.83<\/code>.<\/p>\n<\/details>",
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
     "speed": false,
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
     "speed": false,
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
    "1": "\"\"\"\nLab 01, Problem 1 (in class) - Letter Grade\n\nWrite the body of the function below. Save this file as lab01_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 1\n\"\"\"\n\n\ndef grade(score):\n    \"\"\"Return the letter grade for a score from 0 to 100.\n\n    80-100 -> \"A\", 75-79.99 -> \"B+\", 70 -> \"B\", 65 -> \"C+\",\n    60 -> \"C\", 55 -> \"D+\", 50 -> \"D\", below 50 -> \"F\".\n    A score below 0 or above 100 -> \"ERR\".\n    \"\"\"\n",
    "2": "\"\"\"\nLab 01, Problem 2 (in class) - Quadrant\n\nWrite the body of the function below. Save this file as lab01_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 2\n\"\"\"\n\n\ndef quadrant(x, y):\n    \"\"\"Return where the point (x, y) is.\n\n    \"Q1\", \"Q2\", \"Q3\", \"Q4\" for the four quadrants,\n    \"X\" if the point is on the x-axis (but not the origin),\n    \"Y\" if the point is on the y-axis (but not the origin),\n    \"O\" if the point is the origin (0, 0).\n    \"\"\"\n",
    "3": "\"\"\"\nLab 01, Problem 3 (homework) - Point in Circle\n\nWrite the body of the function below. Save this file as lab01_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 3\n\"\"\"\n\n\ndef in_circle(x, y, cx, cy, r):\n    \"\"\"Return True if the point (x, y) is inside the circle or on its edge.\n\n    The circle has its center at (cx, cy) and radius r.\n    Otherwise return False.\n    \"\"\"\n",
    "4": "\"\"\"\nLab 01, Problem 4 (homework) - Heron's Formula\n\nWrite the body of the function below. Save this file as lab01_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 4\n\"\"\"\n\n\ndef heron(a, b, c):\n    \"\"\"Return the area of a triangle with sides a, b, c, rounded to 2 decimals.\n\n    If the three sides cannot make a triangle, return -1.\n    \"\"\"\n",
    "5": "\"\"\"\nLab 01, Problem 5 (homework) - Which Century?\n\nWrite the body of the function below. Save this file as lab01_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 5\n\"\"\"\n\n\ndef century(year, era):\n    \"\"\"Return the century (an int) of the given year.\n\n    era is \"AD\" (Christian Era) or \"BE\" (Buddhist Era, BE = AD + 543).\n    If era is something else, or the year is before 1 AD, return -1.\n    \"\"\"\n",
    "6": "\"\"\"\nLab 01, Problem 6 (homework) - Progressive Tax\n\nWrite the body of the function below. Save this file as lab01_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 6\n\"\"\"\n\n\ndef tax(income):\n    \"\"\"Return the income tax (an int, rounded down) for a yearly net income.\n\n    See the tax table in lab01.md.\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 01. Do not edit this file.\n\nEach problem has its own file: lab01_p1.py ... lab01_p6.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab01.py\nRun one problem only:  python test_lab01.py 3\n\"\"\"\n\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\nPROBLEMS = [\n    (\"grade\", [\n        ((100,), \"A\"),\n        ((80,), \"A\"),\n        ((79.5,), \"B+\"),\n        ((75,), \"B+\"),\n        ((74,), \"B\"),\n        ((65,), \"C+\"),\n        ((60,), \"C\"),\n        ((55,), \"D+\"),\n        ((50,), \"D\"),\n        ((49.9,), \"F\"),\n        ((0,), \"F\"),\n        ((-1,), \"ERR\"),\n        ((101,), \"ERR\"),\n    ]),\n    (\"quadrant\", [\n        ((3, 4), \"Q1\"),\n        ((-3, 4), \"Q2\"),\n        ((-3, -4), \"Q3\"),\n        ((3, -4), \"Q4\"),\n        ((5, 0), \"X\"),\n        ((-5, 0), \"X\"),\n        ((0, 7), \"Y\"),\n        ((0, 0), \"O\"),\n        ((0.5, -0.5), \"Q4\"),\n    ]),\n    (\"in_circle\", [\n        ((0, 0, 0, 0, 1), True),\n        ((1, 0, 0, 0, 1), True),\n        ((1, 1, 0, 0, 1), False),\n        ((3, 4, 0, 0, 5), True),\n        ((3, 4, 0, 0, 4.99), False),\n        ((5, 5, 4, 4, 2), True),\n        ((-2, 1, 1, 1, 3), True),\n        ((10, 10, 0, 0, 14), False),\n    ]),\n    (\"heron\", [\n        ((3, 4, 5), 6.0),\n        ((5, 5, 5), 10.83),\n        ((7, 8, 9), 26.83),\n        ((2.5, 2.5, 4), 3.0),\n        ((1, 2, 3), -1),\n        ((1, 1, 5), -1),\n        ((0, 4, 5), -1),\n        ((-3, 4, 5), -1),\n    ]),\n    (\"century\", [\n        ((2024, \"AD\"), 21),\n        ((2000, \"AD\"), 20),\n        ((2001, \"AD\"), 21),\n        ((1, \"AD\"), 1),\n        ((100, \"AD\"), 1),\n        ((101, \"AD\"), 2),\n        ((2567, \"BE\"), 21),\n        ((2543, \"BE\"), 20),\n        ((543, \"BE\"), -1),\n        ((0, \"AD\"), -1),\n        ((2024, \"CE\"), -1),\n    ]),\n    (\"tax\", [\n        ((0,), 0),\n        ((150000,), 0),\n        ((150001,), 0),\n        ((200000,), 2500),\n        ((300000,), 7500),\n        ((400000,), 17500),\n        ((500000,), 27500),\n        ((750000,), 65000),\n        ((1000000,), 115000),\n        ((1500000,), 240000),\n        ((2000000,), 365000),\n        ((5000000,), 1265000),\n        ((6000000,), 1615000),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(got, (bool, str)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab01_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab01_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab01_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab01_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab01_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            got = func(*args)\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab01.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n"
  },
  "lab02": {
   "id": "lab02",
   "title": "Lab 02 — Loops, strings, lists, tuples and dictionaries",
   "intro": "<p><b>Goal:<\/b> use loops to repeat work, and use Python's collections (str, list, tuple, dict) to keep many values.<\/p>\n<p>Like Lab 01, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: Flowchart lessons 6–8 (while, for, from problem to flowchart) and the Python guide pages (strings, lists, tuples, dictionaries, more about functions).<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<ol><li>Read the problem. Write down the <b>inputs<\/b> (parameters) and the <b>output<\/b> (what you return). Is the output a number, a string, a list, a tuple or a dictionary?<\/li><li>Work out 2–3 examples by hand. Write down every step you repeat: that is your loop.<\/li><li>Problems 1–2: draw the flowchart in the <b>Lab Flowchart<\/b> page first. Problems 3–6 use lists, dictionaries and tuples, which a flowchart cannot hold: plan the steps on paper first.<\/li><li>Write the Python. Each problem has its own file: <code>lab02_p1.py<\/code> for problem 1, <code>lab02_p2.py<\/code> for problem 2, and so on.<\/li><li><p>Run the tests. <b>On the website:<\/b> open <b>Lab 02 · Python<\/b> on the Roadmap, open a problem, upload your file and press <b>Run problem N<\/b>. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab02.py<\/code>, then run:<\/p>\n<pre><code>python test_lab02.py        # all problems you have files for\npython test_lab02.py 2      # only problem 2<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix and run again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Loops (<code>for<\/code>, <code>while<\/code>) are allowed, and you need them.<\/li><li>Do not use a ready-made function that does the whole job for you (for example <code>bin()<\/code> in problem 2). The problem says which ones.<\/li><li>Do not edit <code>test_lab02.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>When<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1, 2<\/td><td><b>In class<\/b><\/td><td>Your flowchart as a <b><code>.json<\/code> file<\/b> (<b>Save .json<\/b> on the website) <b>and<\/b> <code>lab02_p1.py<\/code>, <code>lab02_p2.py<\/code>. Your TA will ask you to open the <code>.json<\/code> and run it live. A PNG picture is optional.<\/td><\/tr><tr><td>3, 4, 5, 6<\/td><td><b>Homework<\/b><\/td><td><code>lab02_p3.py<\/code>, <code>lab02_p4.py<\/code>, <code>lab02_p5.py<\/code>, <code>lab02_p6.py<\/code><\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Harshad Number",
     "when": "in class",
     "stars": 1.5,
     "due": "2026-12-10 16:00",
     "speed": false,
     "fn": "is_harshad",
     "params": [
      "n"
     ],
     "html": "<p>A <b>Harshad number<\/b> can be divided by the sum of its own digits with nothing left over.<\/p>\n<ul><li><code>18<\/code>: the digits add up to 1 + 8 = 9, and 18 ÷ 9 = 2 with nothing left over. <b>Harshad.<\/b><\/li><li><code>19<\/code>: 1 + 9 = 10, and 19 ÷ 10 leaves 9. <b>Not Harshad.<\/b><\/li><\/ul>\n<p>Return <code>True<\/code> or <code>False<\/code>. <code>n<\/code> is a whole number, 1 or more.<\/p>\n<pre><code class=\"lang-python\">def is_harshad(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>is_harshad(18)<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>is_harshad(19)<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>is_harshad(1729)<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>is_harshad(11)<\/code><\/td><td><code>False<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Two steps. First find the digit sum with a loop. Then check the remainder with <code>%<\/code>.<br>Careful: the loop changes the number, so keep a copy of <code>n<\/code> for the last step.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p><code>total = 0<\/code> and <code>m = n<\/code>. A while loop <code>m &gt; 0<\/code>: inside it, <code>total = total + m % 10<\/code> and <code>m = m // 10<\/code>.<br>After the loop, a diamond <code>n % total == 0<\/code>: True → return <code>True<\/code>, False → return <code>False<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>total = 0\nm = n\nwhile m &gt; 0:\n    add the last digit of m to total\n    remove the last digit of m\nreturn (n divided by total leaves 0)<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "18"
       ],
       "expect": "True"
      },
      {
       "args": [
        "19"
       ],
       "expect": "False"
      },
      {
       "args": [
        "21"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1"
       ],
       "expect": "True"
      },
      {
       "args": [
        "10"
       ],
       "expect": "True"
      },
      {
       "args": [
        "11"
       ],
       "expect": "False"
      },
      {
       "args": [
        "99"
       ],
       "expect": "False"
      },
      {
       "args": [
        "100"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1729"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1730"
       ],
       "expect": "False"
      }
     ]
    },
    {
     "num": 2,
     "title": "To Binary",
     "when": "in class",
     "stars": 2.0,
     "due": "2026-12-10 16:00",
     "speed": false,
     "fn": "to_binary",
     "params": [
      "n"
     ],
     "html": "<p>Turn a whole number into its <b>binary<\/b> (base 2) digits, as a string. Do <b>not<\/b> use <code>bin()<\/code> or <code>format()<\/code>.<\/p>\n<p><b>What is binary?<\/b> We write numbers with 10 digits, 0 to 9. Binary uses only 2 digits: 0 and 1. Each place is worth <b>2 times<\/b> the place on its right: 1, 2, 4, 8, 16, …<\/p>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 220\" width=\"300\" role=\"img\" aria-label=\"What 1101 means in binary. The places are worth 8, 4, 2 and 1. Each place is worth 2 times the place on its right. 1101 = 8 + 4 + 0 + 1 = 13.\"> <style> .fgb-h{font-family:\"IBM Plex Sans\",\"Segoe UI\",Arial,sans-serif;font-size:15px;font-weight:700;fill:#0f172a} .fgb-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgb-pv{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:15px;font-weight:700;fill:#1d4ed8} .fgb-x{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:11px;fill:#64748b} .fgb-d{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:26px;font-weight:700;fill:#0f172a} .fgb-bx{fill:#eff6ff;stroke:#1d4ed8;stroke-width:2} .fgb-bz{fill:#f8fafc;stroke:#94a3b8;stroke-width:2} .fgb-sum{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:15px;font-weight:700;fill:#7c3aed} @media (prefers-color-scheme: dark){ .fgb-h{fill:#e2e8f0}.fgb-t{fill:#cbd5e1}.fgb-pv{fill:#93c5fd}.fgb-x{fill:#94a3b8}.fgb-d{fill:#e2e8f0} .fgb-bx{fill:#16213a;stroke:#60a5fa}.fgb-bz{fill:#151922;stroke:#64748b}.fgb-sum{fill:#c084fc} } <\/style> <text class=\"fgb-h\" x=\"10\" y=\"22\">What does 1101 mean?<\/text> <text class=\"fgb-t\" x=\"10\" y=\"52\">worth:<\/text> <text class=\"fgb-pv\" x=\"84\" y=\"76\" text-anchor=\"middle\">8<\/text> <text class=\"fgb-pv\" x=\"144\" y=\"76\" text-anchor=\"middle\">4<\/text> <text class=\"fgb-pv\" x=\"204\" y=\"76\" text-anchor=\"middle\">2<\/text> <text class=\"fgb-pv\" x=\"264\" y=\"76\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-x\" x=\"114\" y=\"62\" text-anchor=\"middle\">×2<\/text> <text class=\"fgb-x\" x=\"174\" y=\"62\" text-anchor=\"middle\">×2<\/text> <text class=\"fgb-x\" x=\"234\" y=\"62\" text-anchor=\"middle\">×2<\/text> <rect class=\"fgb-bx\" x=\"60\" y=\"86\" width=\"48\" height=\"48\" rx=\"6\"/> <rect class=\"fgb-bx\" x=\"120\" y=\"86\" width=\"48\" height=\"48\" rx=\"6\"/> <rect class=\"fgb-bz\" x=\"180\" y=\"86\" width=\"48\" height=\"48\" rx=\"6\"/> <rect class=\"fgb-bx\" x=\"240\" y=\"86\" width=\"48\" height=\"48\" rx=\"6\"/> <text class=\"fgb-d\" x=\"84\" y=\"119\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-d\" x=\"144\" y=\"119\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-d\" x=\"204\" y=\"119\" text-anchor=\"middle\">0<\/text> <text class=\"fgb-d\" x=\"264\" y=\"119\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-t\" x=\"84\" y=\"156\" text-anchor=\"middle\">8<\/text> <text class=\"fgb-t\" x=\"144\" y=\"156\" text-anchor=\"middle\">4<\/text> <text class=\"fgb-t\" x=\"204\" y=\"156\" text-anchor=\"middle\">0<\/text> <text class=\"fgb-t\" x=\"264\" y=\"156\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-sum\" x=\"174\" y=\"186\" text-anchor=\"middle\">8 + 4 + 0 + 1 = 13<\/text> <text class=\"fgb-t\" x=\"174\" y=\"210\" text-anchor=\"middle\">So 13 in binary is \"1101\".<\/text> <\/svg><\/div>\n<p><b>How to turn a number into binary:<\/b> divide by 2 again and again, and keep each remainder. Stop when the number is 0. Then read the remainders <b>from the last one to the first one<\/b> (from the bottom up).<\/p>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 236\" width=\"300\" role=\"img\" aria-label=\"How to turn 13 into binary. Divide by 2 again and again and keep the remainders. 13 // 2 = 6, remainder 1. 6 // 2 = 3, remainder 0. 3 // 2 = 1, remainder 1. 1 // 2 = 0, remainder 1. Stop when n is 0. Read the remainders from the bottom up: 1101.\"> <style> .fgd-h{font-family:\"IBM Plex Sans\",\"Segoe UI\",Arial,sans-serif;font-size:15px;font-weight:700;fill:#0f172a} .fgd-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:15px;fill:#0f172a} .fgd-k{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12px;font-weight:600;fill:#64748b} .fgd-m{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgd-r{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:17px;font-weight:700;fill:#7c3aed} .fgd-rb{fill:#f5f3ff;stroke:#7c3aed;stroke-width:1.6} .fgd-ar{stroke:#7c3aed;stroke-width:2.4;fill:none} .fgd-af{fill:#7c3aed} .fgd-ans{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:15px;font-weight:700;fill:#1d4ed8} .fgd-ln{stroke:#e2e8f0;stroke-width:1} @media (prefers-color-scheme: dark){ .fgd-h{fill:#e2e8f0}.fgd-t{fill:#e2e8f0}.fgd-k{fill:#94a3b8}.fgd-m{fill:#cbd5e1} .fgd-r{fill:#c084fc}.fgd-rb{fill:#1f1a35;stroke:#c084fc}.fgd-ar{stroke:#c084fc}.fgd-af{fill:#c084fc} .fgd-ans{fill:#93c5fd}.fgd-ln{stroke:#283041} } <\/style> <text class=\"fgd-h\" x=\"10\" y=\"22\">13 → binary<\/text> <text class=\"fgd-k\" x=\"48\" y=\"52\" text-anchor=\"end\">n<\/text> <text class=\"fgd-k\" x=\"140\" y=\"52\" text-anchor=\"end\">n // 2<\/text> <text class=\"fgd-k\" x=\"196\" y=\"52\" text-anchor=\"middle\">n % 2<\/text> <line class=\"fgd-ln\" x1=\"10\" y1=\"60\" x2=\"226\" y2=\"60\"/> <text class=\"fgd-t\" x=\"48\" y=\"84\" text-anchor=\"end\">13<\/text><text class=\"fgd-t\" x=\"62\" y=\"84\">÷ 2 =<\/text><text class=\"fgd-t\" x=\"140\" y=\"84\" text-anchor=\"end\">6<\/text> <rect class=\"fgd-rb\" x=\"181\" y=\"66\" width=\"30\" height=\"26\" rx=\"5\"/><text class=\"fgd-r\" x=\"196\" y=\"85\" text-anchor=\"middle\">1<\/text> <text class=\"fgd-t\" x=\"48\" y=\"116\" text-anchor=\"end\">6<\/text><text class=\"fgd-t\" x=\"62\" y=\"116\">÷ 2 =<\/text><text class=\"fgd-t\" x=\"140\" y=\"116\" text-anchor=\"end\">3<\/text> <rect class=\"fgd-rb\" x=\"181\" y=\"98\" width=\"30\" height=\"26\" rx=\"5\"/><text class=\"fgd-r\" x=\"196\" y=\"117\" text-anchor=\"middle\">0<\/text> <text class=\"fgd-t\" x=\"48\" y=\"148\" text-anchor=\"end\">3<\/text><text class=\"fgd-t\" x=\"62\" y=\"148\">÷ 2 =<\/text><text class=\"fgd-t\" x=\"140\" y=\"148\" text-anchor=\"end\">1<\/text> <rect class=\"fgd-rb\" x=\"181\" y=\"130\" width=\"30\" height=\"26\" rx=\"5\"/><text class=\"fgd-r\" x=\"196\" y=\"149\" text-anchor=\"middle\">1<\/text> <text class=\"fgd-t\" x=\"48\" y=\"180\" text-anchor=\"end\">1<\/text><text class=\"fgd-t\" x=\"62\" y=\"180\">÷ 2 =<\/text><text class=\"fgd-t\" x=\"140\" y=\"180\" text-anchor=\"end\">0<\/text> <rect class=\"fgd-rb\" x=\"181\" y=\"162\" width=\"30\" height=\"26\" rx=\"5\"/><text class=\"fgd-r\" x=\"196\" y=\"181\" text-anchor=\"middle\">1<\/text> <text class=\"fgd-m\" x=\"10\" y=\"206\">n is 0 now: stop.<\/text> <path class=\"fgd-ar\" d=\"M232 182V82\"/> <path class=\"fgd-af\" d=\"M232 70l-6 13h12z\"/> <text class=\"fgd-m\" x=\"244\" y=\"122\">read<\/text> <text class=\"fgd-m\" x=\"244\" y=\"138\">up<\/text> <text class=\"fgd-ans\" x=\"10\" y=\"228\">Read the remainders up: \"1101\"<\/text> <\/svg><\/div>\n<p><code>n<\/code> is 0 or more. <code>to_binary(0)<\/code> is <code>\"0\"<\/code>.<\/p>\n<pre><code class=\"lang-python\">def to_binary(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>to_binary(6)<\/code><\/td><td><code>\"110\"<\/code><\/td><\/tr><tr><td><code>to_binary(10)<\/code><\/td><td><code>\"1010\"<\/code><\/td><\/tr><tr><td><code>to_binary(1)<\/code><\/td><td><code>\"1\"<\/code><\/td><\/tr><tr><td><code>to_binary(0)<\/code><\/td><td><code>\"0\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Look at what <code>%<\/code> and <code>//<\/code> do to a binary number:<\/p>\n<ul><li><code>n % 2<\/code> is the <b>last<\/b> binary digit. 13 is <code>1101<\/code>, and <code>13 % 2<\/code> is <code>1<\/code>.<\/li><li><code>n // 2<\/code> <b>removes<\/b> the last digit. <code>13 // 2<\/code> is <code>6<\/code>, and 6 is <code>110<\/code>.<\/li><\/ul>\n<p>So: take the last digit, remove it, and do it again until <code>n<\/code> is 0. You get the digits from right to left, so put each new digit in <b>front<\/b> of the others: <code>bits = str(n % 2) + bits<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>A diamond <code>n == 0<\/code> first: True → return <code>\"0\"<\/code>.<br>Then <code>bits = \"\"<\/code> and a while loop <code>n &gt; 0<\/code>: inside it, <code>bits = str(n % 2) + bits<\/code> and <code>n = n // 2<\/code>. After the loop, return <code>bits<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>if n is 0: return \"0\"\nbits = \"\"\nwhile n &gt; 0:\n    put the remainder of n ÷ 2 in front of bits\n    n = n // 2\nreturn bits<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "0"
       ],
       "expect": "'0'"
      },
      {
       "args": [
        "1"
       ],
       "expect": "'1'"
      },
      {
       "args": [
        "2"
       ],
       "expect": "'10'"
      },
      {
       "args": [
        "5"
       ],
       "expect": "'101'"
      },
      {
       "args": [
        "6"
       ],
       "expect": "'110'"
      },
      {
       "args": [
        "10"
       ],
       "expect": "'1010'"
      },
      {
       "args": [
        "255"
       ],
       "expect": "'11111111'"
      },
      {
       "args": [
        "1024"
       ],
       "expect": "'10000000000'"
      }
     ]
    },
    {
     "num": 3,
     "title": "FizzBuzz List",
     "when": "homework",
     "stars": 2.0,
     "due": "2026-12-17 23:59",
     "speed": false,
     "fn": "fizzbuzz",
     "params": [
      "n"
     ],
     "html": "<p>Return a <b>list<\/b> of strings for the numbers 1, 2, …, n:<\/p>\n<ul><li>a number that can be divided by 3 <b>and<\/b> by 5 → <code>\"FizzBuzz\"<\/code><\/li><li>a number that can be divided by 3 → <code>\"Fizz\"<\/code><\/li><li>a number that can be divided by 5 → <code>\"Buzz\"<\/code><\/li><li>any other number → the number as a string, for example <code>\"7\"<\/code><\/li><\/ul>\n<p><code>n<\/code> is 0 or more. <code>fizzbuzz(0)<\/code> is the empty list <code>[]<\/code>.<\/p>\n<pre><code class=\"lang-python\">def fizzbuzz(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>fizzbuzz(5)<\/code><\/td><td><code>[\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]<\/code><\/td><\/tr><tr><td><code>fizzbuzz(1)<\/code><\/td><td><code>[\"1\"]<\/code><\/td><\/tr><tr><td><code>fizzbuzz(0)<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><code>fizzbuzz(15)<\/code> ends with <code>\"13\", \"14\", \"FizzBuzz\"<\/code>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Start with an empty list. Go over 1 to n. For each number, find the right string, and <code>append<\/code> it.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>result = []<\/code>. A for loop over <code>range(1, n + 1)<\/code>. Inside: diamonds in this order: <code>i % 15 == 0<\/code>? → <code>i % 3 == 0<\/code>? → <code>i % 5 == 0<\/code>? → else. Each path appends one string.<br>Why check 15 first? Because 15 can also be divided by 3, so the <code>\"Fizz\"<\/code> diamond would catch it.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>result = empty list\nfor i from 1 to n:\n    if i can be divided by 3 and by 5: add \"FizzBuzz\"\n    else if i can be divided by 3: add \"Fizz\"\n    else if i can be divided by 5: add \"Buzz\"\n    else: add str(i)\nreturn result<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "0"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "1"
       ],
       "expect": "['1']"
      },
      {
       "args": [
        "5"
       ],
       "expect": "['1', '2', 'Fizz', '4', 'Buzz']"
      },
      {
       "args": [
        "15"
       ],
       "expect": "['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']"
      }
     ]
    },
    {
     "num": 4,
     "title": "Letter Count",
     "when": "homework",
     "stars": 2.5,
     "due": "2026-12-17 23:59",
     "speed": false,
     "fn": "letter_count",
     "params": [
      "word"
     ],
     "html": "<p>Return a <b>dictionary<\/b>: each character of <code>word<\/code> is a key, and its value is how many times the character appears.<\/p>\n<pre><code class=\"lang-python\">def letter_count(word):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>letter_count(\"banana\")<\/code><\/td><td><code>{\"b\": 1, \"a\": 3, \"n\": 2}<\/code><\/td><\/tr><tr><td><code>letter_count(\"aaa\")<\/code><\/td><td><code>{\"a\": 3}<\/code><\/td><\/tr><tr><td><code>letter_count(\"\")<\/code><\/td><td><code>{}<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>The order of the keys does not matter: <code>{\"a\": 3, \"b\": 1, \"n\": 2}<\/code> is the same dictionary.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Start with an empty dictionary. Go over the characters. If a character is already a key, add 1 to its value. If not, add it with the value 1.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>counts = {}<\/code>. A for loop <code>ch<\/code> over <code>word<\/code>. Inside: a diamond <code>ch in counts<\/code>: True → <code>counts[ch] = counts[ch] + 1<\/code>, False → <code>counts[ch] = 1<\/code>. After the loop, return <code>counts<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>counts = empty dictionary\nfor each character ch in word:\n    if ch is a key of counts: add 1 to counts[ch]\n    else: counts[ch] = 1\nreturn counts<\/code><\/pre>\n<p>A shorter way: <code>counts[ch] = counts.get(ch, 0) + 1<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "'banana'"
       ],
       "expect": "{'b': 1, 'a': 3, 'n': 2}"
      },
      {
       "args": [
        "'aaa'"
       ],
       "expect": "{'a': 3}"
      },
      {
       "args": [
        "''"
       ],
       "expect": "{}"
      },
      {
       "args": [
        "'abc'"
       ],
       "expect": "{'a': 1, 'b': 1, 'c': 1}"
      },
      {
       "args": [
        "'hello world'"
       ],
       "expect": "{'h': 1, 'e': 1, 'l': 3, 'o': 2, ' ': 1, 'w': 1, 'r': 1, 'd': 1}"
      }
     ]
    },
    {
     "num": 5,
     "title": "Rotate a List",
     "when": "homework",
     "stars": 3.0,
     "due": "2026-12-17 23:59",
     "speed": false,
     "fn": "rotate",
     "params": [
      "nums",
      "k"
     ],
     "html": "<p>Move every item of <code>nums<\/code> <b>k places to the right<\/b>. An item that falls off the end comes back at the start, like seats around a round table.<\/p>\n<p><code>rotate([1, 2, 3, 4, 5], 2)<\/code> is <code>[4, 5, 1, 2, 3]<\/code>.<\/p>\n<p>Return a <b>new<\/b> list and do not change <code>nums<\/code>. <code>k<\/code> is 0 or more, and it can be bigger than the length of the list. An empty list gives an empty list.<\/p>\n<pre><code class=\"lang-python\">def rotate(nums, k):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>rotate([1, 2, 3, 4, 5], 2)<\/code><\/td><td><code>[4, 5, 1, 2, 3]<\/code><\/td><\/tr><tr><td><code>rotate([1, 2, 3, 4, 5], 0)<\/code><\/td><td><code>[1, 2, 3, 4, 5]<\/code><\/td><\/tr><tr><td><code>rotate([1, 2, 3, 4, 5], 7)<\/code><\/td><td><code>[4, 5, 1, 2, 3]<\/code><\/td><\/tr><tr><td><code>rotate([], 3)<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The item at index <code>i<\/code> goes to index <code>(i + k) % n<\/code>, where <code>n<\/code> is the length. <code>%<\/code> makes the index wrap around to the start. This is the same idea as a <b>circular queue<\/b>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>n = len(nums)<\/code>. If <code>n == 0<\/code>, return <code>[]<\/code>.<br>Make a list of n zeros: <code>result = [0] * n<\/code>. A for loop <code>i<\/code> over <code>range(n)<\/code>: inside, <code>result[(i + k) % n] = nums[i]<\/code>. Return <code>result<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>n = length of nums\nif n is 0: return []\nresult = a list of n zeros\nfor i from 0 to n - 1:\n    result[(i + k) % n] = nums[i]\nreturn result<\/code><\/pre>\n<p>Another way: with <code>k = k % n<\/code>, the answer is <code>nums[n - k:] + nums[:n - k]<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 2, 3, 4, 5]",
        "2"
       ],
       "expect": "[4, 5, 1, 2, 3]"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5]",
        "0"
       ],
       "expect": "[1, 2, 3, 4, 5]"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5]",
        "5"
       ],
       "expect": "[1, 2, 3, 4, 5]"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5]",
        "7"
       ],
       "expect": "[4, 5, 1, 2, 3]"
      },
      {
       "args": [
        "[1, 2, 3]",
        "1"
       ],
       "expect": "[3, 1, 2]"
      },
      {
       "args": [
        "[9]",
        "4"
       ],
       "expect": "[9]"
      },
      {
       "args": [
        "[]",
        "3"
       ],
       "expect": "[]"
      }
     ]
    },
    {
     "num": 6,
     "title": "Top Word",
     "when": "homework",
     "stars": 3.5,
     "due": "2026-12-17 23:59",
     "speed": false,
     "fn": "top_word",
     "params": [
      "text"
     ],
     "html": "<p><code>text<\/code> has words in small letters, with one space between them. Return a <b>tuple<\/b> <code>(word, count)<\/code>: the word that appears the most, and how many times.<\/p>\n<p>If two words appear the same number of times, return the one that appears <b>first<\/b> in the text. <code>text<\/code> always has at least one word.<\/p>\n<pre><code class=\"lang-python\">def top_word(text):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>top_word(\"the cat and the hat\")<\/code><\/td><td><code>(\"the\", 2)<\/code><\/td><\/tr><tr><td><code>top_word(\"to be or not to be\")<\/code><\/td><td><code>(\"to\", 2)<\/code><\/td><\/tr><tr><td><code>top_word(\"hello\")<\/code><\/td><td><code>(\"hello\", 1)<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In <code>\"to be or not to be\"<\/code>, both <code>\"to\"<\/code> and <code>\"be\"<\/code> appear 2 times. <code>\"to\"<\/code> comes first, so the answer is <code>(\"to\", 2)<\/code>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Two loops. The first loop counts every word in a dictionary (like problem 4, but with <code>text.split()<\/code>). The second loop finds the biggest count.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Loop 1: <code>for w in words:<\/code> count into <code>counts<\/code>.<br>Loop 2: <code>best = words[0]<\/code>. <code>for w in words:<\/code> a diamond <code>counts[w] &gt; counts[best]<\/code> → <code>best = w<\/code>.<br>Going over <code>words<\/code> (not over the dictionary) in loop 2, and using <code>&gt;<\/code> (not <code>&gt;=<\/code>), keeps the first word when there is a tie.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>words = text.split()\ncounts = empty dictionary\nfor each w in words: add 1 to counts[w]\nbest = the first word\nfor each w in words:\n    if counts[w] &gt; counts[best]: best = w\nreturn (best, counts[best])<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "'the cat and the hat'"
       ],
       "expect": "('the', 2)"
      },
      {
       "args": [
        "'to be or not to be'"
       ],
       "expect": "('to', 2)"
      },
      {
       "args": [
        "'hello'"
       ],
       "expect": "('hello', 1)"
      },
      {
       "args": [
        "'a b c'"
       ],
       "expect": "('a', 1)"
      },
      {
       "args": [
        "'b a b a a'"
       ],
       "expect": "('a', 3)"
      },
      {
       "args": [
        "'x y y x'"
       ],
       "expect": "('x', 2)"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 02, Problem 1 (in class) - Harshad Number\n\nWrite the body of the function below. Save this file as lab02_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 1\n\"\"\"\n\n\ndef is_harshad(n):\n    \"\"\"Return True if n can be divided by the sum of its digits, else False.\n\n    is_harshad(18) -> True   (1 + 8 = 9, and 18 % 9 == 0)\n    is_harshad(19) -> False\n    \"\"\"\n",
    "2": "\"\"\"\nLab 02, Problem 2 (in class) - To Binary\n\nWrite the body of the function below. Save this file as lab02_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 2\n\"\"\"\n\n\ndef to_binary(n):\n    \"\"\"Return the binary digits of n (0 or more) as a string. Do not use bin().\n\n    to_binary(6) -> \"110\"\n    to_binary(0) -> \"0\"\n    \"\"\"\n",
    "3": "\"\"\"\nLab 02, Problem 3 (homework) - FizzBuzz List\n\nWrite the body of the function below. Save this file as lab02_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 3\n\"\"\"\n\n\ndef fizzbuzz(n):\n    \"\"\"Return a list of strings for 1 .. n: \"Fizz\", \"Buzz\", \"FizzBuzz\" or the number.\n\n    fizzbuzz(5) -> [\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]\n    \"\"\"\n",
    "4": "\"\"\"\nLab 02, Problem 4 (homework) - Letter Count\n\nWrite the body of the function below. Save this file as lab02_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 4\n\"\"\"\n\n\ndef letter_count(word):\n    \"\"\"Return a dictionary: each character of word -> how many times it appears.\n\n    letter_count(\"banana\") -> {\"b\": 1, \"a\": 3, \"n\": 2}\n    \"\"\"\n",
    "5": "\"\"\"\nLab 02, Problem 5 (homework) - Rotate a List\n\nWrite the body of the function below. Save this file as lab02_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 5\n\"\"\"\n\n\ndef rotate(nums, k):\n    \"\"\"Return a new list with every item moved k places to the right (wrapping around).\n\n    rotate([1, 2, 3, 4, 5], 2) -> [4, 5, 1, 2, 3]\n    Do not change nums.\n    \"\"\"\n",
    "6": "\"\"\"\nLab 02, Problem 6 (homework) - Top Word\n\nWrite the body of the function below. Save this file as lab02_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 6\n\"\"\"\n\n\ndef top_word(text):\n    \"\"\"Return a tuple (word, count) for the word that appears the most.\n    On a tie, the word that appears first in text.\n\n    top_word(\"the cat and the hat\") -> (\"the\", 2)\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 02. Do not edit this file.\n\nEach problem has its own file: lab02_p1.py ... lab02_p6.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab02.py\nRun one problem only:  python test_lab02.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\nPROBLEMS = [\n    (\"is_harshad\", [\n        ((18,), True),\n        ((19,), False),\n        ((21,), True),\n        ((1,), True),\n        ((10,), True),\n        ((11,), False),\n        ((99,), False),\n        ((100,), True),\n        ((1729,), True),\n        ((1730,), False),\n    ]),\n    (\"to_binary\", [\n        ((0,), \"0\"),\n        ((1,), \"1\"),\n        ((2,), \"10\"),\n        ((5,), \"101\"),\n        ((6,), \"110\"),\n        ((10,), \"1010\"),\n        ((255,), \"11111111\"),\n        ((1024,), \"10000000000\"),\n    ]),\n    (\"fizzbuzz\", [\n        ((0,), []),\n        ((1,), [\"1\"]),\n        ((5,), [\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]),\n        ((15,), [\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\", \"Fizz\", \"7\", \"8\", \"Fizz\", \"Buzz\",\n                 \"11\", \"Fizz\", \"13\", \"14\", \"FizzBuzz\"]),\n    ]),\n    (\"letter_count\", [\n        ((\"banana\",), {\"b\": 1, \"a\": 3, \"n\": 2}),\n        ((\"aaa\",), {\"a\": 3}),\n        ((\"\",), {}),\n        ((\"abc\",), {\"a\": 1, \"b\": 1, \"c\": 1}),\n        ((\"hello world\",), {\"h\": 1, \"e\": 1, \"l\": 3, \"o\": 2, \" \": 1, \"w\": 1, \"r\": 1, \"d\": 1}),\n    ]),\n    (\"rotate\", [\n        (([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3]),\n        (([1, 2, 3, 4, 5], 0), [1, 2, 3, 4, 5]),\n        (([1, 2, 3, 4, 5], 5), [1, 2, 3, 4, 5]),\n        (([1, 2, 3, 4, 5], 7), [4, 5, 1, 2, 3]),\n        (([1, 2, 3], 1), [3, 1, 2]),\n        (([9], 4), [9]),\n        (([], 3), []),\n    ]),\n    (\"top_word\", [\n        ((\"the cat and the hat\",), (\"the\", 2)),\n        ((\"to be or not to be\",), (\"to\", 2)),\n        ((\"hello\",), (\"hello\", 1)),\n        ((\"a b c\",), (\"a\", 1)),\n        ((\"b a b a a\",), (\"a\", 3)),\n        ((\"x y y x\",), (\"x\", 2)),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab02_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab02_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab02_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab02_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab02_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            got = func(*copy.deepcopy(args))\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab02.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n"
  },
  "lab03": {
   "id": "lab03",
   "title": "Lab 03 — Counting steps and Big-O",
   "intro": "<p><b>Goal:<\/b> count how much work a function does, and write code that stays fast when the input is big.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 3 (graphs with matplotlib, counting steps, Big-O, measuring time with <code>timeit<\/code>).<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<ol><li>Read the problem. Write down the <b>inputs<\/b> (parameters) and the <b>output<\/b> (what you return).<\/li><li>Work out 2–3 examples by hand. For the \"steps\" problems, count the steps on paper too.<\/li><li>Write the Python. Each problem has its own file: <code>lab03_p1.py<\/code> for problem 1, <code>lab03_p2.py<\/code> for problem 2, and so on.<\/li><li><p>Run the tests. <b>On the website:<\/b> open <b>Lab 03 · Python<\/b> on the Roadmap, open a problem, upload your file and press <b>Run problem N<\/b>. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab03.py<\/code>, then run:<\/p>\n<pre><code>python test_lab03.py        # all problems you have files for\npython test_lab03.py 5      # only problem 5<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line and fix. A <code>TOO SLOW<\/code> line means your answer may be right, but your code needs too many steps for a big input. Think about Big-O.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>The tests do <b>not<\/b> need matplotlib. Drawing graphs is for practice (see \"Draw it\" under problems 1 and 2).<\/li><li>Problems 5 and 6 have one <b>big<\/b> test (100,000 numbers). Each problem must finish in 5 seconds.<\/li><li>Do not edit <code>test_lab03.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>When<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1, 2<\/td><td><b>In class<\/b><\/td><td><code>lab03_p1.py<\/code>, <code>lab03_p2.py<\/code><\/td><\/tr><tr><td>3, 4, 5, 6<\/td><td><b>Homework<\/b><\/td><td><code>lab03_p3.py<\/code>, <code>lab03_p4.py<\/code>, <code>lab03_p5.py<\/code>, <code>lab03_p6.py<\/code><\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Count the Pairs",
     "when": "in class",
     "stars": 1.5,
     "due": "2026-12-24 16:00",
     "speed": false,
     "fn": "count_pairs",
     "params": [
      "n"
     ],
     "html": "<p>This code looks at every <b>pair<\/b> of positions <code>i<\/code> and <code>j<\/code> with <code>i &lt; j<\/code>:<\/p>\n<pre><code class=\"lang-python\">for i in range(n):\n    for j in range(i + 1, n):\n        ...   # one step<\/code><\/pre>\n<p>Return how many steps it does for a given <code>n<\/code>. Use the two loops and count. (For fun: can you find a formula after?)<\/p>\n<pre><code class=\"lang-python\">def count_pairs(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_pairs(0)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>count_pairs(2)<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>count_pairs(4)<\/code><\/td><td><code>6<\/code><\/td><\/tr><tr><td><code>count_pairs(10)<\/code><\/td><td><code>45<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><b>Draw it (optional):<\/b> make <code>xs = list(range(1, 51))<\/code> and <code>ys = [count_pairs(n) for n in xs]<\/code>, then <code>plt.plot(xs, ys)<\/code>. The curve bends up: this is <b>O(N²)<\/b>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Start a counter at 0. Put <code>count = count + 1<\/code> where the <code>...<\/code> is. Return the counter after both loops.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>count = 0<\/code> · <code>for i in range(n):<\/code> · inside it <code>for j in range(i + 1, n):<\/code> · inside that <code>count = count + 1<\/code> · after the loops <code>return count<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>count = 0\nfor i from 0 to n - 1:\n    for j from i + 1 to n - 1:\n        count = count + 1\nreturn count<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "0"
       ],
       "expect": "0"
      },
      {
       "args": [
        "1"
       ],
       "expect": "0"
      },
      {
       "args": [
        "2"
       ],
       "expect": "1"
      },
      {
       "args": [
        "4"
       ],
       "expect": "6"
      },
      {
       "args": [
        "10"
       ],
       "expect": "45"
      },
      {
       "args": [
        "100"
       ],
       "expect": "4950"
      }
     ]
    },
    {
     "num": 2,
     "title": "Linear Search with Steps",
     "when": "in class",
     "stars": 2.0,
     "due": "2026-12-24 16:00",
     "speed": false,
     "fn": "linear_search",
     "params": [
      "nums",
      "target"
     ],
     "html": "<p>Look for <code>target<\/code> in the list <code>nums<\/code>, from the first item to the last. Each item you look at is <b>one step<\/b>.<\/p>\n<p>Return a <b>tuple<\/b> <code>(index, steps)<\/code>: the index where you found <code>target<\/code> (the first one), and how many items you looked at. If <code>target<\/code> is not in the list, return <code>(-1, steps)<\/code>.<\/p>\n<p>Do not use <code>nums.index()<\/code> or <code>in<\/code>: use a loop.<\/p>\n<pre><code class=\"lang-python\">def linear_search(nums, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>linear_search([4, 8, 1, 9], 1)<\/code><\/td><td><code>(2, 3)<\/code><\/td><\/tr><tr><td><code>linear_search([4, 8, 1, 9], 4)<\/code><\/td><td><code>(0, 1)<\/code><\/td><\/tr><tr><td><code>linear_search([4, 8, 1, 9], 7)<\/code><\/td><td><code>(-1, 4)<\/code><\/td><\/tr><tr><td><code>linear_search([], 7)<\/code><\/td><td><code>(-1, 0)<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><b>Draw it (optional):<\/b> for N = 10, 20, … 100, search for a number that is not in <code>list(range(N))<\/code>, and plot the steps against N. The line is straight: this is <b>O(N)<\/b>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Go over the indexes. Add 1 to <code>steps<\/code> before you compare. When the item is <code>target<\/code>, return at once.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>steps = 0<\/code> · <code>for i in range(len(nums)):<\/code> · <code>steps = steps + 1<\/code> · <code>if nums[i] == target: return (i, steps)<\/code> · after the loop <code>return (-1, steps)<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>steps = 0\nfor each index i of nums:\n    steps = steps + 1\n    if nums[i] is target: return (i, steps)\nreturn (-1, steps)<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "[4, 8, 1, 9]",
        "1"
       ],
       "expect": "(2, 3)"
      },
      {
       "args": [
        "[4, 8, 1, 9]",
        "4"
       ],
       "expect": "(0, 1)"
      },
      {
       "args": [
        "[4, 8, 1, 9]",
        "9"
       ],
       "expect": "(3, 4)"
      },
      {
       "args": [
        "[4, 8, 1, 9]",
        "7"
       ],
       "expect": "(-1, 4)"
      },
      {
       "args": [
        "[]",
        "7"
       ],
       "expect": "(-1, 0)"
      },
      {
       "args": [
        "[5, 5, 5]",
        "5"
       ],
       "expect": "(0, 1)"
      }
     ]
    },
    {
     "num": 3,
     "title": "Halvings",
     "when": "homework",
     "stars": 1.5,
     "due": "2026-12-31 23:59",
     "speed": false,
     "fn": "halvings",
     "params": [
      "n"
     ],
     "html": "<p>Start with <code>n<\/code>. Divide it by 2 (with <code>//<\/code>) again and again until it is 1. Return how many times you divided.<\/p>\n<p>This number grows very slowly: it is about <b>log₂ n<\/b>. Binary search (problem 4) works the same way.<\/p>\n<pre><code class=\"lang-python\">def halvings(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>halvings(1)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>halvings(8)<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>halvings(10)<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>halvings(1000000)<\/code><\/td><td><code>19<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><code>n<\/code> is 1 or more. <code>10 → 5 → 2 → 1<\/code> is 3 times.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>A while loop that runs while <code>n &gt; 1<\/code>. Each time, halve <code>n<\/code> and add 1 to the count.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>count = 0<\/code> · <code>while n &gt; 1:<\/code> · <code>n = n // 2<\/code> and <code>count = count + 1<\/code> · after the loop <code>return count<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>count = 0\nwhile n &gt; 1:\n    n = n // 2\n    count = count + 1\nreturn count<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "1"
       ],
       "expect": "0"
      },
      {
       "args": [
        "2"
       ],
       "expect": "1"
      },
      {
       "args": [
        "8"
       ],
       "expect": "3"
      },
      {
       "args": [
        "10"
       ],
       "expect": "3"
      },
      {
       "args": [
        "1023"
       ],
       "expect": "9"
      },
      {
       "args": [
        "1024"
       ],
       "expect": "10"
      },
      {
       "args": [
        "1000000"
       ],
       "expect": "19"
      }
     ]
    },
    {
     "num": 4,
     "title": "Binary Search with Steps",
     "when": "homework",
     "stars": 3.0,
     "due": "2026-12-31 23:59",
     "speed": false,
     "fn": "binary_search",
     "params": [
      "nums",
      "target"
     ],
     "html": "<p><code>nums<\/code> is <b>sorted<\/b> from small to big, with no repeated numbers. Find <code>target<\/code> with <b>binary search<\/b>:<\/p>\n<ul><li>Keep two ends: <code>lo = 0<\/code> and <code>hi = len(nums) - 1<\/code>.<\/li><li><p>While <code>lo &lt;= hi<\/code>: look at the middle <code>mid = (lo + hi) // 2<\/code>. That is <b>one step<\/b>.<\/p>\n<ul><li>If <code>nums[mid]<\/code> is <code>target<\/code>, you found it.<\/li><li>If <code>nums[mid]<\/code> is smaller than <code>target<\/code>, the answer can only be on the right: <code>lo = mid + 1<\/code>.<\/li><li>Else it can only be on the left: <code>hi = mid - 1<\/code>.<\/li><\/ul><\/li><\/ul>\n<p>Return a <b>tuple<\/b> <code>(index, steps)<\/code>. If <code>target<\/code> is not there, return <code>(-1, steps)<\/code>.<\/p>\n<pre><code class=\"lang-python\">def binary_search(nums, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>binary_search([1, 3, 5, 7, 9, 11, 13], 7)<\/code><\/td><td><code>(3, 1)<\/code><\/td><\/tr><tr><td><code>binary_search([1, 3, 5, 7, 9, 11, 13], 11)<\/code><\/td><td><code>(5, 2)<\/code><\/td><\/tr><tr><td><code>binary_search([1, 3, 5, 7, 9, 11, 13], 4)<\/code><\/td><td><code>(-1, 3)<\/code><\/td><\/tr><tr><td><code>binary_search([], 4)<\/code><\/td><td><code>(-1, 0)<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>For 1,000,000 numbers, linear search can need 1,000,000 steps. Binary search needs at most 20: <b>O(log N)<\/b>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Each step looks at the middle and throws away half of what is left. Count one step each time you compute <code>mid<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>lo, hi, steps = 0, len(nums) - 1, 0<\/code> · <code>while lo &lt;= hi:<\/code> · <code>mid = (lo + hi) // 2<\/code> · <code>steps += 1<\/code> · three cases: <code>==<\/code> → <code>return (mid, steps)<\/code>, <code>&lt;<\/code> → <code>lo = mid + 1<\/code>, else <code>hi = mid - 1<\/code> · after the loop <code>return (-1, steps)<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>lo = 0, hi = last index, steps = 0\nwhile lo &lt;= hi:\n    mid = (lo + hi) // 2\n    steps = steps + 1\n    if nums[mid] == target: return (mid, steps)\n    if nums[mid] &lt; target: lo = mid + 1\n    else: hi = mid - 1\nreturn (-1, steps)<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "7"
       ],
       "expect": "(3, 1)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "11"
       ],
       "expect": "(5, 2)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "1"
       ],
       "expect": "(0, 3)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "13"
       ],
       "expect": "(6, 3)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "4"
       ],
       "expect": "(-1, 3)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "20"
       ],
       "expect": "(-1, 3)"
      },
      {
       "args": [
        "[]",
        "4"
       ],
       "expect": "(-1, 0)"
      },
      {
       "args": [
        "[5]",
        "5"
       ],
       "expect": "(0, 1)"
      }
     ]
    },
    {
     "num": 5,
     "title": "Has a Duplicate?",
     "when": "homework",
     "stars": 3.0,
     "due": "2026-12-31 23:59",
     "speed": true,
     "fn": "has_duplicate",
     "params": [
      "nums"
     ],
     "html": "<p>Return <code>True<\/code> if some number appears <b>more than once<\/b> in <code>nums<\/code>, else <code>False<\/code>.<\/p>\n<p>The big test has 100,000 numbers and must finish in 5 seconds. Comparing every pair is O(N²): about 5,000,000,000 comparisons. That is too slow. Find an <b>O(N)<\/b> way.<\/p>\n<pre><code class=\"lang-python\">def has_duplicate(nums):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>has_duplicate([3, 1, 4, 1, 5])<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>has_duplicate([3, 1, 4])<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>has_duplicate([])<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>has_duplicate([7, 7])<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Remember the numbers you have already seen. <code>x in seen<\/code> is O(1) when <code>seen<\/code> is a <b>set<\/b> or a <b>dictionary<\/b>, but O(N) when it is a list.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>seen = set()<\/code> · <code>for x in nums:<\/code> · if <code>x in seen<\/code>: return <code>True<\/code> · else <code>seen.add(x)<\/code> · after the loop return <code>False<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>seen = empty set\nfor each x in nums:\n    if x is in seen: return True\n    add x to seen\nreturn False<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "[3, 1, 4, 1, 5]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[3, 1, 4]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[7, 7]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5, 6, 7, 8, 9, 1]"
       ],
       "expect": "True"
      }
     ]
    },
    {
     "num": 6,
     "title": "Two Sum",
     "when": "homework",
     "stars": 3.5,
     "due": "2026-12-31 23:59",
     "speed": true,
     "fn": "two_sum",
     "params": [
      "nums",
      "target"
     ],
     "html": "<p>Find two <b>different positions<\/b> <code>i &lt; j<\/code> with <code>nums[i] + nums[j] == target<\/code>. Return the tuple <code>(i, j)<\/code>.<\/p>\n<p>If there are many answers, return the one with the <b>smallest <code>j<\/code><\/b>. If that <code>j<\/code> has many <code>i<\/code>, return the <b>smallest <code>i<\/code><\/b>. If there is no answer, return <code>(-1, -1)<\/code>.<\/p>\n<p>The big test has 100,000 numbers: checking every pair is too slow. Find an <b>O(N)<\/b> way.<\/p>\n<pre><code class=\"lang-python\">def two_sum(nums, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>two_sum([2, 7, 11, 15], 9)<\/code><\/td><td><code>(0, 1)<\/code><\/td><\/tr><tr><td><code>two_sum([3, 2, 4], 6)<\/code><\/td><td><code>(1, 2)<\/code><\/td><\/tr><tr><td><code>two_sum([3, 3, 3], 6)<\/code><\/td><td><code>(0, 1)<\/code><\/td><\/tr><tr><td><code>two_sum([1, 2], 7)<\/code><\/td><td><code>(-1, -1)<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Go from left to right. At position <code>j<\/code>, the partner you need is <code>target - nums[j]<\/code>. Keep a <b>dictionary<\/b> from a number to the <b>first<\/b> index where you saw it. Then \"have I seen the partner?\" is one O(1) look-up.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>first = {}<\/code> · <code>for j in range(len(nums)):<\/code> · <code>need = target - nums[j]<\/code> · if <code>need in first<\/code>: <code>return (first[need], j)<\/code> · if <code>nums[j]<\/code> is not in <code>first<\/code> yet: <code>first[nums[j]] = j<\/code> · after the loop <code>return (-1, -1)<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>first = empty dictionary\nfor j from 0 to the last index:\n    need = target - nums[j]\n    if need is a key of first: return (first[need], j)\n    if nums[j] is not a key of first: first[nums[j]] = j\nreturn (-1, -1)<\/code><\/pre>\n<p>Check the order: look for the partner <b>before<\/b> you add <code>nums[j]<\/code>, so <code>i<\/code> and <code>j<\/code> are never the same position.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[2, 7, 11, 15]",
        "9"
       ],
       "expect": "(0, 1)"
      },
      {
       "args": [
        "[3, 2, 4]",
        "6"
       ],
       "expect": "(1, 2)"
      },
      {
       "args": [
        "[3, 3, 3]",
        "6"
       ],
       "expect": "(0, 1)"
      },
      {
       "args": [
        "[1, 2]",
        "7"
       ],
       "expect": "(-1, -1)"
      },
      {
       "args": [
        "[]",
        "7"
       ],
       "expect": "(-1, -1)"
      },
      {
       "args": [
        "[5, 1, 4, 0, 1]",
        "5"
       ],
       "expect": "(1, 2)"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 03, Problem 1 (in class) - Count the Pairs\n\nWrite the body of the function below. Save this file as lab03_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 1\n\"\"\"\n\n\ndef count_pairs(n):\n    \"\"\"Return how many steps the two loops do: every pair i < j is one step.\n\n    count_pairs(4) -> 6\n    count_pairs(10) -> 45\n    \"\"\"\n",
    "2": "\"\"\"\nLab 03, Problem 2 (in class) - Linear Search with Steps\n\nWrite the body of the function below. Save this file as lab03_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 2\n\"\"\"\n\n\ndef linear_search(nums, target):\n    \"\"\"Return (index, steps): where target is (-1 if not there), and how many items you looked at.\n\n    linear_search([4, 8, 1, 9], 1) -> (2, 3)\n    linear_search([4, 8, 1, 9], 7) -> (-1, 4)\n    \"\"\"\n",
    "3": "\"\"\"\nLab 03, Problem 3 (homework) - Halvings\n\nWrite the body of the function below. Save this file as lab03_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 3\n\"\"\"\n\n\ndef halvings(n):\n    \"\"\"Return how many times you divide n by 2 (with //) until it is 1.\n\n    halvings(8) -> 3\n    halvings(10) -> 3\n    \"\"\"\n",
    "4": "\"\"\"\nLab 03, Problem 4 (homework) - Binary Search with Steps\n\nWrite the body of the function below. Save this file as lab03_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 4\n\"\"\"\n\n\ndef binary_search(nums, target):\n    \"\"\"nums is sorted. Return (index, steps) found with binary search.\n\n    binary_search([1, 3, 5, 7, 9, 11, 13], 11) -> (5, 2)\n    binary_search([1, 3, 5, 7, 9, 11, 13], 4) -> (-1, 3)\n    \"\"\"\n",
    "5": "\"\"\"\nLab 03, Problem 5 (homework) - Has a Duplicate?\n\nWrite the body of the function below. Save this file as lab03_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 5\n\"\"\"\n\n\ndef has_duplicate(nums):\n    \"\"\"Return True if some number appears more than once in nums. Must be fast: O(N).\n\n    has_duplicate([3, 1, 4, 1, 5]) -> True\n    has_duplicate([3, 1, 4]) -> False\n    \"\"\"\n",
    "6": "\"\"\"\nLab 03, Problem 6 (homework) - Two Sum\n\nWrite the body of the function below. Save this file as lab03_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 6\n\"\"\"\n\n\ndef two_sum(nums, target):\n    \"\"\"Return (i, j) with i < j and nums[i] + nums[j] == target (smallest j, then smallest i). Must be fast: O(N).\n\n    two_sum([2, 7, 11, 15], 9) -> (0, 1)\n    two_sum([1, 2], 7) -> (-1, -1)\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 03. Do not edit this file.\n\nEach problem has its own file: lab03_p1.py ... lab03_p6.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab03.py\nRun one problem only:  python test_lab03.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport threading\nimport time\nimport traceback\n\n\n# Big inputs for problems 5 and 6: 100,000 different numbers (7919 * i % 100003, a prime, never repeats).\nBIG = [(i * 7919) % 100003 for i in range(100000)]\nBIG_DUP = BIG[:-1] + [BIG[-2]]          # the only repeat is at the very end\n\n# Each problem must finish in TIME_LIMIT seconds (the same limit as the website).\nTIME_LIMIT = 5\n\n# (function name, list of (arguments, expected return value))\nPROBLEMS = [\n    (\"count_pairs\", [\n        ((0,), 0),\n        ((1,), 0),\n        ((2,), 1),\n        ((4,), 6),\n        ((10,), 45),\n        ((100,), 4950),\n    ]),\n    (\"linear_search\", [\n        (([4, 8, 1, 9], 1), (2, 3)),\n        (([4, 8, 1, 9], 4), (0, 1)),\n        (([4, 8, 1, 9], 9), (3, 4)),\n        (([4, 8, 1, 9], 7), (-1, 4)),\n        (([], 7), (-1, 0)),\n        (([5, 5, 5], 5), (0, 1)),\n    ]),\n    (\"halvings\", [\n        ((1,), 0),\n        ((2,), 1),\n        ((8,), 3),\n        ((10,), 3),\n        ((1023,), 9),\n        ((1024,), 10),\n        ((1000000,), 19),\n    ]),\n    (\"binary_search\", [\n        (([1, 3, 5, 7, 9, 11, 13], 7), (3, 1)),\n        (([1, 3, 5, 7, 9, 11, 13], 11), (5, 2)),\n        (([1, 3, 5, 7, 9, 11, 13], 1), (0, 3)),\n        (([1, 3, 5, 7, 9, 11, 13], 13), (6, 3)),\n        (([1, 3, 5, 7, 9, 11, 13], 4), (-1, 3)),\n        (([1, 3, 5, 7, 9, 11, 13], 20), (-1, 3)),\n        (([], 4), (-1, 0)),\n        (([5], 5), (0, 1)),\n        ((list(range(0, 2000000, 2)), 1999998), (999999, 20)),\n    ]),\n    (\"has_duplicate\", [\n        (([3, 1, 4, 1, 5],), True),\n        (([3, 1, 4],), False),\n        (([],), False),\n        (([7, 7],), True),\n        (([1, 2, 3, 4, 5, 6, 7, 8, 9, 1],), True),\n        ((BIG,), False),\n        ((BIG_DUP,), True),\n    ]),\n    (\"two_sum\", [\n        (([2, 7, 11, 15], 9), (0, 1)),\n        (([3, 2, 4], 6), (1, 2)),\n        (([3, 3, 3], 6), (0, 1)),\n        (([1, 2], 7), (-1, -1)),\n        (([], 7), (-1, -1)),\n        (([5, 1, 4, 0, 1], 5), (1, 2)),\n        ((BIG, 128735), (49995, 49999)),\n        ((BIG, 200009), (-1, -1)),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef short(value):\n    \"\"\"repr(), but a big list is shown as <a list of N numbers>.\"\"\"\n    if isinstance(value, list) and len(value) > 20:\n        return \"<a list of %d numbers>\" % len(value)\n    return repr(value)\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(short(a) for a in args))\n\n\nclass TooSlow(Exception):\n    pass\n\n\ndef call_limited(func, args, deadline):\n    \"\"\"Call func(*args). On a computer, stop waiting when the time is up.\n\n    On the website (sys.platform == \"emscripten\") the page stops slow code itself.\n    \"\"\"\n    if sys.platform == \"emscripten\":\n        return func(*args)\n    box = {}\n\n    def work():\n        try:\n            box[\"value\"] = func(*args)\n        except BaseException as error:  # passed back to the caller below\n            box[\"error\"] = error\n\n    worker = threading.Thread(target=work, daemon=True)\n    worker.start()\n    worker.join(max(0.0, deadline - time.time()))\n    if worker.is_alive():\n        raise TooSlow()\n    if \"error\" in box:\n        raise box[\"error\"]\n    return box[\"value\"]\n\n\ndef load(number):\n    \"\"\"Import lab03_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab03_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab03_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab03_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab03_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    deadline = time.time() + TIME_LIMIT\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            got = call_limited(func, copy.deepcopy(args), deadline)\n        except TooSlow:\n            print(\"%-24s TOO SLOW (stopped after %d seconds at %s)\"\n                  % (title, TIME_LIMIT, call_text(name, args)))\n            print(\"    Your code needs too many steps for a big input. Think about Big-O:\")\n            print(\"    is there a loop inside a loop, or `in` on a list inside a loop?\")\n            return False\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %s, got %s\"\n                            % (call_text(name, args), short(expected), short(got)))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab03.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n"
  },
  "lab04": {
   "id": "lab04",
   "title": "Lab 04 — Classes and objects",
   "intro": "<p><b>Goal:<\/b> write your own classes, and build the first data structures of the course: a stack, a circular queue and a hash table.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>class<\/b>. The test file makes objects from your class, calls the methods, and checks what they <code>return<\/code>.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 4 (classes and objects, methods, objects that hold a list, inheritance).<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<ol><li>Read the problem. Write down the <b>attributes<\/b> (what each object remembers, set in <code>__init__<\/code>) and the <b>methods<\/b> (what each one returns).<\/li><li>Work out an example by hand: make an object, call the methods one by one, and write down what each returns.<\/li><li>Write the Python. Each problem has its own file: <code>lab04_p1.py<\/code> for problem 1, and so on.<\/li><li><p>Run the tests. <b>On the website:<\/b> open <b>Lab 04 · Python<\/b> on the Roadmap, open a problem, upload your file and press <b>Run problem N<\/b>. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab04.py<\/code>, then run:<\/p>\n<pre><code>python test_lab04.py        # all problems you have files for\npython test_lab04.py 4      # only problem 4<\/code><\/pre><\/li><li>A <code>FAIL<\/code> line shows every step of the test, then what went wrong: <code>s = Stack(); s.push(3); s.pop() -&gt; expected 3, got None<\/code>.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Every method has <code>self<\/code> as its first parameter.<\/li><li>Keep the class name and the method names exactly as written.<\/li><li>Do not edit <code>test_lab04.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>When<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1, 2<\/td><td><b>In class<\/b><\/td><td><code>lab04_p1.py<\/code>, <code>lab04_p2.py<\/code><\/td><\/tr><tr><td>3, 4, 5, 6<\/td><td><b>Homework<\/b><\/td><td><code>lab04_p3.py<\/code>, <code>lab04_p4.py<\/code>, <code>lab04_p5.py<\/code>, <code>lab04_p6.py<\/code><\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Rectangle",
     "when": "in class",
     "stars": 1.5,
     "due": "2027-01-07 16:00",
     "speed": false,
     "kind": "class",
     "fn": "Rectangle",
     "params": [
      "width",
      "height"
     ],
     "html": "<p>A rectangle remembers its <code>width<\/code> and <code>height<\/code>.<\/p>\n<pre><code class=\"lang-python\">class Rectangle:\n    def __init__(self, width, height):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>area()<\/code><\/td><td>width × height<\/td><\/tr><tr><td><code>perimeter()<\/code><\/td><td>2 × (width + height)<\/td><\/tr><tr><td><code>is_square()<\/code><\/td><td><code>True<\/code> if width and height are the same<\/td><\/tr><\/tbody><\/table><\/div>\n<p>The attributes must be called <code>self.width<\/code> and <code>self.height<\/code>.<\/p>\n<pre><code class=\"lang-python\">r = Rectangle(3, 4)\nr.area()        # 12\nr.perimeter()   # 14\nr.is_square()   # False<\/code><\/pre>\n<details><summary>Hint 1 — the idea<\/summary>\n<p><code>__init__<\/code> stores the two numbers on the object. Each method reads them back with <code>self.<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>In <code>__init__<\/code>: <code>self.width = width<\/code> and <code>self.height = height<\/code>. In <code>area<\/code>: <code>return self.width * self.height<\/code>. The other two are the same idea.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>__init__(self, width, height): remember width and height\narea(self):      return width * height\nperimeter(self): return 2 * (width + height)\nis_square(self): return width == height<\/code><\/pre>\n<\/details>",
     "cases": []
    },
    {
     "num": 2,
     "title": "Bank Account",
     "when": "in class",
     "stars": 2.0,
     "due": "2027-01-07 16:00",
     "speed": false,
     "kind": "class",
     "fn": "BankAccount",
     "params": [
      "owner"
     ],
     "html": "<p>A bank account has an <code>owner<\/code> (a name) and a balance that starts at 0.<\/p>\n<pre><code class=\"lang-python\">class BankAccount:\n    def __init__(self, owner):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>deposit(amount)<\/code><\/td><td>adds <code>amount<\/code> to the balance<\/td><td>the new balance<\/td><\/tr><tr><td><code>withdraw(amount)<\/code><\/td><td>takes <code>amount<\/code> out, <b>only if<\/b> the balance is big enough<\/td><td><code>True<\/code> if it worked, <code>False<\/code> if not (then nothing changes)<\/td><\/tr><tr><td><code>get_balance()<\/code><\/td><td>—<\/td><td>the balance<\/td><\/tr><\/tbody><\/table><\/div>\n<p>The owner must be in <code>self.owner<\/code>.<\/p>\n<pre><code class=\"lang-python\">a = BankAccount(\"Ann\")\na.deposit(100)      # 100\na.withdraw(130)     # False (not enough money)\na.withdraw(30)      # True\na.get_balance()     # 70<\/code><\/pre>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The object must remember two things: the owner and the balance. Every method changes or reads <code>self.balance<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>__init__<\/code>: <code>self.owner = owner<\/code> and <code>self.balance = 0<\/code>. <code>withdraw<\/code>: if <code>amount &gt; self.balance<\/code>, return <code>False<\/code> at once. Else take it out and return <code>True<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>deposit(amount):  balance = balance + amount; return balance\nwithdraw(amount): if amount &gt; balance: return False\n                  balance = balance - amount; return True\nget_balance():    return balance<\/code><\/pre>\n<\/details>",
     "cases": []
    },
    {
     "num": 3,
     "title": "Clock",
     "when": "homework",
     "stars": 2.5,
     "due": "2027-01-14 23:59",
     "speed": false,
     "kind": "class",
     "fn": "Clock",
     "params": [
      "hour",
      "minute"
     ],
     "html": "<p>A 24-hour clock remembers an hour (0–23) and a minute (0–59).<\/p>\n<pre><code class=\"lang-python\">class Clock:\n    def __init__(self, hour, minute):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>tick(minutes)<\/code><\/td><td>moves the clock forward by <code>minutes<\/code> (can be more than 60, even more than a day)<\/td><td>nothing<\/td><\/tr><tr><td><code>show()<\/code><\/td><td>—<\/td><td>the time as a string <code>\"HH:MM\"<\/code>, always 2 digits each: <code>\"09:05\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">c = Clock(23, 50)\nc.tick(15)\nc.show()      # \"00:05\"<\/code><\/pre>\n<p>After 23:59 comes 00:00. This is the <code>%<\/code> you used for the clock in Module 1.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Turn the time into minutes since 00:00, add, then turn it back: hours with <code>//<\/code> and <code>%<\/code>, minutes with <code>%<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>total = self.hour * 60 + self.minute + minutes<\/code> · <code>self.hour = (total // 60) % 24<\/code> · <code>self.minute = total % 60<\/code>. In <code>show<\/code>, add a <code>\"0\"<\/code> in front of a number with one digit.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>tick(minutes):\n    total = hour * 60 + minute + minutes\n    hour = (total // 60) % 24\n    minute = total % 60\nshow():\n    h = str(hour), m = str(minute)\n    if h has 1 character: h = \"0\" + h   (the same for m)\n    return h + \":\" + m<\/code><\/pre>\n<\/details>",
     "cases": []
    },
    {
     "num": 4,
     "title": "Stack",
     "when": "homework",
     "stars": 2.5,
     "due": "2027-01-14 23:59",
     "speed": false,
     "kind": "class",
     "fn": "Stack",
     "params": [],
     "html": "<p>A <b>stack<\/b> is like a pile of plates: you add on top and take from the top. The last item in is the first item out.<\/p>\n<p>Keep the items in a list inside the object. The top of the stack is the <b>end<\/b> of the list.<\/p>\n<pre><code class=\"lang-python\">class Stack:\n    def __init__(self):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>push(item)<\/code><\/td><td>puts <code>item<\/code> on top<\/td><td>nothing<\/td><\/tr><tr><td><code>pop()<\/code><\/td><td>takes the top item off<\/td><td>that item, or <code>None<\/code> if the stack is empty<\/td><\/tr><tr><td><code>peek()<\/code><\/td><td>looks at the top item (does not take it)<\/td><td>that item, or <code>None<\/code> if empty<\/td><\/tr><tr><td><code>is_empty()<\/code><\/td><td>—<\/td><td><code>True<\/code> or <code>False<\/code><\/td><\/tr><tr><td><code>size()<\/code><\/td><td>—<\/td><td>how many items<\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">s = Stack()\ns.push(3)\ns.push(5)\ns.pop()       # 5\ns.peek()      # 3\ns.size()      # 1<\/code><\/pre>\n<details><summary>Hint 1 — the idea<\/summary>\n<p><code>__init__<\/code> makes an empty list: <code>self.items = []<\/code>. A list already has <code>append<\/code> and <code>pop()<\/code> for the end.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>push<\/code>: <code>self.items.append(item)<\/code>. <code>pop<\/code>: if empty return <code>None<\/code>, else <code>return self.items.pop()<\/code>. <code>peek<\/code>: <code>self.items[-1]<\/code>. <code>size<\/code>: <code>len(self.items)<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>__init__():   items = empty list\npush(item):   add item to the end of items\npop():        if items is empty: return None\n              remove the last item and return it\npeek():       if empty: return None, else return the last item\nis_empty():   return len(items) == 0\nsize():       return len(items)<\/code><\/pre>\n<\/details>",
     "cases": []
    },
    {
     "num": 5,
     "title": "Circular Queue",
     "when": "homework",
     "stars": 3.5,
     "due": "2027-01-14 23:59",
     "speed": false,
     "kind": "class",
     "fn": "CircularQueue",
     "params": [
      "capacity"
     ],
     "html": "<p>A <b>queue<\/b> is a line at a shop: the first item in is the first item out. A <b>circular queue<\/b> keeps the items in a <b>fixed<\/b> list of <code>capacity<\/code> places, and wraps around to index 0 when it reaches the end, with <code>%<\/code>.<\/p>\n<p>Do <b>not<\/b> use <code>append<\/code>, <code>insert<\/code> or <code>pop(0)<\/code>. Make the list once in <code>__init__<\/code> (<code>[None] * capacity<\/code>) and keep two numbers: <code>head<\/code> (the index of the first item) and <code>count<\/code> (how many items).<\/p>\n<pre><code class=\"lang-python\">class CircularQueue:\n    def __init__(self, capacity):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>enqueue(item)<\/code><\/td><td>adds <code>item<\/code> at the back<\/td><td><code>True<\/code>, or <code>False<\/code> if the queue is full (then nothing changes)<\/td><\/tr><tr><td><code>dequeue()<\/code><\/td><td>takes the item at the front<\/td><td>that item, or <code>None<\/code> if empty<\/td><\/tr><tr><td><code>is_empty()<\/code>, <code>is_full()<\/code><\/td><td>—<\/td><td><code>True<\/code> or <code>False<\/code><\/td><\/tr><tr><td><code>size()<\/code><\/td><td>—<\/td><td>how many items<\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">q = CircularQueue(3)\nq.enqueue(1); q.enqueue(2); q.enqueue(3)\nq.enqueue(4)     # False (full)\nq.dequeue()      # 1\nq.enqueue(4)     # True: it goes into index 0 again<\/code><\/pre>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The back of the queue is <code>count<\/code> places after <code>head<\/code>. Wrap it with <code>% capacity<\/code>. When you take the front item, move <code>head<\/code> one place forward, again with <code>%<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>enqueue<\/code>: if full return <code>False<\/code> · <code>tail = (self.head + self.count) % self.capacity<\/code> · <code>self.items[tail] = item<\/code> · <code>self.count += 1<\/code> · return <code>True<\/code>.<br><code>dequeue<\/code>: if empty return <code>None<\/code> · <code>item = self.items[self.head]<\/code> · <code>self.head = (self.head + 1) % self.capacity<\/code> · <code>self.count -= 1<\/code> · return <code>item<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>__init__(capacity): items = [None] * capacity, head = 0, count = 0\nenqueue(item): if count == capacity: return False\n               items[(head + count) % capacity] = item\n               count = count + 1; return True\ndequeue():     if count == 0: return None\n               item = items[head]\n               head = (head + 1) % capacity\n               count = count - 1; return item<\/code><\/pre>\n<\/details>",
     "cases": []
    },
    {
     "num": 6,
     "title": "Hash Table",
     "when": "homework",
     "stars": 4.0,
     "due": "2027-01-14 23:59",
     "speed": false,
     "kind": "class",
     "fn": "HashTable",
     "params": [
      "size"
     ],
     "html": "<p>A <b>hash table<\/b> finds a value by its key in about one step, like a dictionary. It has <code>size<\/code> <b>buckets<\/b> (a list of lists). The key (a whole number) goes into bucket <code>key % size<\/code>. Two keys can land in the same bucket (for example 3 and 13 when size is 10), so each bucket is a <b>list<\/b> of <code>[key, value]<\/code> pairs.<\/p>\n<p>Do <b>not<\/b> use a Python dictionary in this problem.<\/p>\n<pre><code class=\"lang-python\">class HashTable:\n    def __init__(self, size):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>bucket_of(key)<\/code><\/td><td>—<\/td><td><code>key % size<\/code><\/td><\/tr><tr><td><code>put(key, value)<\/code><\/td><td>stores the pair; if <code>key<\/code> is there already, changes its value<\/td><td>nothing<\/td><\/tr><tr><td><code>get(key)<\/code><\/td><td>—<\/td><td>the value, or <code>None<\/code> if the key is not there<\/td><\/tr><tr><td><code>count()<\/code><\/td><td>—<\/td><td>how many keys are stored<\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">h = HashTable(10)\nh.put(3, \"cat\")\nh.put(13, \"dog\")      # the same bucket as 3\nh.get(13)             # \"dog\"\nh.get(23)             # None\nh.count()             # 2<\/code><\/pre>\n<details><summary>Hint 1 — the idea<\/summary>\n<p><code>put<\/code> and <code>get<\/code> only look in <b>one<\/b> bucket: <code>self.buckets[self.bucket_of(key)]<\/code>. Inside that bucket, go over the pairs and compare the keys.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>__init__<\/code>: <code>self.buckets = []<\/code> then <code>size<\/code> times <code>self.buckets.append([])<\/code>. <code>put<\/code>: in the bucket, if a pair has this key, change <code>pair[1]<\/code> and return; else append <code>[key, value]<\/code>. <code>get<\/code>: the same loop, return <code>pair[1]<\/code>; after the loop return <code>None<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — pseudo-code<\/summary>\n<pre><code>put(key, value):\n    bucket = buckets[key % size]\n    for each pair in bucket:\n        if pair[0] == key: pair[1] = value; return\n    add [key, value] to bucket\nget(key):\n    for each pair in buckets[key % size]:\n        if pair[0] == key: return pair[1]\n    return None\ncount(): add up the length of every bucket<\/code><\/pre>\n<p>Careful: <code>[[]] * size<\/code> makes <b>one<\/b> list shared by every bucket. Use a loop with <code>append([])<\/code>.<\/p>\n<\/details>",
     "cases": []
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 04, Problem 1 (in class) - Rectangle\n\nWrite the methods of the class below. Save this file as lab04_p1.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 1\n\"\"\"\n\n\nclass Rectangle:\n    \"\"\"A rectangle. r = Rectangle(3, 4) -> r.area() is 12.\"\"\"\n\n    def __init__(self, width, height):\n        \"\"\"Store width and height as self.width and self.height.\"\"\"\n\n    def area(self):\n        \"\"\"Return width * height.\"\"\"\n\n    def perimeter(self):\n        \"\"\"Return 2 * (width + height).\"\"\"\n\n    def is_square(self):\n        \"\"\"Return True if width and height are the same.\"\"\"\n",
    "2": "\"\"\"\nLab 04, Problem 2 (in class) - Bank Account\n\nWrite the methods of the class below. Save this file as lab04_p2.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 2\n\"\"\"\n\n\nclass BankAccount:\n    \"\"\"a = BankAccount(\"Ann\") -> a.deposit(100) is 100, a.withdraw(130) is False.\"\"\"\n\n    def __init__(self, owner):\n        \"\"\"Store the owner as self.owner. The balance starts at 0.\"\"\"\n\n    def deposit(self, amount):\n        \"\"\"Add amount to the balance. Return the new balance.\"\"\"\n\n    def withdraw(self, amount):\n        \"\"\"Take amount out only if the balance is big enough. Return True or False.\"\"\"\n\n    def get_balance(self):\n        \"\"\"Return the balance.\"\"\"\n",
    "3": "\"\"\"\nLab 04, Problem 3 (homework) - Clock\n\nWrite the methods of the class below. Save this file as lab04_p3.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 3\n\"\"\"\n\n\nclass Clock:\n    \"\"\"c = Clock(23, 50); c.tick(15) -> c.show() is \"00:05\".\"\"\"\n\n    def __init__(self, hour, minute):\n        \"\"\"Store the hour (0-23) and the minute (0-59).\"\"\"\n\n    def tick(self, minutes):\n        \"\"\"Move the clock forward by minutes. Return nothing.\"\"\"\n\n    def show(self):\n        \"\"\"Return the time as \"HH:MM\", for example \"09:05\".\"\"\"\n",
    "4": "\"\"\"\nLab 04, Problem 4 (homework) - Stack\n\nWrite the methods of the class below. Save this file as lab04_p4.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 4\n\"\"\"\n\n\nclass Stack:\n    \"\"\"s = Stack(); s.push(3); s.push(5) -> s.pop() is 5.\"\"\"\n\n    def __init__(self):\n        \"\"\"Start with an empty list of items.\"\"\"\n\n    def push(self, item):\n        \"\"\"Put item on top. Return nothing.\"\"\"\n\n    def pop(self):\n        \"\"\"Take the top item off and return it. Return None if the stack is empty.\"\"\"\n\n    def peek(self):\n        \"\"\"Return the top item without taking it. Return None if empty.\"\"\"\n\n    def is_empty(self):\n        \"\"\"Return True if there are no items.\"\"\"\n\n    def size(self):\n        \"\"\"Return how many items there are.\"\"\"\n",
    "5": "\"\"\"\nLab 04, Problem 5 (homework) - Circular Queue\n\nWrite the methods of the class below. Save this file as lab04_p5.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 5\n\"\"\"\n\n\nclass CircularQueue:\n    \"\"\"q = CircularQueue(3); q.enqueue(1); q.enqueue(2) -> q.dequeue() is 1.\"\"\"\n\n    def __init__(self, capacity):\n        \"\"\"Make a fixed list [None] * capacity, with head = 0 and count = 0.\"\"\"\n\n    def enqueue(self, item):\n        \"\"\"Add item at the back. Return True, or False if the queue is full.\"\"\"\n\n    def dequeue(self):\n        \"\"\"Take the front item and return it. Return None if empty.\"\"\"\n\n    def is_empty(self):\n        \"\"\"Return True if there are no items.\"\"\"\n\n    def is_full(self):\n        \"\"\"Return True if there are capacity items.\"\"\"\n\n    def size(self):\n        \"\"\"Return how many items there are.\"\"\"\n",
    "6": "\"\"\"\nLab 04, Problem 6 (homework) - Hash Table\n\nWrite the methods of the class below. Save this file as lab04_p6.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 6\n\"\"\"\n\n\nclass HashTable:\n    \"\"\"h = HashTable(10); h.put(3, \"cat\") -> h.get(3) is \"cat\".\"\"\"\n\n    def __init__(self, size):\n        \"\"\"Make size empty buckets (a list of lists).\"\"\"\n\n    def bucket_of(self, key):\n        \"\"\"Return key % size.\"\"\"\n\n    def put(self, key, value):\n        \"\"\"Store [key, value] in its bucket. If key is there, change its value.\"\"\"\n\n    def get(self, key):\n        \"\"\"Return the value of key, or None if key is not there.\"\"\"\n\n    def count(self):\n        \"\"\"Return how many keys are stored.\"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 04. Do not edit this file.\n\nEach problem has its own file: lab04_p1.py ... lab04_p6.py. Each problem is a class.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab04.py\nRun one problem only:  python test_lab04.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# Every problem is a class. A test case is:\n#   (arguments for the class, [steps])\n# and a step is (method name, arguments, expected return value).\n# Arguments None means \"read the attribute\" (for example a.owner).\n# ANY means \"any return value is fine\" (for example push() returns nothing).\nANY = object()\n\nPROBLEMS = [\n    (\"Rectangle\", [\n        ((3, 4), [(\"area\", (), 12), (\"perimeter\", (), 14), (\"is_square\", (), False)]),\n        ((5, 5), [(\"area\", (), 25), (\"perimeter\", (), 20), (\"is_square\", (), True)]),\n        ((2.5, 4), [(\"area\", (), 10.0), (\"perimeter\", (), 13.0)]),\n        ((7, 1), [(\"width\", None, 7), (\"height\", None, 1)]),\n    ]),\n    (\"BankAccount\", [\n        ((\"Ann\",), [(\"owner\", None, \"Ann\"), (\"get_balance\", (), 0)]),\n        ((\"Ann\",), [(\"deposit\", (100,), 100), (\"deposit\", (50,), 150), (\"get_balance\", (), 150)]),\n        ((\"Bo\",), [(\"deposit\", (100,), 100), (\"withdraw\", (30,), True), (\"get_balance\", (), 70)]),\n        ((\"Bo\",), [(\"deposit\", (100,), 100), (\"withdraw\", (130,), False), (\"get_balance\", (), 100)]),\n        ((\"Cy\",), [(\"withdraw\", (1,), False), (\"deposit\", (5,), 5), (\"withdraw\", (5,), True), (\"get_balance\", (), 0)]),\n    ]),\n    (\"Clock\", [\n        ((9, 5), [(\"show\", (), \"09:05\")]),\n        ((9, 5), [(\"tick\", (10,), ANY), (\"show\", (), \"09:15\")]),\n        ((9, 55), [(\"tick\", (10,), ANY), (\"show\", (), \"10:05\")]),\n        ((23, 50), [(\"tick\", (15,), ANY), (\"show\", (), \"00:05\")]),\n        ((0, 0), [(\"tick\", (1500,), ANY), (\"show\", (), \"01:00\")]),\n        ((12, 0), [(\"tick\", (0,), ANY), (\"show\", (), \"12:00\")]),\n    ]),\n    (\"Stack\", [\n        ((), [(\"is_empty\", (), True), (\"size\", (), 0)]),\n        ((), [(\"push\", (3,), ANY), (\"push\", (5,), ANY), (\"peek\", (), 5), (\"size\", (), 2), (\"pop\", (), 5), (\"pop\", (), 3), (\"is_empty\", (), True)]),\n        ((), [(\"pop\", (), None), (\"peek\", (), None)]),\n        ((), [(\"push\", (\"a\",), ANY), (\"push\", (\"b\",), ANY), (\"push\", (\"c\",), ANY), (\"pop\", (), \"c\"), (\"push\", (\"d\",), ANY), (\"pop\", (), \"d\"), (\"pop\", (), \"b\"), (\"size\", (), 1)]),\n    ]),\n    (\"CircularQueue\", [\n        ((3,), [(\"is_empty\", (), True), (\"size\", (), 0), (\"dequeue\", (), None)]),\n        ((3,), [(\"enqueue\", (1,), True), (\"enqueue\", (2,), True), (\"dequeue\", (), 1), (\"dequeue\", (), 2), (\"is_empty\", (), True)]),\n        ((2,), [(\"enqueue\", (1,), True), (\"enqueue\", (2,), True), (\"is_full\", (), True), (\"enqueue\", (3,), False), (\"size\", (), 2)]),\n        ((3,), [(\"enqueue\", (1,), True), (\"enqueue\", (2,), True), (\"enqueue\", (3,), True), (\"dequeue\", (), 1),\n                (\"enqueue\", (4,), True), (\"dequeue\", (), 2), (\"enqueue\", (5,), True), (\"dequeue\", (), 3),\n                (\"dequeue\", (), 4), (\"dequeue\", (), 5), (\"dequeue\", (), None)]),\n        ((1,), [(\"enqueue\", (\"x\",), True), (\"enqueue\", (\"y\",), False), (\"dequeue\", (), \"x\"), (\"enqueue\", (\"y\",), True), (\"dequeue\", (), \"y\")]),\n    ]),\n    (\"HashTable\", [\n        ((10,), [(\"bucket_of\", (23,), 3), (\"bucket_of\", (7,), 7), (\"bucket_of\", (40,), 0)]),\n        ((10,), [(\"put\", (3, \"cat\"), ANY), (\"get\", (3,), \"cat\"), (\"get\", (4,), None), (\"count\", (), 1)]),\n        ((10,), [(\"put\", (3, \"cat\"), ANY), (\"put\", (13, \"dog\"), ANY), (\"put\", (23, \"eel\"), ANY),\n                 (\"get\", (13,), \"dog\"), (\"get\", (23,), \"eel\"), (\"get\", (3,), \"cat\"), (\"get\", (33,), None), (\"count\", (), 3)]),\n        ((10,), [(\"put\", (5, \"a\"), ANY), (\"put\", (5, \"b\"), ANY), (\"get\", (5,), \"b\"), (\"count\", (), 1)]),\n        ((7,), [(\"put\", (100, 1), ANY), (\"put\", (2, 2), ANY), (\"bucket_of\", (100,), 2), (\"get\", (100,), 1), (\"get\", (2,), 2), (\"count\", (), 2)]),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if expected is ANY:\n        return True\n    if expected is None:\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef load(number):\n    \"\"\"Import lab04_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab04_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef step_text(var, method, args):\n    if args is None:\n        return \"%s.%s\" % (var, method)\n    return \"%s.%s(%s)\" % (var, method, \", \".join(repr(a) for a in args))\n\n\ndef explain(error):\n    \"\"\"The error, plus a hint for the two most common class mistakes.\"\"\"\n    text = \"%s: %s\" % (type(error).__name__, error)\n    if isinstance(error, TypeError) and \"positional argument\" in str(error) and \"given\" in str(error):\n        text += \"  (did you forget `self` as the first parameter of a method?)\"\n    elif isinstance(error, AttributeError) and \"object has no attribute\" in str(error):\n        text += \"  (did you store it with self.%s = ... in __init__?)\" % (getattr(error, \"name\", None) or \"...\")\n    return text\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab04_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab04_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    cls = getattr(module, name, None)\n    if cls is None:\n        print(\"%-24s MISSING  (no class named %s in lab04_p%d.py)\" % (title, name, number))\n        return False\n\n    var = name[0].lower()\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, steps in cases:\n        starts.append(len(failures))\n        done = [\"%s = %s(%s)\" % (var, name, \", \".join(repr(a) for a in args))]\n        try:\n            obj = cls(*copy.deepcopy(args))\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s\" % (done[0], explain(error)))\n            continue\n        for method, margs, expected in steps:\n            call = step_text(var, method, margs)\n            if margs is not None and not callable(getattr(cls, method, None)):\n                all_none = False\n                failures.append(\"; \".join(done + [call]) + \" -> the class has no method named %s\"\n                                \" (check the spelling, and that the def is indented inside the class)\" % method)\n                break\n            try:\n                if margs is None:\n                    got = getattr(obj, method)\n                else:\n                    got = getattr(obj, method)(*copy.deepcopy(margs))\n            except Exception as error:\n                if not (margs is None and isinstance(error, AttributeError)):\n                    all_none = False  # a missing attribute in an empty starter file still counts as NOT DONE\n                failures.append(\"; \".join(done + [call]) + \" -> crashed: \" + explain(error))\n                break\n            if expected is not ANY and got is not None:\n                all_none = False\n            if not same(expected, got):\n                failures.append(\"; \".join(done + [call]) + \" -> expected %r, got %r\" % (expected, got))\n                break\n            done.append(call)\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (the methods return None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab04.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n"
  }
 }
};

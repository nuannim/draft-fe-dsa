# CLAUDE.md — เว็บ lab ปรับพื้น Python (DSA AIEE)

ไฟล์นี้เป็นกฎสำหรับ TA และ AI ที่แก้เว็บใน `docs/` · ทุก path ในไฟล์นี้นับจาก `docs/` ยกเว้นที่เขียนไว้เป็นอย่างอื่น

## ภาพรวม

- เว็บอยู่ใน `docs/` และขึ้น GitHub Pages จากโฟลเดอร์นี้: `index.html` · `site.js` · `site-config.js` · `lab-data.js` · `flowchart-web/` · `guide-web/` · `lab-web/` · `lab01/`–`lab04/` · `tools/build_lab_data.py`
- lab ปรับพื้น Python 4 module ก่อนเข้า lab Searching / Sorting / `timeit`
- repo นี้เป็น public · **เฉลยไม่อยู่ที่นี่** (TA เก็บไว้แยก) · ทุกไฟล์ที่ commit ต้องให้น้องเห็นได้
- ทุกอย่างใน `docs/` (หน้าเว็บ · `labNN.md` · stub · test) เขียนเป็นภาษาอังกฤษ ประโยคสั้น ศัพท์ง่าย เพราะภาษาอังกฤษไม่ใช่ภาษาแม่ของน้องหลายคน
- **AI ต้องถามคนที่สั่งงานก่อน commit / push ทุกครั้ง** repo นี้ใช้ร่วมกับอาจารย์และ TA คนอื่น

## กฎของโจทย์ lab

1. ทุกข้อเป็น **function** รับค่าผ่าน parameter แล้ว `return` คำตอบ · ไม่มี `input()` และไม่ใช้ `print` เป็นคำตอบ
2. ต่อ lab: `labNN.md` (โจทย์) · stub ไฟล์ละข้อ `labNN_p1.py` … `labNN_p6.py` · `test_labNN.py` ไฟล์เดียว โหลดทีละข้อ (ไม่มีไฟล์ = `NO FILE` · ไฟล์พัง = `could not load` เฉพาะข้อนั้น) · รัน `python test_labNN.py` หรือ `python test_labNN.py 3` ด้วย Python 3 ล้วน ไม่ต้องลง pytest
3. lab ละ 6 ข้อ: ข้อ 1–2 ทำในคาบ (ไฟล์ flowchart `.json` ที่ Save จากเว็บ + function · TA ตรวจโดยให้น้องเปิด .json แล้วรันให้ดู · PNG ไม่บังคับ) · ข้อ 3–6 การบ้าน (function อย่างเดียว)
4. ทุกข้อมี hint 3 ชั้นใน `<details>`: ไอเดีย → โครง flowchart เป็นคำ → pseudo-code
5. ใช้แค่เรื่องที่สอนแล้ว: lab01 = function + if/else + `%` (ไม่ต้องใช้ loop) · lab02 = loop + str/list/tuple/dict · lab03 = นับ step + Big-O (ไม่มีรูปกราฟให้ส่ง) · lab04 = class ทุกข้อ · flowchart มีแค่ lab01–02 และ Flowchart Lab เก็บได้แค่ตัวเลข / ข้อความ / bool ข้อ 1–2 ของ lab02 จึงต้องเป็นโจทย์ตัวเลขหรือข้อความ
6. เว็บใช้คำว่า **Module** ไม่ใช่ week: Module 1 = if/else (เช้าวันแรก) · Module 2 = loop + collections (บ่ายวันแรก) · Module 3 = matplotlib + Big-O · Module 4 = OOP · ในโค้ดใช้ `modules` / `openModules` / `step.module`
7. `lab01/` เป็นต้นแบบ · lab ใหม่ทำให้หน้าตาเหมือน lab01

## หน้าตา

- ทุกหน้ามีสิ่งที่ต้องทำชัดที่สุดอย่างเดียว · การ์ด 3 ระดับ: ต้องทำ = **"Your turn"** (`.card.turn` · ทำแล้วเป็น "✓ Solved" สีเขียว) · ลองเล่น (Example / Explore) = `.card.plain` · อ่านเพิ่ม = `<details class="more">` พับไว้
- **สีกล่องมี 4 สี สีละความหมาย:** น้ำเงิน `--t-*` = ต้องทำ / ขั้นถัดไป / หน้าที่เปิดอยู่ · ม่วง `--e-*` = ตัวอย่าง / วิธีใช้ · ส้มเหลือง `--w-*` = Watch out (`<div class="watch">` 1–2 บรรทัด ไม่แทรกในย่อหน้า) · เขียว `--d-*` = เสร็จแล้ว · แดงใช้แค่คำตอบผิด / error · กล่องเป็นพื้นขาว + กรอบสี 2px ไม่ใช้แถบ `border-left` · สีเทาต้องไม่กลืนกับพื้น
- ธีมอยู่ในส่วน Theme ของ CSS ใน `site.js` (ทับค่าสีทุกหน้า): พื้นหน้า `#f8fafc` · การ์ดขาวมีเงานุ่ม มุมโค้ง · หัวบทไล่ขาว→ฟ้าอ่อน · กล่องโค้ดและผลลัพธ์พื้นขาวกรอบบาง · ปุ่มหลักน้ำเงิน `#1d4ed8` · ปุ่ม Next เขียว `#1f8a4c`
- ฟอนต์: IBM Plex Sans Thai Looped + IBM Plex Mono · ข้อความในบล็อก flowchart ใช้ Consolas เพราะโค้ดวัดความกว้างกล่องด้วยฟอนต์นี้
- หัวบท: lede 1–2 ประโยค + `goals: [...]` + แถบความคืบหน้า · ตัวอย่างใช้ `steps: [...]` (ขั้นสั้นมีเลข) แทนย่อหน้ายาว
- Sidebar กว้าง 260px ทุกหน้า · `scrollbar-gutter:stable` ที่ `.side` และ `html` กันเนื้อหาเด้ง
- กล่องโค้ดทุกกล่องมีสี syntax อัตโนมัติ (`Site.hlPy`) · `<pre>` ที่ไม่ใช่ Python ใส่ `data-nohl`
- ชิ้นส่วนกลางใน `site.js`: `Site.goals` · `Site.progress` / `Site.setProgress` · `Site.foldNav` · `Site.howTo` (กล่องวิธีใช้: เปิดเต็มครั้งแรก ครั้งต่อไปพับ) · `Site.errorTip` (บรรทัด 💡 ใต้ error)
- ตัวเลือกหน้าตาใน `site-config.js`: `sideCurrentModuleOnly` (เมนูซ้ายโชว์แค่ module ของหน้านี้ · `false` = ทุก module พับไว้) · `goalsStyle` (`"text"` / `"boxes"` / `"off"`) · `projectorMode` (ตอนนี้ `false` · โค้ดยังอยู่ใน `Site.projector` แต่ยังไม่เสร็จ)
- ปรับหน้าตาได้ แต่เนื้อหาที่สอน โจทย์ และเทสต้องคงเดิม

## เว็บรวม: Roadmap + หน้าต่าง ๆ

- `index.html` = กรอกรหัสนักศึกษา 8 หลัก → Roadmap → หน้า Results (`#results`) · รหัสเก็บใน `sessionStorage` เพราะเครื่องในห้อง lab ใช้ร่วมกัน · ปุ่ม "Not you?" ออกจากรหัส
- `site-config.js`: ลำดับขั้นของแต่ละ module · `requireId: true` · **`openModules`** = TA ปลด module ด้วยการแก้เลขนี้แล้ว push ก่อนคาบ (ไม่มีปุ่มปลดในเว็บ) · ใน module ที่เปิดแล้วเดินไปมาได้ ข้าม module ไม่ได้ · `endOfDayModules` = module ที่มีปุ่ม "Clear my work on this computer" ท้ายหน้าสุดท้าย
- **ตอนนี้เปิดแค่ Module 1–2** (`openModules: 2` · `endOfDayModules: [2]`) · ก่อนคาบ Module 3–4 ต้องเอา entry `n: 3` / `n: 4` กลับเข้า `modules` (ขอ config เต็มจาก TA ผู้ดูแลเว็บ) · `lab-data.js` มี lab03–04 อยู่แล้ว
- ชนิดขั้นใน module: `lessons` (id ตรงกับ `LESSONS` ใน `flowchart-web/index.html` + ชื่อใน `SITE_LESSON_TITLES`) · `flow` · `guides` (ชื่อใน `SITE_GUIDE_TITLES` ตรงกับ `PAGES` ใน `guide-web/index.html`) · `python`
- ปุ่ม "I'm a teacher" = โปรไฟล์ `teacher` เปิดทุก module (`Site.isTeacher()`)
- ความก้าวหน้าเก็บใน `localStorage` แยกตามรหัส (`site:<id>:` · `fclab:<id>:` · รายการ key อยู่หัว `site.js`) · ไม่มี server · ผลจริงคือตอน TA เดินตรวจ
- **`lab-data.js` เป็นไฟล์ที่ build ได้ ห้ามแก้มือ:** แก้ `labNN/labNN.md`, `labNN_pN.py` หรือ `test_labNN.py` แล้วรัน `python tools/build_lab_data.py` ใน `docs/` · ใต้ `## Problem N` ใน `labNN.md` ต้องมี `<!-- stars: 2.5 -->` (0–5 ครึ่งได้) ไม่งั้น build error · ไม่ใช้วันส่งแล้ว (`· due: …` ไม่ต้องใส่) · โจทย์ที่วัดความเร็ว (lab03 ข้อ 5–6) ใส่ `· speed` ท้ายบรรทัด stars
- ภาพประกอบโจทย์: `labNN/fig_*.svg` · ใน `labNN.md` เขียน `<img src="fig_x.svg" alt="..." width="300">` · build ฝัง SVG ลง `lab-data.js` · สีใช้ `<style>` ในไฟล์ + dark mode · ชื่อ class ขึ้นต้นเฉพาะรูป (`fgq-` …) เพราะ style ฝังแล้วเป็นของทั้งหน้า

## Flowchart Lab (`flowchart-web/index.html`)

- **ไฟล์ HTML เดียว เปิดจาก `file://` ได้ ใช้ออฟไลน์ได้ครบ** · ภายนอกมีแค่ลิงก์ Google Fonts (ไม่มีเน็ตใช้ Segoe UI / Consolas แทน) · ห้ามเพิ่มลิงก์ภายนอกอื่น
- บทเรียน 8 บท + Sandbox · ลำดับใน `LESSONS`: `lesson-1` Print · `lesson-2` ตัวแปร · `lesson-mod` `%` · `lesson-3` if/else · `lesson-4` function · `lesson-5` while · `lesson-for` for · `lesson-6` จากโจทย์เป็นผัง · เลขบทนับจากลำดับใน Roadmap (`Site.lessonNum`)
- บทเรียนเรียงการ์ดแบบ PRIMM: predict ก่อน build · โหมด script (`SC([...])`) สำหรับบท 1–3 ตรวจจากสิ่งที่ print · บท 4 ขึ้นไปมี function
- flowchart มีโครงสร้าง: บล็อกเรียงลงแนวตั้ง แทรกด้วยปุ่ม + บนลูกศร จึงแปลงเป็น Python ได้ตรงตัวเสมอ · บล็อก For (`FOR(target, iter, body)`) รับ `range(…)` 1–3 ค่า หรือข้อความ
- Python โชว์ตลอดในบทเรียน · พับไว้ใน Sandbox เพราะน้องต้องฝึกแปลงเอง · `#sandbox/new/<fn>/<p1,p2>` เปิด Sandbox พร้อมผังเปล่าของ function นั้น
- ปุ่มรันแบบ video player ไอคอนอย่างเดียว (ชื่ออยู่ใน tooltip + `aria-label`): Back · Run/Pause · Step + Reset แยก · "Check my flowchart" สีเขียวมี ✓ · "Start over" สีแดงมีถังขยะ กดแล้วถามก่อน (`askConfirm` · Cancel เป็นค่าเริ่มต้น)
- ทุกหน้ากว้าง 860px (`--page-w`) · กรอบผังสูงตามผัง ไม่มี scrollbar · ตาราง Variables เห็นตลอด
- Lab Flowchart: `#lab/labNN` = รายการข้อ · `#lab/labNN/pN` = หน้าข้อ หน้าตาเหมือนหน้าโจทย์ Python Lab · ซ้ายใบโจทย์ ขวาผัง + กล่อง "Checklist: before you hand in" (def ถูกชื่อ → เทสผ่านครบ → Save .json) · สองคอลัมน์เมื่อกว้าง ≥ 1100px
- ข้อเสร็จเมื่อผังรันได้คำตอบถูกกับค่าเทสจาก `test_labNN.py` ทุกค่า (ไม่ตรวจหน้าตาผัง) + Save .json · ไฟล์ .json มีรหัสเจ้าของ (`owner` · `savedBy` · `sig`) · Open .json ที่ใช้ไม่ได้ขึ้น popup ให้กด "OK, I understand"

## Python guide (`guide-web/index.html`)

- เป็น interactive guide ให้น้องฝึก ไม่ใช่ที่ตรวจการบ้าน
- Module 1: `py-setup` (ลง Python · IDLE · ระวัง `.py.txt`) · Module 2: `py-strings` `py-lists` `py-tuples` `py-dicts` `py-functions` · Module 3: `py-plots` `py-steps` `py-bigo` `py-timeit` · Module 4: `py-classes` `py-methods` `py-objlists` `py-inherit`
- บล็อกในหน้า: `text` · `explore` · `run` · `try` (ตรวจด้วย `checks: [[call, expected]]` · หลายคำสั่งคั่น `; ` คำสั่งสุดท้ายคือค่าที่ตรวจ) · `quiz`
- รันด้วย Pyodide ใน worker (timeout 5 วินาที · `input()` ใช้ไม่ได้) ต้องใช้เน็ต · matplotlib โหลดเมื่อ import ครั้งแรก 10–20 วินาที ไม่นับใน time limit

## Python Lab (`lab-web/index.html`)

- น้องอ่านโจทย์ อัปโหลด `labNN_pN.py` ของข้อนั้น แล้วเว็บรัน `test_labNN.py` ตัวเดิมในเบราว์เซอร์ (Pyodide) · ต้องใช้เน็ตและเปิดผ่านเว็บเซิร์ฟเวอร์ ไม่ใช่ `file://`
- แก้ `lab-web/index.html` ตรง ๆ · ข้อมูลโจทย์มาจาก `lab-data.js`
- อัปโหลดแล้วรันเทสข้อนั้นทันที · ไม่กันไฟล์ตามชื่อ: รันกับทุกไฟล์ที่เป็นข้อความ แล้วขึ้นโน้ตเหลือง (`uploadNotes()`) ถ้าชื่อ function / class ไม่ตรง จำนวน parameter ไม่ตรง หรือชื่อไฟล์แปลก (`.py.txt` · ไฟล์ของข้ออื่น)
- ผลเทสบอกจำนวนเคส `PASS (13/13 cases)` / `FAIL (8/13 cases pass)` + บรรทัด `cases: ..xx..x` · `parseOutput()` ในเว็บอ่านรูปแบบนี้ ถ้าแก้ `test_labNN.py` ต้องคงรูปแบบนี้ไว้
- หน้าโจทย์สองคอลัมน์: ซ้ายโจทย์ · ขวากว้าง 400px = "How this page works" + ขั้น ① Get the starter file ② Upload ③ Run · เลือกข้อด้วยแถบ chip (All problems · 1 · 2 …) · ข้อในคาบติดธง ⚑
- stub มีแค่ฟังก์ชัน + docstring ไม่มี `pass` ไม่มีโค้ดอื่น
- กล่อง "Draw it first?" ลิงก์ไป Sandbox · โผล่เมื่อ lab มี Flowchart · ข้อ 3 ขึ้นไป · ค่าเทสเป็นตัวเลข / ข้อความ
- ปุ่ม "Run all tests" และช่องเขียนโค้ดในเว็บซ่อนอยู่ (`#runall` `hidden` · `SHOW_EDITOR = false`)
- lab04: case ใน `test_lab04.py` = `(args ของ class, [(method, args, ค่าที่ต้องได้)])` · args `None` = อ่าน attribute · `ANY` = ไม่ตรวจค่า

## ตรวจหลังแก้

- เปิดในเครื่อง: `python -m http.server` ใน `docs/` แล้วเข้า `http://localhost:8000/`
- ที่ 1280px และ 375px: คำตอบที่ถูกได้เต็ม · stub เปล่าได้ NOT DONE · syntax error · `while True` ขึ้น TIMEOUT หน้าไม่ค้าง · `input()` ขึ้นข้อความเตือน · หน้า Results ตรงกับผล · module ที่ยังไม่เปิดขึ้นหน้าล็อก · console ไม่มี error · มือถือไม่เลื่อนแนวนอน
- ไม่มีคำว่า "due" หรือ "undefined" ในหน้าโจทย์
- `git status` ต้องไม่มีไฟล์เฉลย

# CLAUDE.md — draft-fe-dsa

งานของ TA วิชา Data Structures & Algorithms ภาคอินเตอร์ (FE): lab ปรับพื้น Python 4 สัปดาห์ ก่อนเข้า lab Searching / Sorting / `timeit`
ภาพรวม lab และแผนที่โฟลเดอร์อยู่ใน `README.md` · **งานค้างทั้งหมดอยู่ใน `TODO.md` ที่เดียว** อ่านก่อนเริ่มงานทุกครั้ง

## ผู้อ่านสองกลุ่ม

- **น้อง (นักศึกษา):** `lab*/`, `flowchart-web/`, `README.md` เขียนเป็นภาษาอังกฤษ ประโยคสั้น ศัพท์ง่าย (ภาษาอังกฤษไม่ใช่ภาษาแม่ของหลายคน)
- **TA:** `ta-only/`, `CLAUDE.md`, `TODO.md` เขียนภาษาไทยได้

## กฎของโจทย์ lab (ตัดสินแล้ว)

1. ทุกข้อเป็น **function** รับค่าผ่าน parameter และ `return` คำตอบ · ไฟล์ test เรียก function แล้วเทียบค่าที่ return (ไม่มี `input()` และไม่ใช้ `print` เป็นคำตอบ)
2. ต่อ lab: `labNN.md` (โจทย์) · **stub ไฟล์ละข้อ** `labNN_p1.py` … `labNN_p6.py` (น้องเติมทีละไฟล์ ส่งทีละไฟล์) · `test_labNN.py` (ไฟล์เทสไฟล์เดียว โหลดทีละข้อ: ข้อที่ยังไม่มีไฟล์ขึ้น `NO FILE` ข้อที่ไฟล์พัง ขึ้น `could not load` เฉพาะข้อนั้น ไม่ลากข้ออื่นพัง · รัน `python test_labNN.py` หรือ `python test_labNN.py 3` ได้ด้วย Python 3 ล้วน ไม่ต้องลง pytest · ต้องวางไฟล์น้องไว้โฟลเดอร์เดียวกับไฟล์เทส)
3. lab ละ **6 ข้อ**: ข้อ 1–2 ส่งในคาบ (รูป flowchart จาก Sandbox + function) · ข้อ 3–6 การบ้าน (function อย่างเดียว)
4. ทุกข้อมี **hint 3 ชั้น** ใน `<details>`: ไอเดีย → โครง flowchart เป็นคำ → pseudo-code
5. เนื้อของแต่ละ lab ใช้แค่เรื่องที่สอนถึงแล้ว: lab01 = function + if/else + `%` (Module 1 · แก้ได้โดยไม่ใช้ loop) · lab02 = loop + str/list/tuple/dict (Module 2) · lab03 = นับ step + Big-O (Module 3 · เทสไม่ต้องใช้ matplotlib · ข้อ 1–2 ในคาบส่งแค่โค้ด ไม่มีรูปกราฟ) · lab04 = class (Module 4 · ทุกข้อเป็น class) · flowchart มีเฉพาะ lab01–02 · Flowchart Lab เก็บได้แค่ตัวเลข/ข้อความ/bool ข้อ 1–2 ของ lab02 จึงต้องเป็นโจทย์ตัวเลขหรือข้อความ
8. **Module ไม่ใช่ week (ตัดสินแล้ว 2026-12-04):** อาจารย์สอน Module 1 (if/else) ช่วงเช้า และ Module 2 (loop + str/list/tuple/dict) ช่วงบ่าย ของวันแรก · Module 3 = matplotlib + Big-O · Module 4 = OOP · เว็บใช้คำว่า Module ทั้งหมด และในโค้ดก็ใช้ `modules` / `openModules` / `step.module`
6. เฉลยไปที่ `ta-only/`: โฟลเดอร์ `labNN_solution/` (ไฟล์ละข้อ ชื่อเดียวกับ stub) · flowchart เฉลยข้อ 1–2 เป็น `.json` ที่เปิดใน Sandbox ได้ · `ta-notes.md` (จุดที่น้องพลาดบ่อย + คำถามชวนคิด)
7. ไอเดียโจทย์ดูจาก repo วิชา PSCP ได้ (FewIT20/labs-pscp65 · polymercatzz/pscp) แต่เขียนใหม่เป็นแบบ return ทั้งหมด และเขียนเฉลยเอง

`lab01/` คือต้นแบบของทุกข้อข้างบน ทำ lab ใหม่ให้หน้าตาเหมือน lab01

## หน้าตาให้อ่านง่าย (ตัดสินแล้ว 2026-12-04 · แผน: Claude Doc "แผนปรับหน้าตาเว็บให้อ่านง่าย")

- **ทุกหน้ามีสิ่งที่ต้องทำชัดที่สุดอย่างเดียว** · การ์ด 3 ระดับ: ต้องทำ = การ์ด **"Your turn"** (`.card.turn` พื้นคราม · ทำแล้วเป็นสีเขียว "✓ Solved") · ลองเล่น (Example / Explore) = `.card.plain` พื้นเขียวอมฟ้า · อ่านเพิ่ม = `<details class="more">` พับไว้
- ข้อควรระวัง = `<div class="watch">` (กล่องเหลือง "WATCH OUT" 1–2 บรรทัด) ไม่แทรกในย่อหน้า
- **ธีม (ตัดสินแล้ว 2026-12-04): โทนเดียวกับไฟล์ "C to Python" ของแคร์** · อยู่ในส่วน Theme ของ CSS ใน `site.js` (ทับค่าสีของทุกหน้า) · พื้นหน้า `#f8fafc` · การ์ดขาวมีเงานุ่ม มุมโค้ง · หัวบทเป็นการ์ดไล่ขาว→ฟ้า · "You will" เป็นช่อง 01/02/03 · กล่องโค้ดและผลลัพธ์พื้นขาว (`--code:#fff`, ใช้ร่วมกับ `.pycode`) มีกรอบเส้นบาง ไม่ใช้พื้นมืดแล้ว · โค้ดในประโยคเป็นชิปขาวกรอบฟ้า · ตารางกว้างเต็มคอลัมน์ หัวตารางขีดเส้นฟ้า · ปุ่ม Next การ์ดเขียวไล่สี · คำถาม Big-O มีปุ่มเลข 1–6 แทนจุด · **ฟอนต์คงเดิม** (IBM Plex Sans Thai Looped + IBM Plex Mono ตามที่ทำไว้แต่แรก)
- Sidebar กว้างคงที่ 260px ทุกหน้า และจองที่ scrollbar ไว้เสมอ (`scrollbar-gutter:stable` ทั้ง `.side` และ `html`) เพื่อไม่ให้เมนูหรือเนื้อหาเด้งเวลาเปิด/พับ module หรือเปลี่ยนหน้า
- กล่องโค้ดทุกกล่องมีสี syntax อัตโนมัติ (`Site.hlPy` + MutationObserver ใน site.js): `<pre>` ที่เป็นข้อความล้วน และ textarea ใน `.code` (ใช้ชั้น `pre.hl` ซ้อนใต้ textarea ที่ตัวหนังสือโปร่งใส) · ไม่แตะกล่องผลลัพธ์ (`.out` `.output` `.outbox`) และ `.pycode` ของ Flowchart ที่มีสีอยู่แล้ว · ถ้า `<pre>` ไหนไม่ใช่ Python ใส่ `data-nohl`
- **สีกล่องมีแค่ 4 สี สีละความหมาย**: น้ำเงิน `--t-*` = ต้องทำ (Your turn · ขั้นถัดไป · module ที่อยู่ · หน้าที่เปิดในเมนู/hover) · ม่วง `--e-*` = ตัวอย่าง / Explore / วิธีใช้ / Draw it first · ส้มเหลือง `--w-*` = Watch out · เขียว `--d-*` = เสร็จแล้ว · แดงใช้แค่คำตอบผิด/error · **ไม่ใช้ border-left เป็นแถบสี** ใช้พื้นอ่อน + กรอบบางรอบกล่อง · สีเทาต้องไม่กลืนกับพื้น
- **ตัวเลือกใน `site-config.js` (ตัดสินแล้ว 2026-12-07 · เก็บหน้าตาเดิมไว้เผื่อเพื่อนชอบแบบเดิม):** `sideCurrentModuleOnly: true` = เมนูซ้ายโชว์เฉพาะ module ของหน้านี้ (`false` = แบบเดิม ทุก module พับไว้) · `goalsStyle: "text"` = แถว "You will" เป็นบรรทัดเดียวสีเทา ไม่มีกล่อง เพราะแบบกล่องเหมือนปุ่ม (`"boxes"` = แบบเดิม 3 กล่องขาว · `"off"` = ซ่อน)
- หัวบท: lede 1–2 ประโยค + `goals: [...]` ("You will: ① ② ③" สั้น ๆ) + แถบความคืบหน้า · ตัวอย่างใช้ `steps: [...]` (ขั้นสั้นมีเลข) แทน `note` ยาว · ใช้ได้กับ predict/build ด้วย
- ชิ้นส่วนกลางใน `site.js` (CSS ฉีดผ่าน `Site.injectCss`): `Site.goals(items)` · `Site.progress(done, total, word)` + `Site.setProgress(root, …)` · `Site.foldNav(ul, module)` (เมนูซ้าย: ทุก module เป็นปุ่มหัวข้อใหญ่ (เลข module · ชื่อ · ทำแล้ว x/y · ▸) กดพับ/ขยายได้ · module ของหน้านี้เปิดอยู่ ที่เหลือพับ · ในแต่ละ module มีป้ายเล็ก "Flowchart lessons" / "Python guide" · แถว Lab เป็นปุ่มกรอบประ · แถวสูงอย่างน้อย 40px ให้กดง่าย · ทุกหน้าเรียกหลังวาดเมนู) · `Site.howTo(id, title, html)` (กล่องวิธีใช้: เปิดครั้งแรก ครั้งต่อไปพับ จำค่าที่น้องกดเองไว้ต่อรหัส)
- กล่องสีฟ้า/ม่วง (Your turn, Example, How this page works, checklist, module ที่อยู่) เป็น "พื้นขาว + กรอบสี 2px" ไม่ใช่พื้นสี (Care 2026-12-04) · ยกเว้นกล่องหัวข้อใหญ่ด้านบนที่เป็น gradient ขาว→ฟ้าอ่อน (`--t-bg`, Care ชอบแบบอ่อน) · การ์ดที่มีป้ายในหน้าเดียวกันถูกนับเป็น "Step 1 · …, Step 2 · …" อัตโนมัติด้วย CSS counter · ตาราง `table.t` กว้างเต็มคอลัมน์ หัวตารางพื้นขาวขีดเส้นฟ้า แถวคู่สีพื้นอ่อน บนมือถือเลื่อนแนวนอนได้
- เนื้อหาที่สอน โจทย์ เทส เฉลย และใบโจทย์ `labNN.md` ไม่เปลี่ยนตอนปรับหน้าตา
- วัดซ้ำได้ด้วยจำนวนคำ + ความยาวหน้าที่ 375px (ก่อนปรับ บท 7 ยาว 7,400px · หน้า Big-O 3,700px · Lab Flowchart 2,800px)

## Flowchart Lab (`flowchart-web/index.html`)

- **ไฟล์ HTML ไฟล์เดียว เปิดจาก `file://` ได้ ใช้งานออฟไลน์ได้ครบ** ยกเว้นฟอนต์ที่โหลดจากลิงก์ Google Fonts (ตัดสินแล้ว ไม่ฝังฟอนต์) · ถ้าไม่มีเน็ตจะใช้ฟอนต์สำรอง Segoe UI / Consolas แทน · ห้ามเพิ่มลิงก์ภายนอกอื่น
- บทเรียน 8 บท + Sandbox · ลำดับใน `LESSONS`: `lesson-1` (Print, ไม่มี function) · `lesson-2` ตัวแปร · `lesson-mod` ตัวดำเนินการ `%` · `lesson-3` if/else · `lesson-4` function · `lesson-5` while · `lesson-for` for · `lesson-6` จากโจทย์ไปเป็นผัง · เลขบทที่โชว์นับจากลำดับใน Roadmap (`Site.lessonNum`) ไม่ใช่จาก id · โจทย์ `%` แทรกในบท 4, 5, 7, 8 (is_divisible · digit_sum · sum_3_or_5 · is_prime)
- **โหมด script** (`SC([...])`): ผังที่ไม่มี def/Return เริ่มที่ `start` ตรวจด้วยสิ่งที่ print (`tests: [{out, need, set}]`) · บท 1–3 ใช้โหมดนี้ · บท 4 เป็นต้นไปค่อยมี function · ใน Sandbox กดบล็อก `start` เพื่อเปลี่ยนเป็น function ได้
- **บล็อก For** (`FOR(target, iter, body)` · หกเหลี่ยม): `iter` เป็น `range(…)` 1–3 ค่า หรือข้อความ (ไล่ทีละตัวอักษร) · `range()` ใช้ได้เฉพาะในบล็อก For
- `#sandbox/new/<fn>/<p1,p2>` = เปิด Sandbox พร้อมผังเปล่าของ function นั้น (ผังเดิมเก็บไว้ที่ `sandbox-prev` มีปุ่ม "Open it again") · ปุ่ม "Draw it first?" ใน Python Lab ลิงก์มาที่นี่
- รวมกับ Python Lab เป็นเว็บเดียวที่มี Roadmap บังคับเดินแล้ว (wireframe + สิ่งที่ตัดสินแล้ว: `docs/wireframe-roadmap.html`) · ส่วน Flowchart ยังต้องใช้ออฟไลน์ได้ ส่วน Python ใช้เน็ตได้
- flowchart แบบมีโครงสร้าง: บล็อกเรียงลงแนวตั้ง แทรกด้วยปุ่ม + บนลูกศร จึงแปลงเป็น Python ได้ตรงตัวเสมอ
- Python โชว์ตลอดในบทเรียน · ซ่อน (พับไว้) ใน Sandbox เพราะน้องต้องฝึกแปลงเอง
- แถบเมนูซ้ายหุบได้ (ปุ่ม « / ☰ Menu จำค่าไว้ต่อรหัส ใช้ร่วมกับ Python Lab) · เลย์เอาต์: ทุกหน้า (ตัวหนังสือบทเรียน · กล่องผัง · หน้ารายการโจทย์ · หน้าโจทย์ Lab · Sandbox) กว้างเท่ากัน 860px กำหนดที่ `--page-w` ใน `flowchart-web/index.html` (หน้ารายการโจทย์ Python Lab ก็ 860px) · ปุ่ม Run/Step/Reset อยู่ใต้ผัง · กรอบผังยืดสูงตามผัง ไม่มี scrollbar (ผังกว้างกว่ากรอบจะย่อเองให้พอดีความกว้าง ปุ่ม + ขยายได้ไม่เกินความกว้างกรอบ) · ตาราง Variables เห็นตลอด
- สี/ฟอนต์: IBM Plex Sans Thai Looped + IBM Plex Mono · สีตามธีมใน `site.js` (ปุ่มหลักน้ำเงิน `#1d4ed8`) · สีรูปทรงบล็อกเป็นความหมายของบล็อก คงไว้ตามเดิม
- ข้อความในบล็อก flowchart ใช้ Consolas เพราะโค้ดวัดความกว้างกล่องด้วยฟอนต์นี้ และ PNG ที่ export ใช้ฟอนต์เว็บไม่ได้

**ตรวจหลังแก้เว็บทุกครั้ง** ในเบราว์เซอร์จริงที่กว้าง 1280px และ 375px: Run · Step · Pause · Reset · ข้อ predict · ปุ่ม Check · เพิ่มบล็อก (รวม For) + Undo · ซูม/Fit · Export PNG · Save/Open .json · console ไม่มี error · มือถือไม่เลื่อนแนวนอน

## เว็บรวม: Roadmap + Flowchart Lab + Python Lab

- **ตอนนี้ปิดหน้ากรอกรหัสไว้ก่อน (ตัดสินแล้ว 2026-12-04 เพราะจะส่งให้อาจารย์ดู):** `requireId: false` ใน `site-config.js` → เข้าเว็บแล้วเข้า Roadmap เลย ทุกคนใช้โปรไฟล์ `guest` ร่วมกัน ไม่มีปุ่ม "Not you?" · ก่อนใช้จริงในคาบ **ต้องตั้ง `requireId: true`** (ไม่งั้นนักเรียนทุกคนในเครื่องเดียวกันเห็นผลของกันและกัน และไฟล์ PNG ชื่อ `p1_guest.png`)
- `index.html` (รากของ repo) = กรอกรหัส 8 หลัก → Roadmap → หน้า Results (`#results`) · ทุกหน้าถามรหัสก่อน (เก็บใน `sessionStorage` เพราะเครื่องในห้อง lab เป็นเครื่องสาธารณะ) · ปุ่ม "Not you?" ออกจากรหัส
- `site-config.js` = ลำดับของแต่ละ module + **`openModules`** · TA ปลด module ด้วยการแก้เลขนี้แล้ว push ก่อนคาบ (ไม่มีปุ่มปลดในเว็บ) · ใน module ที่เปิดแล้วเดินไปมาได้อิสระ ข้าม module ไม่ได้ · **ตอนนี้ `openModules: 4`** ให้อาจารย์ตรวจได้ทุก module (ตัดสินแล้ว 2026-12-04) · คาบแรกจริงใช้ `2` เพราะ Module 1–2 สอนวันเดียวกัน
- ชนิดของขั้นใน module: `lessons` (id ต้องตรงกับ `LESSONS` + ชื่อใน `SITE_LESSON_TITLES`) · `flow` · `guides` (หน้า Python guide · ชื่อใน `SITE_GUIDE_TITLES` ต้องตรงกับ `PAGES` ใน `guide-web/index.html`) · `python`
- `site.js` = โค้ดที่ทุกหน้าใช้ร่วม (รหัส · ความก้าวหน้า · ปุ่ม Next สีเขียว `#1f8a4c` + ปุ่ม ← Back สีเทา (ไปขั้นก่อนหน้า · ใน Lab Flowchart ไปข้อก่อนหน้า) · หน้าล็อก) · ความก้าวหน้าเก็บใน `localStorage` แยกตามรหัส `site:<รหัส>:…` (รายการ key อยู่หัวไฟล์) · ไม่มี server ผลหายได้ ผล final คือตอน TA เดินตรวจ
- `lab-data.js` = **ไฟล์ที่ build ได้มา ห้ามแก้มือ** · แก้ `lab*/labNN.md`, `labNN_pN.py` หรือ `test_labNN.py` แล้วรัน `python tools/build_lab_data.py` · ใต้หัวข้อ `## Problem N` ใน `labNN.md` ต้องมีบรรทัด `<!-- stars: 2.5 · due: 2026-12-17 23:59 -->` (ดาว 0–5 ครึ่งได้) ไม่มีแล้ว build จะ error
- Lab Flowchart (`flowchart-web/index.html#lab/labNN`) เสร็จเมื่อผังรันแล้วได้คำตอบถูกกับค่าเทสจาก `test_labNN.py` ทุกค่า (ไม่ตรวจหน้าตาผัง) + กด Save PNG

## Python guide (`guide-web/index.html`) · ช่วงบ่ายของวันแรก

- เว็บเป็น **interactive guide ให้น้องฝึก ไม่ใช่ที่ตรวจการบ้านหลัก** (ตัดสินแล้ว 2026-12-04) · กราฟ matplotlib มีไว้ดู ไม่มีการส่งรูปกราฟ
- Module 1: `py-setup` "Set up Python" (ลง Python · เปิดไฟล์ด้วย IDLE · เซฟชื่อเดิม ระวัง `.py.txt` · อัปโหลด + ตาราง "Stuck?" + quiz 2 ข้อ) หลัง Lab 01 Flowchart ก่อน Lab 01 Python · ขั้น ① ใน Python Lab มีลิงก์มาหน้านี้ (ตัดสินแล้ว 2026-12-07: ไม่เปิด editor ในเว็บ พาน้องลง Python ในเครื่องแทน)
- Module 2: 5 หน้า `py-strings` · `py-lists` · `py-tuples` · `py-dicts` · `py-functions` (ดัดแปลงจาก AIEE "Core Collections" + "Functions") หลัง Lab 02 Flowchart ก่อน Lab 02 Python
- Module 3: `py-plots` · `py-steps` (แถบ Big-O มีตัวลาก N) · `py-bigo` (คำถามเลือกตอบ Big-O 6 ข้อ · คำถาม Big-O มีเฉพาะในหน้า guide ไม่มีใน lab) · `py-timeit` → Lab 03 Python
- Module 4: `py-classes` · `py-methods` · `py-objlists` (Object Explorer: ชื่อ → object · `c = a` ไม่ใช่การ copy) · `py-inherit` (สั้น ไม่มีใน lab) → Lab 04 Python
- matplotlib: worker โหลด `matplotlib` เฉพาะเมื่อโค้ด import (ครั้งแรก 10–20 วินาที **ไม่นับใน time limit**: worker ส่ง `started` แล้วหน้าเว็บค่อยเริ่มจับเวลา · ใช้ทั้ง `guide-web` และ `lab-web`) · backend `Agg` · `plt.show()` ไม่ทำอะไร · guide-web แปลงทุก figure เป็น PNG แสดงใต้กล่องโค้ด
- check ในบล็อก `try` เขียนหลายคำสั่งคั่นด้วย `; ` ได้ คำสั่งสุดท้ายเป็นค่าที่ตรวจ (เช่น `c = Counter(); c.add(); c.value()`)
- บล็อกในหน้า: `text` · `explore` (ปุ่มกดดู str/list/tuple/dict เปลี่ยน · ป้าย MUTABLE/IMMUTABLE) · `run` (โค้ดตัวอย่างแก้แล้วรันได้) · `try` (แบบฝึก ตรวจด้วย `checks: [[call, expected]]`) · `quiz` หลายข้อติดกันรวมเป็นการ์ดเดียว ทีละข้อ มีปุ่ม Previous / Next + จุดบอกข้อที่ทำแล้ว · ตาราง (`.tw`) ในบล็อก text ที่อยู่ก่อน `explore` ย้ายไปพับเป็น "Cheat sheet" ใต้ explorer อัตโนมัติ · แต่ละหน้ามี `goals` · สถานะ Python เป็นจุดเล็กมุมขวาบน
- รันด้วย Pyodide ใน worker (timeout 5 วินาที · `input()` ใช้ไม่ได้) ต้องใช้เน็ตเหมือน Python Lab · ความก้าวหน้าเก็บที่ `Site.set('guide', id, …)` โค้ดที่พิมพ์เก็บที่ area `guidex`
- ตรวจหลังแก้: ทุกแบบฝึกผ่านด้วยคำตอบที่ถูก · คำตอบผิดขึ้น ✗ · syntax error · `while True` ขึ้น TIMEOUT · ปุ่ม explorer · 1280px / 375px ไม่เลื่อนแนวนอน

## Python Lab (`lab-web/index.html`)

- เว็บให้น้องอ่านโจทย์ ใส่โค้ด แล้วรัน `test_labNN.py` ตัวเดิมในเบราว์เซอร์ (Pyodide) · TA เดินดูการ์ดผลบนจอ · spec และสิ่งที่ตัดสินแล้ว: `docs/lab-web-spec.md`
- แก้ `lab-web/index.html` ตรง ๆ ได้ (ไม่มี template แล้ว) · ข้อมูลโจทย์มาจาก `lab-data.js`
- น้อง**อัปโหลดไฟล์ `labNN_pN.py` ของข้อนั้น ในหน้าโจทย์ข้อนั้น** (ลากวางได้ · อัปไฟล์ของข้ออื่นผิดหน้าจะถูกกันไว้ · กด "Show the code" ดูโค้ดได้แต่แก้ไม่ได้) · **อัปโหลดเสร็จ = รันเทสข้อนั้นให้เลย** (ตัดสินแล้ว 2026-12-07 ตาม `docs/ux-research-user-journey.md`) · ปุ่มหลัก "Run problem N" รันข้อนั้นซ้ำ · บนจอแคบ (≤960px) มีปุ่ม "↓ Go to the steps" ใต้หัวโจทย์ · error ทุกชนิดมีบรรทัด 💡 ภาษาง่ายใต้ error แรกของแต่ละชนิด (`Site.errorTip` ใน site.js ใช้ร่วมกับ Python guide) · hint ชั้นสุดท้ายมีบรรทัดเตือนให้ลอง hint 1–2 และรันก่อน · "Run all tests" รันทุกข้อที่อัปแล้ว โดยรันทีละข้อแยกกัน (ลูปไม่จบหรือไฟล์พังข้อเดียว ไม่ทำให้ข้ออื่นพัง) · โค้ดเก็บต่อข้อที่ key `pycode:labNN:N` · ช่องเขียนโค้ด (CodeMirror) ซ่อนไว้ ถ้าจะเอากลับมาแก้ `SHOW_EDITOR = true` ใน `lab-web/index.html`
- Python Lab มีเมนูซ้ายตัวเดียวกับ Flowchart Lab (`Site.sideNav` + `Site.initSide` ใน `site.js` · ชื่อบทเรียนในเมนูมาจาก `SITE_LESSON_TITLES` ใน `site-config.js` ต้องตรงกับ `LESSONS` ใน `flowchart-web/index.html`) · หน้าแรก (`#labNN`) หน้าตาเหมือนหน้ารายการโจทย์ของ Lab Flowchart (กว้าง 860px · การ์ดต่อข้อ หัวข้อ = ชื่อเต็มของโจทย์ บรรทัดเล็ก = `fn(params)` · ดาวความยากอยู่ขวา · ป้ายขวา: ข้อในคาบที่ยังไม่ผ่านขึ้น **Required** สีส้มเข้ม · ข้อการบ้านที่ยังไม่รันไม่มีป้าย · รันแล้วขึ้น Passed/Not passed/Error · ปุ่มเขียว "Start 1. …") + "About this lab" พับไว้เหนือรายการ (ก่อนข้อ 1) (How to + คำอธิบาย lab) ไม่มีหน้า About แยกแล้ว · กล่อง "How this page works" อยู่บนสุดของคอลัมน์ขวาทุกหน้าโจทย์ เพราะนักเรียนไม่อ่านหน้า About · **เปิดเต็มครั้งแรก ครั้งต่อไปพับเหลือบรรทัดเดียว** (`Site.howTo`) (ข้อความมาจาก `howtoHtml` ใน `lab-web/index.html`) · หน้ารายการไม่มีกล่องอัปโหลด/Score · แถบ chip (All problems · 1 · 2 …) โผล่เฉพาะหน้าโจทย์ · แถบ chip ยาวเต็มความกว้างอยู่เหนือสองคอลัมน์ แถวเดียว (จอแคบถึงจะขึ้นบรรทัดใหม่) · ข้อที่ต้องทำในคาบ (`when` มีคำว่า class) ติดธง ⚑ ข้อการบ้านไม่ติด
- หน้าโจทย์ Python Lab สองคอลัมน์: ขวา = How this page works + **ขั้นตอน 3 ขั้นมีเลข** ① Get the starter file ② Upload ③ Run the tests and read the result (ปุ่ม Run อยู่ในขั้น ③ เหนือ Score · ขั้นที่ทำแล้วติ๊กเขียว ขั้นถัดไปกรอบคราม · `paintSteps()`) **คงที่ 400px** ส่วนซ้าย (โจทย์) ได้ที่ว่างที่เหลือทั้งหมด (เปิด/หุบเมนูซ้ายแล้วฝั่งโจทย์ยืด/หด) · สองฝั่งเลื่อนไปพร้อมกัน ไม่มี sticky · ไม่มีกล่องไหนมี scrollbar ในตัว · ปุ่ม ← Back (ซ้ายสุด) กับ Next (ขวาสุด) แถวเดียวกันล่างสุดของหน้า
- ปุ่มโหลด stub ของข้อนั้น (จาก `lab.starters` ใน `lab-data.js`) **มีที่เดียว** คือขั้น ① ฝั่งขวา (ตัดปุ่มซ้ำใต้ `def ...` ออกแล้ว 2026-12-04) · stub ไม่มีโค้ดอื่นนอกจากฟังก์ชัน และไม่มีบรรทัด `pass` (docstring อย่างเดียวก็เป็นตัวฟังก์ชันที่ถูกต้อง · น้องเติมโค้ดต่อจาก docstring) (เคยใส่บล็อก `if __name__ == "__main__":` ให้ลองรันด้วย F5 แล้วถอดออก กลัวน้องไปแก้) · แนวทาง: ยังคงให้เขียนเป็นฟังก์ชัน param + return ไม่บังคับ `def main():` เพราะ Searching/Sorting/`timeit` ต้องใช้ฟังก์ชัน และเทสตรวจค่าได้ละเอียดกว่า input/print
- กล่อง **"Draw it first?"** (ใต้กล่องโค้ด `def ...` ในโจทย์) โผล่เมื่อ: lab นั้นมีขั้น Lab Flowchart · ข้อ 3 ขึ้นไป · ค่าเทสทุกค่าเป็นตัวเลข/ข้อความ (ไม่ใช่ list/tuple/dict ที่ผังเก็บไม่ได้) · ลิงก์ไป `flowchart-web/index.html#sandbox/new/<fn>/<params>` · ตอนนี้จึงโผล่เฉพาะ lab01 ข้อ 3–6
- Python Lab เลือกข้อด้วยแถบ chip เหนือโจทย์ (All problems · 1 · 2 …) · เคยลองเปลี่ยนเป็นหน้ารายการโจทย์แล้ว เจ้าของงานชอบ chip มากกว่าสำหรับ Python
- Lab Flowchart ใช้หน้ารายการโจทย์: `#lab/labNN` = list (สถานะแต่ละข้อ) กดเข้าข้อที่ `#lab/labNN/pN` (มี ← All problems + ก่อน/ถัดไป) · หน้าข้อ: lede ประโยคเดียว · โจทย์แสดงแค่ประโยคแรก + ตาราง Call/Returns (`labBrief`) ตัวเต็มพับไว้ · checklist 3 ข้อเป็นแถบสถานะเหนือผัง ให้ผังอยู่ในจอแรก (บอกจำนวนเทส = ตัวอย่างในตาราง + อีกกี่ตัว) · **Save PNG เป็นปุ่มรอง** จนกว่าเทสผ่านครบ ค่อยเป็นปุ่มหลัก (ตัดสินแล้ว 2026-12-07: TA เดินตรวจบนจอ PNG ไม่ต้องเด่น)
- บทเรียน: การ์ด Your turn เรียงตาม PRIMM คือ predict ก่อน build ในบทเดียวกัน
- ต้องใช้เน็ต (โหลด Pyodide + CodeMirror จาก CDN) และต้องเปิดผ่านเว็บเซิร์ฟเวอร์ ไม่ใช่ `file://` · ทดสอบในเครื่องด้วย `python -m http.server` ที่โฟลเดอร์ repo แล้วเปิด `/index.html`
- หน้าตาใช้ชุดเดียวกับ Flowchart Lab

- **โจทย์ speed (lab03 ข้อ 5–6):** ใส่ `· speed` ท้ายบรรทัด `<!-- stars … -->` · TIMEOUT ของข้อนั้นบอกว่า "ช้าเกินไป คิดเรื่อง Big-O" แทน "ลูปไม่จบ" · `test_lab03.py` จับเวลา 5 วินาทีต่อข้อบนเครื่องด้วย thread (บนเว็บให้หน้าเว็บหยุดเอง) แล้วขึ้น `TOO SLOW` · ขนาดเทส 100,000 ตัววัดแล้ว 2026-12-04: เฉลย < 1 วินาทีในเบราว์เซอร์ · ลูปซ้อน/`in` list ในลูป เกิน 5 วินาที
- **โจทย์ class (lab04):** ใน `test_lab04.py` แต่ละ case = `(args ของ class, [(method, args, ค่าที่ต้องได้)])` · args `None` = อ่าน attribute · `ANY` = ไม่ตรวจค่า · `build_lab_data.py` อ่าน `class ชื่อ:` + `__init__` ในโจทย์ · case ของ class และ input ใหญ่ไม่ใส่ใน `lab-data.js`

**ตรวจหลังแก้ทุกครั้ง** ที่ 1280px และ 375px: เฉลย `ta-only/` ได้เต็ม · stub เปล่าได้ NOT DONE · syntax error · `while True` ขึ้น TIMEOUT และหน้าไม่ค้าง · `input()` ขึ้นข้อความเตือน · Run problem N · โค้ดเปลี่ยนแล้วการ์ดเตือน · Save result PNG · Upload .py · หน้า Results ตรงกับผล · module ที่ยังไม่เปิดขึ้นหน้าล็อก · console ไม่มี error · มือถือไม่เลื่อนแนวนอน

## Git

- commit / push เมื่อเจ้าของงานสั่งเท่านั้น
- `ta-only/` อยู่ใน repo นี้ได้ (TA ใช้ร่วมกัน) · ถ้าจะเปิด repo ให้น้องดู ต้องย้าย `ta-only/` ออกก่อน
- `(delete this)/` คือไฟล์รอเจ้าของลบ และ `.impeccable/` เป็นไฟล์ของเครื่องมือ ทั้งสองอยู่นอก git

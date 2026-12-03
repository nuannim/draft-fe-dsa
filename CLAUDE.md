# CLAUDE.md — draft-fe-dsa

งานของ TA วิชา Data Structures & Algorithms ภาคอินเตอร์ (FE): lab ปรับพื้น Python 4 สัปดาห์ ก่อนเข้า lab Searching / Sorting / `timeit`
ภาพรวม lab และแผนที่โฟลเดอร์อยู่ใน `README.md` · **งานค้างทั้งหมดอยู่ใน `TODO.md` ที่เดียว** อ่านก่อนเริ่มงานทุกครั้ง

## ผู้อ่านสองกลุ่ม

- **น้อง (นักศึกษา):** `lab*/`, `flowchart-web/`, `README.md` เขียนเป็นภาษาอังกฤษ ประโยคสั้น ศัพท์ง่าย (ภาษาอังกฤษไม่ใช่ภาษาแม่ของหลายคน)
- **TA:** `ta-only/`, `CLAUDE.md`, `TODO.md` เขียนภาษาไทยได้

## กฎของโจทย์ lab (ตัดสินแล้ว)

1. ทุกข้อเป็น **function** รับค่าผ่าน parameter และ `return` คำตอบ · ไฟล์ test เรียก function แล้วเทียบค่าที่ return (ไม่มี `input()` และไม่ใช้ `print` เป็นคำตอบ)
2. ต่อ lab มี 3 ไฟล์: `labNN.md` (โจทย์) · `labNN.py` (stub ให้น้องเติม) · `test_labNN.py` (รัน `python test_labNN.py` หรือ `python test_labNN.py 3` ได้ด้วย Python 3 ล้วน ไม่ต้องลง pytest)
3. lab ละ **6 ข้อ**: ข้อ 1–2 ส่งในคาบ (รูป flowchart จาก Sandbox + function) · ข้อ 3–6 การบ้าน (function อย่างเดียว)
4. ทุกข้อมี **hint 3 ชั้น** ใน `<details>`: ไอเดีย → โครง flowchart เป็นคำ → pseudo-code
5. เนื้อของแต่ละ lab ใช้แค่เรื่องที่สอนถึงแล้ว: lab01 = function + if/else (แก้ได้โดยไม่ใช้ loop) · lab02 = loop · lab03 = matplotlib + Big-O · lab04 = basic OOP · flowchart มีเฉพาะ lab01–02
6. เฉลยไปที่ `ta-only/`: `labNN_solution.py` · flowchart เฉลยข้อ 1–2 เป็น `.json` ที่เปิดใน Sandbox ได้ · `ta-notes.md` (จุดที่น้องพลาดบ่อย + คำถามชวนคิด)
7. ไอเดียโจทย์ดูจาก repo วิชา PSCP ได้ (FewIT20/labs-pscp65 · polymercatzz/pscp) แต่เขียนใหม่เป็นแบบ return ทั้งหมด และเขียนเฉลยเอง

`lab01/` คือต้นแบบของทุกข้อข้างบน ทำ lab ใหม่ให้หน้าตาเหมือน lab01

## Flowchart Lab (`flowchart-web/index.html`)

- **ไฟล์ HTML ไฟล์เดียว เปิดจาก `file://` ได้ ใช้งานออฟไลน์ได้ครบ** ยกเว้นฟอนต์ที่โหลดจากลิงก์ Google Fonts (ตัดสินแล้ว ไม่ฝังฟอนต์) · ถ้าไม่มีเน็ตจะใช้ฟอนต์สำรอง Segoe UI / Consolas แทน · ห้ามเพิ่มลิงก์ภายนอกอื่น
- บทเรียน 6 บท + Sandbox · กำลังจะรวมกับ Python Lab เป็นเว็บเดียวที่มี Roadmap บังคับเดิน (wireframe + สิ่งที่ตัดสินแล้ว: `docs/wireframe-roadmap.html`) · ส่วน Flowchart ยังต้องใช้ออฟไลน์ได้ ส่วน Python ใช้เน็ตได้
- flowchart แบบมีโครงสร้าง: บล็อกเรียงลงแนวตั้ง แทรกด้วยปุ่ม + บนลูกศร จึงแปลงเป็น Python ได้ตรงตัวเสมอ
- Python โชว์ตลอดในบทเรียน · ซ่อน (พับไว้) ใน Sandbox เพราะน้องต้องฝึกแปลงเอง
- เลย์เอาต์: หน้าบทเรียนตัวหนังสือกว้าง 640px กล่องผัง 860px · Sandbox กว้าง 940px · ปุ่ม Run/Step/Reset อยู่ใต้ผัง กรอบผังสูงคงที่ · ตาราง Variables เห็นตลอด
- สี/ฟอนต์: IBM Plex Sans Thai Looped + IBM Plex Mono · พื้นขาวเย็น ปุ่มหลักคราม `#4338ca` · สีรูปทรงบล็อกเป็นความหมายของบล็อก คงไว้ตามเดิม
- ข้อความในบล็อก flowchart ใช้ Consolas เพราะโค้ดวัดความกว้างกล่องด้วยฟอนต์นี้ และ PNG ที่ export ใช้ฟอนต์เว็บไม่ได้

**ตรวจหลังแก้เว็บทุกครั้ง** ในเบราว์เซอร์จริงที่กว้าง 1280px และ 375px: Run · Step · Pause · Reset · ข้อ predict · ปุ่ม Check · เพิ่มบล็อก + Undo · ซูม/Fit · Export PNG · Save/Open .json · console ไม่มี error · มือถือไม่เลื่อนแนวนอน

## เว็บรวม: Roadmap + Flowchart Lab + Python Lab

- `index.html` (รากของ repo) = กรอกรหัส 8 หลัก → Roadmap → หน้า Results (`#results`) · ทุกหน้าถามรหัสก่อน (เก็บใน `sessionStorage` เพราะเครื่องในห้อง lab เป็นเครื่องสาธารณะ) · ปุ่ม "Not you?" ออกจากรหัส
- `site-config.js` = ลำดับของแต่ละ week + **`openWeeks`** · TA ปลด week ด้วยการแก้เลขนี้แล้ว push ก่อนคาบ (ไม่มีปุ่มปลดในเว็บ) · ใน week ที่เปิดแล้วเดินไปมาได้อิสระ ข้าม week ไม่ได้
- `site.js` = โค้ดที่ทุกหน้าใช้ร่วม (รหัส · ความก้าวหน้า · ปุ่ม Next สีเขียว `#1f8a4c` · หน้าล็อก) · ความก้าวหน้าเก็บใน `localStorage` แยกตามรหัส `site:<รหัส>:…` (รายการ key อยู่หัวไฟล์) · ไม่มี server ผลหายได้ ผล final คือตอน TA เดินตรวจ
- `lab-data.js` = **ไฟล์ที่ build ได้มา ห้ามแก้มือ** · แก้ `lab*/labNN.md` หรือ `test_labNN.py` แล้วรัน `python tools/build_lab_data.py` · ใต้หัวข้อ `## Problem N` ใน `labNN.md` ต้องมีบรรทัด `<!-- stars: 2.5 · due: 2026-12-17 23:59 -->` (ดาว 0–5 ครึ่งได้) ไม่มีแล้ว build จะ error
- Lab Flowchart (`flowchart-web/index.html#lab/labNN`) เสร็จเมื่อผังรันแล้วได้คำตอบถูกกับค่าเทสจาก `test_labNN.py` ทุกค่า (ไม่ตรวจหน้าตาผัง) + กด Save PNG

## Python Lab (`lab-web/index.html`)

- เว็บให้น้องอ่านโจทย์ ใส่โค้ด แล้วรัน `test_labNN.py` ตัวเดิมในเบราว์เซอร์ (Pyodide) · TA เดินดูการ์ดผลบนจอ · spec และสิ่งที่ตัดสินแล้ว: `docs/lab-web-spec.md`
- แก้ `lab-web/index.html` ตรง ๆ ได้ (ไม่มี template แล้ว) · ข้อมูลโจทย์มาจาก `lab-data.js`
- ต้องใช้เน็ต (โหลด Pyodide + CodeMirror จาก CDN) และต้องเปิดผ่านเว็บเซิร์ฟเวอร์ ไม่ใช่ `file://` · ทดสอบในเครื่องด้วย `python -m http.server` ที่โฟลเดอร์ repo แล้วเปิด `/index.html`
- หน้าตาใช้ชุดเดียวกับ Flowchart Lab

**ตรวจหลังแก้ทุกครั้ง** ที่ 1280px และ 375px: เฉลย `ta-only/` ได้เต็ม · stub เปล่าได้ NOT DONE · syntax error · `while True` ขึ้น TIMEOUT และหน้าไม่ค้าง · `input()` ขึ้นข้อความเตือน · Run problem N · โค้ดเปลี่ยนแล้วการ์ดเตือน · Save result PNG · Upload .py · หน้า Results ตรงกับผล · week ที่ยังไม่เปิดขึ้นหน้าล็อก · console ไม่มี error · มือถือไม่เลื่อนแนวนอน

## Git

- commit / push เมื่อเจ้าของงานสั่งเท่านั้น
- `ta-only/` อยู่ใน repo นี้ได้ (TA ใช้ร่วมกัน) · ถ้าจะเปิด repo ให้น้องดู ต้องย้าย `ta-only/` ออกก่อน
- `(delete this)/` คือไฟล์รอเจ้าของลบ และ `.impeccable/` เป็นไฟล์ของเครื่องมือ ทั้งสองอยู่นอก git

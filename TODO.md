# TODO — draft-fe-dsa

งานค้างของ lab ปรับพื้น Python ทั้งหมดอยู่ที่นี่ที่เดียว · กฎของงานอยู่ใน `CLAUDE.md`
ทำเสร็จแล้วติ๊ก `[x]` แล้วย้ายลง `## Done` พร้อมวันที่ · ใส่ชื่อคนทำในวงเล็บถ้าแบ่งงานกัน

## To do

### เว็บ Flowchart Lab

- [ ] **ตรวจเว็บ + lab01 รอบสุดท้าย:** เปิด `flowchart-web/index.html` กับ `lab01/` แล้วจดสิ่งที่ต้องแก้ไว้ใต้ข้อนี้ ก่อนเริ่ม lab02

### เส้นทางบังคับเดิน (Roadmap) + หน้า Results · wireframe: `docs/wireframe-roadmap.html`

นายสั่ง 2026-12-03: หน้าแรก = กรอกรหัส → Roadmap ที่ล็อกตาม week → lesson / Lab Flowchart / Lab Python ต่อกันด้วยปุ่ม Next สีเขียว · ข้ามไปมาได้เฉพาะใน week เดียวกัน · หน้า Results แยก: สถานะ · ดาว (0–5 มีครึ่ง) · ชื่อโจทย์ · deadline

- ตัดสินแล้ว: **C (แก้รอบสอง)** TA ปลด week เองทั้งเว็บ ด้วยค่า `open_weeks` ในไฟล์ตั้งค่า แก้แล้ว push ก่อนคาบ · ไม่ผูกกับผลของน้อง
- ตัดสินแล้ว: **A** Lab Flowchart เสร็จเมื่อผังรันแล้วได้คำตอบถูกกับค่าเทส (ไม่ตรวจหน้าตาผัง) + Save PNG
- ตัดสินแล้ว: **ไม่มีปุ่ม TA unlock** (ไม่จำเป็นเมื่อ TA ปลดด้วยการ push)
- ตัดสินแล้ว: **B** ใน week เดียวกันไม่ล็อก Lab Python เปิดได้เลย ปุ่ม Next ใน week เขียวเสมอ · ล็อกเฉพาะข้าม week
- ตัดสินแล้ว: **D** สถานะ = "ทำแล้ว" ในเครื่อง ผล final คือตอน TA เดินตรวจ · **E** ดาว + deadline เขียนใน `labNN.md` แล้ว build ดึงไป · **G** เว็บเดียว หลายไฟล์ HTML (`index.html` = รหัส + Roadmap + Results) แชร์ความก้าวหน้าเดียวกัน
- ตัดสินแล้ว: **F** ไม่ใช้ Supabase · ผลเก็บในเบราว์เซอร์แยกตามรหัส หายได้ · ถามรหัสทุกครั้งที่เปิดเว็บ + ปุ่ม "Not you?" · ไม่ทำ Export/Import รอบแรก
- [ ] **นายลองเดินทั้งเส้นทาง** (รหัส → Roadmap → lesson 1–4 → Lab 01 Flowchart → Lab 01 Python → Results) แล้วจดสิ่งที่ต้องแก้ไว้ใต้ข้อนี้
- [ ] **ใส่วันคาบ / deadline จริงของ lab01** ใน `lab01/lab01.md` (ตอนนี้เป็นค่าสมมติ: ในคาบ 2026-12-10 12:00 · การบ้าน 2026-12-17 23:59) แล้วรัน `python tools/build_lab_data.py`
- [ ] **ก่อนคาบ week 2:** แก้ `openWeeks: 2` ใน `site-config.js` แล้ว push (ต้องมี lab02 ก่อน ไม่งั้นการ์ดขึ้น "not ready yet")

### เว็บทำ lab (อ่านโจทย์ · ใส่โค้ด · รันเทส) · spec: `docs/lab-web-spec.md`

- [ ] **นายลองใช้ Python Lab แล้วจดสิ่งที่ต้องแก้ไว้ใต้ข้อนี้** (เปิดผ่านเว็บเซิร์ฟเวอร์ เช่น `python -m http.server` ที่โฟลเดอร์ repo แล้วเข้า `/lab-web/` · เปิดจาก `file://` ไม่ได้)
- [ ] **แก้ `lab01.md` ให้บอกน้องว่ารันเทสในเว็บได้** แล้วรัน `python tools/build_lab_data.py`
- [ ] **อัปเดต `README.md`:** เพิ่มเว็บรวม (`index.html` · `site*.js` · `lab-data.js` · `lab-web/`) ในแผนที่โฟลเดอร์และวิธีใช้
- [ ] **เขียนขั้นตอนเอาหน้าเว็บขึ้น GitHub Pages ของอาจารย์** (เอาไปเฉพาะ `index.html` · `site.js` · `site-config.js` · `lab-data.js` · `flowchart-web/` · `lab-web/` · ห้ามเอา `ta-only/`)

### lab02 — loop (มี flowchart)

ข้อที่เลือกไว้แล้ว: `is_harshad` · `fizzbuzz` · `to_binary` · ต้องหาเพิ่มอีก 3 ข้อ

- [ ] **เลือกโจทย์ครบ 6 ข้อ:** เรียงจากง่ายไปยาก ข้อ 1–2 (ส่งในคาบ) ต้องวาด flowchart ใน Sandbox ได้โดยไม่ยาวเกินจอ
- [ ] **`lab02/lab02.md`:** โจทย์ภาษาอังกฤษง่าย ๆ + ตัวอย่าง input/output + hint 3 ชั้นต่อข้อ (แบบเดียวกับ `lab01/lab01.md`)
- [ ] **`lab02/lab02_p1.py` … `lab02_p6.py` + `lab02/test_lab02.py`:** stub ไฟล์ละข้อ กับ test แบบเดียวกับ lab01
- [ ] **เฉลย `ta-only/`:** `lab02_solution/` (ไฟล์ละข้อ ต้องผ่าน test ทุกข้อ) · `lab02_flowcharts/p1.json`, `p2.json` · เติม `ta-notes.md`
- [ ] **อัปเดต `README.md`:** ตาราง lab เปลี่ยนสถานะ lab02 เป็น ready

### lab03 – lab04 (Python ล้วน ไม่มี flowchart) · ทำหลัง lab02

- [ ] **lab03:** matplotlib + Big-O · เตรียมไป lab `timeit`
- [ ] **lab04:** basic OOP

## Done

### 2026-12-03

- [x] เว็บรวมแบบบังคับเดิน: `index.html` (รหัส · Roadmap · Results) · `site.js` + `site-config.js` (`openWeeks`) · `lab-data.js` จาก `tools/build_lab_data.py` (ดาว + deadline อ่านจาก `labNN.md`) · Lab Flowchart ใน `flowchart-web/#lab/lab01` ตรวจด้วยค่าเทส · ปุ่ม Next สีเขียวทุกหน้า · ความก้าวหน้าแยกตามรหัส
- [x] แก้คำพิมพ์ผิด "A vtest file" ใน `lab01.md`
- [x] เว็บ Flowchart Lab จัดเลย์เอาต์ใหม่ (บทเรียน 640/860 · Sandbox 940 · ปุ่มรันใต้ผัง · Variables เห็นตลอด) + เปลี่ยนสีและฟอนต์
- [x] Python Lab (`lab-web/index.html`) ต้นแบบใช้กับ Lab 01 ได้: โจทย์จาก `lab01.md` · editor มีสี · Upload / Download .py · รัน `test_lab01.py` ด้วย Pyodide ใน worker (timeout 5 วินาที) · การ์ดผลตรวจ + Save result PNG · (ต่อมาเปลี่ยนเป็น `lab-data.js` จาก `tools/build_lab_data.py`)
- [x] Flowchart Lab มีลิงก์ไป Python Lab (และ Python Lab มีลิงก์กลับ)
- [x] ฟอนต์เว็บ: ตัดสินใจเก็บลิงก์ Google Fonts ไว้ ไม่ฝังฟอนต์ในไฟล์ (ไม่มีเน็ตจะใช้ Segoe UI / Consolas แทน)

### 2026-12-02

- [x] lab01 (function + if/else) ครบ 6 ข้อ + test + เฉลย + flowchart เฉลยข้อ 1–2
- [x] เว็บ Flowchart Lab: บทเรียน 6 บท + Sandbox (Export PNG · Save/Open .json)

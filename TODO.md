# TODO — draft-fe-dsa

งานค้างของ lab ปรับพื้น Python ทั้งหมดอยู่ที่นี่ที่เดียว · กฎของงานอยู่ใน `CLAUDE.md`
ทำเสร็จแล้วติ๊ก `[x]` แล้วย้ายลง `## Done` พร้อมวันที่ · ใส่ชื่อคนทำในวงเล็บถ้าแบ่งงานกัน

## To do

### เว็บ Flowchart Lab

- [ ] **ฝังฟอนต์ในไฟล์:** เอาลิงก์ Google Fonts ออก แล้วฝัง IBM Plex Sans Thai Looped (400/600/700) + IBM Plex Mono (400/600) เป็น `@font-face` แบบ base64 ใน `index.html` · ใช้เฉพาะ subset ตัวอักษรละติน (+ ไทยถ้าจำเป็น) ให้ไฟล์โตน้อยที่สุด · ตรวจว่าปิดเน็ตแล้วฟอนต์ยังขึ้น
- [ ] **ตรวจเว็บ + lab01 รอบสุดท้าย:** เปิด `flowchart-web/index.html` กับ `lab01/` แล้วจดสิ่งที่ต้องแก้ไว้ใต้ข้อนี้ ก่อนเริ่ม lab02

### lab02 — loop (มี flowchart)

ข้อที่เลือกไว้แล้ว: `is_harshad` · `fizzbuzz` · `to_binary` · ต้องหาเพิ่มอีก 3 ข้อ

- [ ] **เลือกโจทย์ครบ 6 ข้อ:** เรียงจากง่ายไปยาก ข้อ 1–2 (ส่งในคาบ) ต้องวาด flowchart ใน Sandbox ได้โดยไม่ยาวเกินจอ
- [ ] **`lab02/lab02.md`:** โจทย์ภาษาอังกฤษง่าย ๆ + ตัวอย่าง input/output + hint 3 ชั้นต่อข้อ (แบบเดียวกับ `lab01/lab01.md`)
- [ ] **`lab02/lab02.py` + `lab02/test_lab02.py`:** stub กับ test แบบเดียวกับ lab01
- [ ] **เฉลย `ta-only/`:** `lab02_solution.py` (ต้องผ่าน test ทุกข้อ) · `lab02_flowcharts/p1.json`, `p2.json` · เติม `ta-notes.md`
- [ ] **อัปเดต `README.md`:** ตาราง lab เปลี่ยนสถานะ lab02 เป็น ready

### lab03 – lab04 (Python ล้วน ไม่มี flowchart) · ทำหลัง lab02

- [ ] **lab03:** matplotlib + Big-O · เตรียมไป lab `timeit`
- [ ] **lab04:** basic OOP

## Done

### 2026-12-03

- [x] เว็บ Flowchart Lab จัดเลย์เอาต์ใหม่ (บทเรียน 640/860 · Sandbox 940 · ปุ่มรันใต้ผัง · Variables เห็นตลอด) + เปลี่ยนสีและฟอนต์

### 2026-12-02

- [x] lab01 (function + if/else) ครบ 6 ข้อ + test + เฉลย + flowchart เฉลยข้อ 1–2
- [x] เว็บ Flowchart Lab: บทเรียน 6 บท + Sandbox (Export PNG · Save/Open .json)

# อัปเดตเว็บบน GitHub Pages ของวิชา

สำหรับ TA · **ตั้งแต่ 2026-12-14 เว็บอยู่ที่ repo วิชา `DSA_AIEE` โฟลเดอร์ `docs/` แล้ว** (GitHub `noswolf/DSA_AIEE` ซึ่งเปลี่ยนชื่อเป็น `noswolf/DSA_SIIE` · GitHub Pages ขึ้นจาก `docs/`) · แก้ที่นั่นที่เดียว ไม่ต้องก๊อปจาก repo นี้แล้ว (repo นี้เหลือแค่ของ TA)

repo วิชาใครก็เปิดดูได้ทุกไฟล์ (พิมพ์ URL ตรง ๆ ก็เข้าได้) · **ห้ามเอา `ta-only/` หรือไฟล์ของ repo นี้ไปใส่**

## ก่อนคาบ

1. แก้ `DSA_AIEE/docs/site-config.js`: `requireId: true` · module ที่เปิด
   - ตอนนี้ `modules` มีแค่ Module 1–2 (`openModules: 2`) · จะเปิด Module 3–4 ให้เอา entry `n: 3` / `n: 4` กลับมา (ของเต็มอยู่ใน `site-config.js` ที่ commit `18be332` ของ repo นี้) แล้วเพิ่ม `openModules` และ `endOfDayModules`
2. ถ้าแก้ `labNN.md`, `labNN_pN.py` หรือ `test_labNN.py` ให้รัน `python tools/build_lab_data.py` ที่ `DSA_AIEE/docs` (สร้าง `lab-data.js` ใหม่ ห้ามแก้ไฟล์นี้ด้วยมือ) · ไม่มีวันส่งแล้ว: บรรทัดใต้หัวข้อโจทย์เป็น `<!-- stars: N -->` เฉย ๆ
3. เปิดเช็คในเครื่อง: `python -m http.server` ที่ `DSA_AIEE/docs` แล้วเข้า `http://localhost:8000/` (ตาม checklist ใน `CLAUDE.md`)
4. เช็คเฉลยกับเทสใหม่: ก๊อป `ta-only/labNN_solution/*.py` กับ `DSA_AIEE/docs/labNN/test_labNN.py` ไปโฟลเดอร์ชั่วคราว**นอก repo** แล้วรัน `python test_labNN.py` ต้องได้ `Score: 6/6`
5. `git status` ใน DSA_AIEE ต้องไม่มีไฟล์เฉลย · **ถามเจ้าของงานก่อน commit + push** (repo ใช้ร่วมกับอาจารย์และ TA คนอื่น)

## เช็คหลังขึ้นเว็บ

- เปิดลิงก์แล้วขึ้นหน้ากรอกรหัส → Roadmap เปิดแค่ module ที่ตั้งไว้
- บทเรียน Flowchart รันได้ · Python guide กับ Python Lab รันโค้ดได้ (โหลด Pyodide ครั้งแรกช้า)
- Python Lab: อัปเฉลยหนึ่งข้อจากเครื่องแล้วกด Run problem ได้ผ่าน
- ไม่มีคำว่า "due" หรือ "undefined" ในหน้าโจทย์

ความก้าวหน้าของน้องเก็บในเบราว์เซอร์ อัปเว็บใหม่แล้วไม่หาย

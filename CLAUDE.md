# CLAUDE.md — ของ TA lab ปรับพื้น Python (DSA SIIE)

**กฎของเว็บและ lab ทั้งหมดอยู่ที่ `C:\Users\noey\Desktop\DSA_AIEE\CLAUDE.md`** (commit อยู่ใน repo วิชา) · โหลดให้อัตโนมัติ:
@../DSA_AIEE/CLAUDE.md

ไฟล์นี้เก็บแค่เรื่องของ TA ที่ไม่ควรขึ้น repo วิชา · งานค้างทั้งหมดอยู่ใน `TODO.md` ที่เดียว อ่านก่อนเริ่มงานทุกครั้ง

## ไฟล์อยู่ไหน (ย้ายแล้ว 2026-12-14)

- **ของนักศึกษาทั้งหมดอยู่ที่ `C:\Users\noey\Desktop\DSA_AIEE\docs\`** (GitHub `noswolf/DSA_AIEE` ซึ่ง GitHub เปลี่ยนชื่อเป็น `noswolf/DSA_SIIE` แล้ว · ขึ้น GitHub Pages จาก `docs/`) · แก้เว็บ/lab ที่นั่นที่เดียว
- repo นี้ (`C:\Users\noey\Desktop\draft-fe-dsa`, GitHub `nuannim/draft-fe-dsa`) เหลือแค่ของ TA: `ta-only/` · `docs/` (spec · UX research · wireframe · ขั้นตอน deploy) · `flowchart-web/wireframe-options.html` · `CLAUDE.md` · `TODO.md` · `README.md` · **ต้องเป็น private** เพราะมีเฉลย
- ไฟล์ของ TA (repo นี้) เขียนภาษาไทยได้ · `README.md` เป็นภาษาอังกฤษ

## เฉลยและที่มาของโจทย์

- เฉลยอยู่ที่ `ta-only/`: `labNN_solution/` (ไฟล์ละข้อ ชื่อเดียวกับ stub) · `labNN_flowcharts/` (flowchart เฉลยข้อ 1–2 เป็น `.json` เปิดใน Sandbox ได้) · `ta-notes.md` (จุดที่น้องพลาดบ่อย + คำถามชวนคิด)
- ไอเดียโจทย์ดูจาก repo วิชา PSCP ได้ (FewIT20/labs-pscp65 · polymercatzz/pscp) แต่เขียนใหม่เป็นแบบ return ทั้งหมด และเขียนเฉลยเอง
- เช็คเฉลย: ก๊อป `ta-only/labNN_solution/*.py` กับ `DSA_AIEE/docs/labNN/test_labNN.py` ไปโฟลเดอร์ชั่วคราวนอก repo แล้วรัน `python test_labNN.py` ต้องได้ `Score: 6/6`

## เรื่องที่ไม่เขียนใน repo วิชา (น้องอ่านได้)

- ปุ่ม "I'm a teacher" ไม่มีรหัสผ่าน น้องกดได้เหมือนกัน · ไม่เสียอะไรเพราะ TA ตรวจโดยให้รันสด
- รหัสเจ้าของในไฟล์ .json (`owner` · `savedBy` · `sig` = checksum ใน `jsonSig` / `makeJsonData`) เป็นแค่ตัวขัดการลอก โค้ดฝั่งเบราว์เซอร์ คนที่ตั้งใจปลอมได้ · แก้ `owner` มือ → `sig` ไม่ตรง → popup + `edited: true` · ไฟล์เก่าไม่มี owner (เช่น เฉลย TA) ใครเปิดก็เป็นเจ้าของ
- **config เต็มของ Module 3–4** อยู่ใน `site-config.js` ของ repo นี้ที่ commit `18be332` · ก่อนคาบ Module 3–4 เอา entry `n: 3` / `n: 4` กลับไปใส่ `DSA_AIEE/docs/site-config.js` แล้วเพิ่ม `openModules` และ `endOfDayModules`
- Projector mode ปิดไว้เพราะยังไม่เสร็จ (สไลด์ผัง flowchart สำหรับห้อง lecture ยังไม่ลงตัว) · รายละเอียดการออกแบบเดิมดูได้ใน `CLAUDE.md` ฉบับ commit `18be332`
- รายละเอียดเต็มของการตัดสินใจทุกเรื่อง (วันที่ · ใครขอ · ทำไม) อยู่ใน `CLAUDE.md` ฉบับก่อน 2026-12-14 ใน git history ของ repo นี้

## Git

- commit / push เมื่อเจ้าของงานสั่งเท่านั้น ทั้งสอง repo · **DSA_AIEE ต้องถามก่อนทุกครั้ง แม้จะรีบ** (อาจารย์และ TA คนอื่นเห็นประวัติ commit)
- **ห้ามเอาของจาก `ta-only/` หรือไฟล์ของ repo นี้เข้า DSA_AIEE เด็ดขาด** และห้ามเขียนชื่อ repo นี้ในไฟล์ของ DSA_AIEE
- `ta-only/`, `docs/`, `(delete this)/` อยู่ใน git ของ repo นี้ · `.impeccable/` บางไฟล์อยู่นอก git (ไฟล์ของเครื่องมือ)

# TODO — lab ปรับพื้น Python (DSA SIIE)

**ย้ายแล้ว 2026-12-14:** ไฟล์เว็บและ lab อยู่ที่ `DSA_AIEE/docs/` (path ของเว็บ/lab ในไฟล์นี้นับจากตรงนั้น) · repo `draft-fe-dsa` เหลือแค่ของ TA · ดู `CLAUDE.md`

งานค้างของ lab ปรับพื้น Python ทั้งหมดอยู่ที่นี่ที่เดียว · กฎของงานอยู่ใน `CLAUDE.md`
ทำเสร็จแล้วติ๊ก `[x]` แล้วย้ายลง `## Done` พร้อมวันที่ · ใส่ชื่อคนทำในวงเล็บถ้าแบ่งงานกัน

## To do

- [ ] **ก่อนคาบทุกสัปดาห์:** แก้ `thisWeek` คู่กับ `openModules` ใน `docs/site-config.js` (เช่น week 5 → `thisWeek: [5]`)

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
- [ ] **นายลองเดินทั้งเส้นทาง** (รหัส → Roadmap → lesson 1–5 → Lab 01 Flowchart → Lab 01 Python → Results) แล้วจดสิ่งที่ต้องแก้ไว้ใต้ข้อนี้
- [x] ~~ใส่วันคาบ / deadline จริงของ lab01~~ ไม่ใช้วันส่งแล้ว (2026-12-14 เอาออกจาก `labNN.md` ทุก lab · build ไม่บังคับ `due` แล้ว)
- [x] ~~ใส่วันคาบ / deadline จริงของ lab03–04~~ ไม่ใช้วันส่งแล้ว (2026-12-14)
- [x] **ก่อนคาบแรกจริง:** ลด `openModules` จาก 4 เป็น 2 (2026-12-14 · Module 3–4 เอาออกจาก `modules` ใน `site-config.js` ด้วย)
- [ ] **ก่อนคาบ Module 3–4:** เอา Module 3–4 กลับมาใน `DSA_AIEE/docs/site-config.js` (วิธีอยู่ในหัวข้อ "เรื่องที่ไม่เขียนใน repo วิชา" ของ `CLAUDE.md`) · ถามนายก่อน commit / push
- [ ] **นายลองเดิน Module 3–4** (หน้า guide 8 หน้า → Lab 03 → Lab 04) ครั้งแรกที่รันกราฟต้องรอโหลด matplotlib 10–20 วินาที
- [x] ~~ใส่วันคาบ / deadline จริงของ lab02~~ ไม่ใช้วันส่งแล้ว (2026-12-14)
- [ ] **นายลองเดินช่วงบ่าย** (บทที่ 6–8 → Lab 02 Flowchart → Python guide 5 หน้า (Strings … More about functions) → Lab 02 Python) แล้วจดสิ่งที่ต้องแก้ไว้ใต้ข้อนี้

### เว็บทำ lab (อ่านโจทย์ · ใส่โค้ด · รันเทส) · spec: `docs/lab-web-spec.md`

- [ ] **นายลองใช้ Python Lab แล้วจดสิ่งที่ต้องแก้ไว้ใต้ข้อนี้** (เปิดผ่านเว็บเซิร์ฟเวอร์ เช่น `python -m http.server` ที่โฟลเดอร์ `DSA_AIEE/docs` แล้วเข้า `/lab-web/` · เปิดจาก `file://` ไม่ได้)
- [x] **เอาเว็บขึ้น GitHub Pages ของอาจารย์** (2026-12-14 · เพื่อน TA ขึ้น lab 1–2 ก่อน แล้วย้ายเว็บล่าสุด + `lab01`–`lab04` + `tools/` ไป `DSA_AIEE/docs/`)
- [ ] **(นาย) ตั้ง `nuannim/draft-fe-dsa` เป็น private · ปิด GitHub Pages ของ repo นี้ · เปลี่ยนชื่อ repo เช่น `dsa-siie-ta`** (ตอนนี้เป็น public และเฉลยใน `ta-only/` โหลดได้ทาง `nuannim.github.io/draft-fe-dsa/ta-only/...`)
- [ ] **อัปเดต remote ของ DSA_AIEE** เป็น `https://github.com/noswolf/DSA_SIIE.git` (GitHub เปลี่ยนชื่อ repo แล้ว · ตอนนี้ push ได้ผ่าน redirect)

### Module 3–4: Colab · ข้อ 7 (plan 400 ใน "my personal researcher 2")

- [ ] **(นาย) ตรวจงาน plan 400 แล้วสั่ง commit / push `DSA_AIEE`** · ลิงก์ "Open in Colab" (`colab.research.google.com/github/noswolf/DSA_SIIE/blob/main/docs/lab03/lab03.ipynb`) ใช้ได้หลัง push เท่านั้น · หลัง push ลองเปิดลิงก์ lab03 กับ lab04 ใน Colab 1 ครั้ง
- [ ] **ถามอาจารย์:** อยากให้เว็บตรวจ notebook ของ lab จริง (Lab 5 ขึ้นไป · Lab 6 linear/binary search · hash table · linked list) ด้วยไหม · ตอนนี้เว็บอ่าน .ipynb ได้แล้ว แต่ต้องมีชุดเทสต่อ lab (ทดลองอ่าน `IGNORE/TA/week3/student_DSA_Lab_6.ipynb` ได้ไม่ error) · ตัดออกจาก plan 400 ตามที่นายสั่ง
- [ ] **ถามเพื่อน TA:** ข้อ 7 ของ lab03 (TA ดูในคาบ) ใช้เวลาราว 15 นาที ใส่ในคาบ Module 3 ทันไหม

### หลังจบเทอม (ยังไม่ต้องทำ)

- [ ] **ย้าย `docs/ux-research-user-journey.md` ไป "my personal researcher 2"** ให้เป็น single source of truth (ส่วนหลักที่ใช้ได้ทั่วไป) · ระหว่างเทอมเก็บไว้ที่เดิมก่อน เพื่อน TA จะได้อ่านด้วย (นายสั่ง 2026-12-07)

## Done

### 2026-12-18

- [x] plan 402: หน้า About ของ lab มีปุ่ม "Upload your .ipynb" ส่งไฟล์เดียวตรวจทุกข้อ ผลขึ้นรายข้อในหน้าเดียว · แก้ข้อความ lab03/lab04/guide ที่ไม่ชัด 15 จุด (import ของข้อ 7 · อธิบาย `nxt` · `length()` ห้ามใช้ `len(self.values)` ฯลฯ) · `?v=20261218c` · push `bb3a312`
- [ ] **ถามนาย (plan 402):** lab03 ข้อ 7 เส้น `sum(range(n))` แบนติดพื้นเมื่อวาดคู่ `count_pairs` (เร็วกว่าราว 1000 เท่า) น้องอ่าน Big-O จากกราฟยาก · จะให้ print ตัวเลข `t_sum` / ใช้ `plt.yscale('log')` / หรือคงไว้
- [x] plan 401: Roadmap กรอบเดียว "This week" ครอบ Module 3–4 แทน "You are here" (ค่า `thisWeek` ใน `site-config.js`) · ซ่อนปุ่ม/ลิงก์ Results (`showResults: false` · `#results` ยังเปิดจาก URL ได้ · ขั้นสุดท้ายปุ่มเขียวเป็น "Back to the roadmap") · Flowchart ลาก block ไปวาง + อื่นได้ (เมาส์) + ปุ่ม Move ในกล่องแก้ (จอสัมผัส) · ลากเข้าในตัวเองไม่ได้ · Undo คืนได้ · `.json` รูปแบบเดิม · bump `?v=20261218b` · ยังไม่ commit / push
- [x] plan 400: lab03 ข้อ 7 Time It and Plot It (`*(check: by TA)*` · ไม่มีเทส ไม่นับคะแนน) · lab04 ข้อ 7 Follow the Chain (class `Chain` เกือบ linked list · นับคะแนน) · starter notebook `lab03.ipynb` `lab04.ipynb` + ปุ่ม Open in Colab · Python Lab รับ `.ipynb` ทั้งไฟล์ ตรวจทุกข้อทีเดียว · ตัวอย่าง timeit แบบ string + `np.linspace` ในหน้า guide · ข้อ 1–6 ไม่แตะ · เฉลย + notebook เฉลยใน `ta-only/` · bump `?v=20261218a` · ยังไม่ commit / push

### 2026-12-14

- [x] lab02 ข้อ 7 `collatz_length` (3n+1) เป็นข้อ flowchart ในคาบแทน to_binary · stub · test · เฉลย · flowchart เฉลย `p7.json` · ta-notes · push `8d0bf27`
- [x] lab02 ข้อ 2 to_binary เป็นปุ่มเทา "(not needed)" ไม่นับคะแนน ไม่ลบโจทย์ (หัวข้อ `*(skip: not needed)*` ใน `lab02.md` → `Site.skipped()`) · push แล้ว `cc2bd13`

### 2026-12-11

- [x] รหัสนักศึกษาในไฟล์ .json กันลอก: `owner` ติดไปกับโค้ดแม้คนอื่นเปิดแล้วเซฟใหม่ · popup + แถบเหลือง + หัว PNG · แก้ ID ด้วยมือตรวจเจอ (`sig` / `edited`) · ทดสอบกับนักศึกษาจำลอง 2 คน + teacher + Sandbox
- [x] ทดสอบครบตามเช็กลิสต์ใน CLAUDE.md (2026-12-11): Flowchart Lab (บทเรียน 8 บท · predict · build · Sandbox · Lab flowchart · Run/Step/Pause/Reset/Back · เพิ่มบล็อกรวม For + Undo · ซูม/Fit · Save PNG/.json · Open .json) · Python Lab (เฉลยครบ 24 ข้อ · stub · syntax error · loop ไม่จบ · input() · ชื่อ/พารามิเตอร์/ไฟล์ผิด · ไฟล์ไม่ใช่ข้อความ · Save result PNG · Results) · Python guide (แบบฝึก 19 ข้อ · quiz · explorer · กราฟ · timeout) · ID / teacher / Clear / module ล็อก · 375px ไม่เลื่อนแนวนอน · โหมดมืด · แก้บั๊กที่เจอ 3 ข้อ (ปุ่ม Clear ไม่ขึ้นเมื่อ module ถัดไปล็อก · ข้อความ quiz ผิดของหน้า Set up Python · ข้อความ Sandbox เก่า)
- [x] ตั้ง `requireId: true` แล้ว + ปุ่ม "I'm a teacher" ในหน้ากรอกรหัส (ข้ามรหัส ปลดทุก module) + ปุ่ม "Clear my work on this computer" ใต้ปุ่ม Next ของหน้าสุดท้ายของ Module 2 / 3 / 4 (`endOfDayModules`)
- [x] Start over / New (บทเรียน · หน้า Lab · Sandbox) ขึ้น popup ถามก่อนล้าง (Cancel เป็นค่าเริ่มต้น) แทนการกดสองครั้ง
- [x] Open .json ที่ใช้ไม่ได้ → popup บังหน้า ให้กด "OK, I understand" (ไม่ใช่ JSON · ไม่ใช่ผังของเว็บ · ผังของข้ออื่น · เปิดแล้ว error)
- [x] ส่งงาน Flowchart = ไฟล์ .json (Save .json เป็นข้อ 3 ของ checklist · เสร็จ = เทสผ่าน + Save .json) · PNG เป็นแค่ตัวเลือกเสริม · TA ตรวจโดยให้น้องเปิด .json แล้วรันสด · แก้ `labNN.md` ตาราง What to submit, README, ta-notes
- [x] ย้าย checklist ไปขวาใต้ผัง และเอาปุ่ม Check my flowchart ไปไว้ในข้อ 2 ของ checklist (Workbench มีตัวเลือก `testsHost` ใช้เฉพาะหน้า Lab · บทเรียนไม่เปลี่ยน)
- [x] หน้าโจทย์ Lab Flowchart ทำเป็นหน้าตาแบบ Python Lab (นายสั่ง): chip บนสุด · ใบโจทย์ซ้าย 40% + checklist ใต้โจทย์ · ผังขวา 60% แทนที่ How this page works · สองคอลัมน์เมื่อหน้ากว้าง ≥ 1100px ไม่งั้นคอลัมน์เดียว (โจทย์ → ผัง → checklist)
- [x] คอมเมนต์อาจารย์รอบสอง (หน้าโจทย์ Lab Flowchart + ภาพประกอบ): โจทย์เต็มเปิดอยู่เลยแบบ Python Lab (ตัดปุ่ม "Read the whole problem" + ส่วนซ้ำ) · กล่อง "To finish" → "Checklist: before you hand in" ย้ายไปใต้ปุ่ม Check my flowchart มีเลขข้อ + ปุ่ม Save PNG อยู่ในข้อ 3 · Save .json / Open .json ย้ายไปท้ายกล่องนั้น มีคำอธิบายใต้ปุ่ม · ภาพประกอบ inline SVG (สว่าง/มืด · ออฟไลน์ได้) lab01 ข้อ 2 quadrant · ข้อ 3 วงกลม 2 รูป · ข้อ 4 Heron 2 รูป (สามเหลี่ยม 3-4-5 + 1-2-3 ที่แบน) · lab02 ข้อ 2 to_binary: คงโจทย์เดิม + "What is binary?" (รูปค่าประจำหลัก 8 4 2 1) + รูปหาร 2 ซ้ำของ 13 → 1101 + Hint 1 สอนว่า `n % 2` = หลักสุดท้าย `n // 2` = ตัดหลักสุดท้าย · รูปโชว์ทั้งใน Lab Flowchart, Python Lab และ `labNN.md`

### 2026-12-07

- [x] UX research + user journey (`docs/ux-research-user-journey.md`) · ทำแล้วจากข้อเสนอ: อัปโหลดแล้วรันเทสเอง · ปุ่ม "Go to the steps" บนมือถือ · คำแนะนำ error ภาษาง่าย (`Site.errorTip`, Python Lab + guide) · Lab Flowchart: Save PNG เป็นปุ่มรองจนเทสผ่าน + บอกจำนวนเทสเทียบตัวอย่าง · บท 1 และบท 5 (Functions) ข้อ predict มาก่อน build · hint ชั้น 3 มีบรรทัดเตือน · guide: ข้อความ "10–20 seconds" โชว์กล่องเดียว
- [x] เมนูซ้ายโชว์เฉพาะ module ปัจจุบัน (`sideCurrentModuleOnly`) + แถว "You will" เป็นข้อความธรรมดา ไม่ใช่กล่องเหมือนปุ่ม (`goalsStyle`) · สลับกลับแบบเดิมได้ที่ `site-config.js`
- [x] หน้า guide "Set up Python" (`py-setup`) ใน Module 1 ก่อน Lab 01 Python + ลิงก์จากขั้น ① ของ Python Lab · นายตัดสิน: เลขบท / Your turn / glossary คงแบบเดิม ไม่แก้

- [x] ตรวจคอมเมนต์อาจารย์รอบแรกกับของจริง: แก้ครบแล้ว (ฝึกสร้างผังตั้งแต่บทแรก เพิ่ม Print เอง · บท `%` + โจทย์ `%` แทรกในบท · บทแรก ๆ ไม่มี function · ปุ่ม "Draw it first?" ใน lab01 Python ข้อ 3–6 · Module 1 = เช้า Module 2 = บ่าย · หน้า guide str/list/tuple/dict · หน้า function return หลายค่า + default)
- [x] อาจารย์ถาม "from the lab sheet" แปลว่าอะไร: ตัดออกจาก Lab Flowchart ("Read the whole problem" · Sandbox: "Try every example in the lab problem")
- [x] เลขบทใน `lab01/lab01.md` ให้ตรงลำดับใหม่ (lessons 1–5 · Lesson 8 เมื่อติด) + build `lab-data.js` ใหม่
- [x] ใบโจทย์บอกน้องว่ารันเทสในเว็บได้ (ขั้น "Run the tests" ของ `lab01.md`–`lab04.md`: บนเว็บ = Lab 0N · Python → อัปไฟล์ → Run problem N · ในเครื่อง = `python test_lab0N.py`) + build `lab-data.js` ใหม่
- [x] ขั้นตอนเอาเว็บขึ้น GitHub Pages ของอาจารย์: `docs/deploy-github-pages.md` (เตรียม · รายการไฟล์ที่เอา/ห้ามเอา · คำสั่ง PowerShell คัดลอก (ทดสอบแล้วได้ 39 ไฟล์) · เปิด Pages · เช็คหลังขึ้น · อัปก่อนคาบถัดไป)

### 2026-12-04

- [x] ปรับหน้าตาให้อ่านง่ายตามแผน (Claude Doc) · กรอบ "Your turn" · กล่อง Watch out · "You will" + แถบความคืบหน้าบนหัวบท · เมนูซ้ายพับ module อื่น · บทเรียน Flowchart 8 บทย่อข้อความ + ตัวอย่างเป็นขั้นมีเลข + ตารางรองพับไว้ · Python guide 13 หน้า (Cheat sheet พับใต้ explorer · Big-O ทีละข้อ) · Python Lab ขั้นตอน ① ② ③ + วิธีใช้พับหลังครั้งแรก + ปุ่ม Download ที่เดียว · Lab Flowchart ผังขึ้นจอแรก · Roadmap การ์ดสูงเท่ากัน + module ที่เสร็จพับ + "You are here"
- [x] เปลี่ยน Week เป็น Module ทั้งเว็บ (ข้อความ + `modules` / `openModules` ในโค้ด) · `openModules: 4` ให้อาจารย์ตรวจได้ทุก module
- [x] matplotlib ใน Python Lab และ Python guide (โหลดเมื่อ import · ไม่นับในเวลา 5 วินาที)
- [x] Python guide Module 3 (`py-plots` · `py-steps` · `py-bigo` · `py-timeit`) และ Module 4 (`py-classes` · `py-methods` · `py-objlists` · `py-inherit`)
- [x] lab03 (count_pairs · linear_search · halvings · binary_search · has_duplicate · two_sum) + เทส 100,000 ตัวบังคับ Big-O + เฉลย + `ta-notes.md`
- [x] lab04 (Rectangle · BankAccount · Clock · Stack · CircularQueue · HashTable) + เทสแบบ class + เฉลย + `ta-notes.md`
- [x] ปิดหน้ากรอกรหัสชั่วคราว (`requireId: false`) เพื่อส่งให้อาจารย์ดู · ก่อนคาบจริงต้องเปิดกลับ
- [x] แผน interactive guide ตาม feedback อาจารย์ (Claude Doc) · ตัดสินแล้ว: Module แทน week · dict อยู่ Module 2 · กฎ lab เดิม · ไม่เทียบภาษา C · เพิ่มบล็อก for
- [x] บทเรียน Flowchart ใหม่: บท 1–3 เริ่มแบบไม่มี function (โหมด script · บล็อก Print ตั้งแต่บทแรก) · บท `%` ใหม่ · บท 4–6, 8 แทรกโจทย์ `%` · บทที่ 7 For loop ใหม่ + บล็อก For ในผัง
- [x] `openWeeks: 2` (Module 1–2 สอนวันเดียวกัน)
- [x] Python guide `guide-web/` 5 หน้า (str · list · tuple · dict · function) รันโค้ดได้ มีแบบฝึกตรวจอัตโนมัติ · อยู่ใน Roadmap week 2
- [x] ปุ่ม "Draw it first?" ใน Python Lab (lab01 ข้อ 3–6) เปิด Sandbox พร้อมผังเปล่าของ function นั้น
- [x] lab02 ครบ 6 ข้อ (is_harshad · to_binary · fizzbuzz · letter_count · rotate · top_word) + stub + test + เฉลย + flowchart เฉลยข้อ 1–2 + `ta-notes.md`
- [x] อัปเดต `README.md` (ตาราง lab · แผนที่โฟลเดอร์รวมเว็บรวม + guide-web) และ `CLAUDE.md`
- [x] ตรวจ checklist ใน `CLAUDE.md` ที่ 1280px / 375px ครบทุกข้อ (Flowchart · Python Lab · Python guide) ไม่มี console error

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

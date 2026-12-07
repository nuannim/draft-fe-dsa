# UX research + user journey: ทำเว็บเรียนให้น้องใช้ง่ายขึ้น

> เขียน 2026-12-07 · สำหรับนาย (เจ้าของงาน) · ไฟล์นี้เป็นข้อเสนอ ยังไม่ได้แก้โค้ดเว็บ
> ที่มา: อ่าน `CLAUDE.md` · `TODO.md` · `docs/lab-web-spec.md` · `docs/wireframe-roadmap.html` แล้วเปิดเว็บจริง (`python -m http.server` → Roadmap · บทที่ 1 · Lab 01 Flowchart · Sandbox · Python guide หน้า Lists · Python Lab lab01 ข้อ 3 · Results) ที่ 800px และ 375px

## สรุปสั้น

- **โครงหลักถูกทางแล้ว:** Roadmap มีปุ่ม Continue ปุ่มเดียว · การ์ด "Your turn" · พับของที่อ่านเพิ่ม · Step + ตาราง Variables · ข้อ predict · hint 3 ชั้น · ตาราง Call/Returns · ขั้น ① ② ③ ใน Python Lab ทั้งหมดนี้ตรงกับหลักที่มีงานวิจัยรองรับ (ดูตารางข้อ 4)
- **จุดที่น้องน่าจะติดมากที่สุดคือ Python Lab:** วงจร "เขียนในเครื่อง → เซฟ → อัปโหลด → กด Run" ต้องทำซ้ำทุกครั้งที่แก้ บนมือถือปุ่ม Upload อยู่ลึก ~1,800px จากบนสุด และถ้าน้องลง Python/editor ไม่ได้ ก็ทำ lab ไม่ได้เลย
- **ข้อเสนอ 3 อันดับแรก:** (1) อัปโหลดแล้วรันเทสให้เลย + มีทางสำรองเขียนในเว็บ (2) ข้อความ error เป็นภาษาอังกฤษง่ายพร้อม "ลองดูอะไรต่อ" (3) หน้า Lab Flowchart ให้ปุ่มหลักคือ Check ไม่ใช่ Save PNG และบอกว่า "submit" ส่งที่ไหน
- มีคำถามให้นายตัดสิน 6 ข้อท้ายไฟล์

## 1. User journey ของน้อง

ลำดับตาม `site-config.js` ตอนนี้ (Module 1) · ⚠ = จุดที่น้องน่าจะติด (อธิบายใต้ภาพ)

```mermaid
flowchart TD
    A([เปิดลิงก์เว็บครั้งแรก]) --> B{requireId?}
    B -- true --> C[กรอกรหัส 8 หลัก]
    B -- false ตอนนี้ --> D
    C --> D[Roadmap<br/>ปุ่มเขียว Continue]
    D --> E[บท 1–5 Flowchart<br/>Example → Your turn: build / predict]
    E -->|⚠1 หาปุ่ม + บนลูกศรไม่เจอ| E
    E --> F[Lab 01 Flowchart ข้อ 1–2<br/>วาดผัง → Check → Save PNG]
    F -->|⚠2 ปุ่มแรกที่เห็นคือ Save PNG<br/>13 tests แต่โจทย์โชว์ 4 ตัวอย่าง| F
    F --> G[ส่ง PNG ⚠3 ส่งที่ไหน?]
    G --> H[Lab 01 Python: รายการ 6 ข้อ]
    H --> I[เข้าข้อ → ① Download stub]
    I --> J[เปิดใน IDLE / VS Code แล้วเขียน]
    J -->|⚠4 เครื่องไม่มี Python / ไม่รู้ว่าไฟล์ไปอยู่ไหน| J
    J --> K[② Upload labNN_pN.py]
    K -->|⚠5 มือถือ: ปุ่มอยู่ลึก 2 จอ<br/>อัปไฟล์ผิดข้อ| K
    K --> L[③ Run problem N]
    L --> M{ผล}
    M -- PASS --> N[TA เดินมาดูการ์ด / Save result PNG]
    M -- FAIL / Error / TIMEOUT --> O[อ่านบรรทัด expected vs got]
    O -->|⚠6 error บอกแค่ชนิด เช่น crashed: TypeError| P[เปิด Hint 1 → 2 → 3]
    P --> J
    N --> Q[ข้อ 3–6 การบ้านที่บ้าน]
    Q -->|⚠7 ผลเก็บในเบราว์เซอร์เครื่องเดียว<br/>เปลี่ยนเครื่อง = หาย| R[Results]
    R --> S([Module ถัดไป: TA แก้ openModules แล้ว push])
```

**จุดที่น้องน่าจะติด**

1. **ปุ่ม + บนลูกศร** เป็นวิธีเพิ่มบล็อกวิธีเดียว ตัวเล็ก ต้องเห็นเองว่ามี (บท 1 มีขั้นบอก "Click the + on the arrow…" ช่วยได้แล้ว แต่ Sandbox ไม่มีตัวช่วยถ้าลืม)
2. **หน้า Lab Flowchart:** ปุ่มสีน้ำเงินปุ่มแรกเหนือผังคือ **Save PNG** ทั้งที่ยังไม่ได้วาด ส่วน "Check my flowchart" อยู่ใต้ผัง · checklist บอก "13 tests pass" แต่ตารางโจทย์โชว์ 4 ค่า น้องอาจงงว่าอีก 9 ค่ามาจากไหน
3. **"Save PNG and submit it"** ไม่บอกว่าส่งที่ไหน (ถ้าอาจารย์ยังไม่กำหนด ควรมีบรรทัด "Your TA will tell you where to submit")
4. **ต้องมี Python + editor ในเครื่อง** และต้องรู้ว่าไฟล์ที่ดาวน์โหลดไปอยู่โฟลเดอร์ไหน เป็นขั้นที่มือใหม่ติดบ่อยที่สุด (งานวิจัยข้อ 9)
5. **ต้องอัปโหลดใหม่ทุกครั้งที่แก้** แล้วค่อยกด Run (2 คลิก + เปิดหน้าต่างเลือกไฟล์) · ที่ 375px ปุ่ม Upload อยู่ที่ ~1,800px (หน้าโจทย์ยาว 2,700px)
6. **Error ที่โค้ดรันไม่ผ่าน** การ์ดบอกแค่ "crashed: TypeError" / "code does not load (SyntaxError)" ส่วน FAIL ดีแล้ว (บอก `expected … got …`)
7. **ผลอยู่ในเบราว์เซอร์เครื่องเดียว** ทำการบ้านที่บ้านแล้ว Results ในห้อง lab ว่าง (หน้า Results บอกไว้แล้ว ดี) · หน้า Results ยังไม่โชว์ Lab Flowchart

### Journey ของ TA (สั้น)

```mermaid
flowchart LR
    T1[ก่อนคาบ: แก้ openModules<br/>+ requireId true แล้ว push] --> T2[คาบ: บอกน้อง 'กดปุ่มเขียว']
    T2 --> T3[เดินดูการ์ดผลบนจอ<br/>Score · ✓✗ รายข้อ · code changed?]
    T3 --> T4[ถามให้น้องอธิบายโค้ด]
    T4 --> T5[เก็บ PNG ที่น้องส่ง]
    T1 -.->|⚠ ลืมตั้ง requireId<br/>ทุกคนเป็น guest| T3
    T5 -.->|⚠ ไม่มีที่รวมผล<br/>ต้องดูทีละเครื่อง / ทีละไฟล์| T6[สรุปคะแนน]
```

## 2. หลักที่ค้นได้ (เขียนสรุปด้วยคำของตัวเอง)

ลิงก์ที่มี ✓ เปิดอ่านได้จริงแล้ว (2026-12-07) · 🔒 = เว็บกันบอท เปิดในเบราว์เซอร์ปกติน่าจะได้ แต่ยังไม่ได้ยืนยัน

### 2.1 Onboarding: บอกสิ่งที่ต้องทำต่อ ไม่ใช่สอนวิธีใช้ทั้งหมดตั้งแต่แรก
- tutorial ก่อนเริ่มใช้งานลืมเร็วและไม่ช่วยให้ทำงานได้ดีขึ้น ทางที่ดีกว่าคือทำหน้าจอให้ชัดจนไม่ต้องอธิบาย · ถ้าต้องมีให้สั้นและข้ามได้ ✓ [NN/g: Mobile-App Onboarding](https://www.nngroup.com/articles/mobile-app-onboarding/)
- คำอธิบายที่โผล่ตรงจุดที่กำลังจะใช้ (contextual help) ได้ผลกว่าหน้าแนะนำแยก ✓ [NN/g: Onboarding Tutorials vs. Contextual Help](https://www.nngroup.com/articles/onboarding-tutorials/)

### 2.2 Progressive disclosure
- โชว์สิ่งที่ใช้บ่อยก่อน ซ่อนของรองไว้ให้เปิดเมื่ออยากดู ป้ายของที่ซ่อนต้องบอกชัดว่าข้างในมีอะไร และไม่ควรซ้อนเกิน 2 ชั้น ✓ [NN/g: Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/)

### 2.3 Worked example → faded example → practice
- มือใหม่เรียนจากการดูตัวอย่างที่ทำให้ดูครบ ได้มากกว่าลงมือแก้เองตั้งแต่แรก แล้วค่อย ๆ เว้นช่องให้เติม (fading) · พอเก่งขึ้นตัวอย่างเต็มกลับไม่ช่วย (expertise reversal) ✓ [Worked-example effect (สรุป + รายการ paper หลัก)](https://en.wikipedia.org/wiki/Worked-example_effect) · 🔒 [Sweller, van Merriënboer & Paas 2019](https://link.springer.com/article/10.1007/s10648-019-09465-5)
- ในงานเขียนโปรแกรม worked example + คำถามให้อธิบายเอง ช่วยให้น้องเริ่มงานได้เร็วขึ้น ✓ [Zhi, Price et al. SIGCSE 2019 (สรุปจาก lab)](https://hintslab.wordpress.ncsu.edu/?p=44)
- ติดป้ายสั้น ๆ ให้แต่ละกลุ่มขั้นในตัวอย่าง (subgoal label เช่น "1 · get the last digit") ช่วยให้จับโครงและเอาไปใช้กับโจทย์ใหม่ได้ 🔒 [Morrison, Margulieux & Guzdial ICER 2015](https://scholarworks.gsu.edu/server/api/core/bitstreams/f40a79f2-edaf-49fb-b0cb-05451bd21bac/content)

### 2.4 Feedback ทันที + error message สำหรับมือใหม่
- งานรวมกว่า 300 paper เรื่อง error message สรุปแนวทางเขียนข้อความให้มือใหม่อ่านเข้าใจ เช่น ใช้คำง่าย ชี้บรรทัด บอกทางแก้ ✓ [Becker et al. ITiCSE 2019 WG](https://iticse19-wg10.github.io)
- ทดลองกับ CS1 จริง: แปลง error ที่เจอบ่อยเป็นข้อความที่อธิบายเพิ่ม ทำให้ error ลดลง (ผลงานวิจัยอื่นยังปนกัน) ✓ [Becker et al. 2016](https://eprints.teachingandlearning.ie/id/eprint/5118/)
- เครื่องมือ feedback ส่วนใหญ่บอกแค่ว่า "ผิด" ส่วนน้อยบอกว่า "ทำอะไรต่อ" 🔒 [Keuning, Jeuring & Heeren, TOCE 2018](https://dspace.library.uu.nl/handle/1874/346321) · autograder ส่วนใหญ่ให้แค่ pass/fail หรือ expected vs actual ✓ [Messer et al. 2023](https://arxiv.org/abs/2306.11722)

### 2.5 PRIMM และ Parsons problems
- PRIMM = Predict → Run → Investigate → Modify → Make · ทดลองกับนักเรียน 493 คน กลุ่มที่ใช้ทำคะแนนดีกว่า และครูบอกว่าช่วยห้องที่ระดับต่างกันมาก ✓ [Sentance, Waite & Kallia 2019](https://eprints.gla.ac.uk/229013) · ✓ [PRIMM portal](https://primmportal.com/)
- Parsons problem (ลากบรรทัดโค้ดที่ให้มาเรียงให้ถูก) ทำเสร็จเร็วกว่าเขียนเองและได้ผลการเรียนใกล้กัน เหมาะเป็นขั้นกลางระหว่างดูตัวอย่างกับเขียนเอง และอ่าน/พิมพ์น้อย ✓ [Ericson, Denny, Prather et al. ITiCSE 2022 (PDF)](https://acris.aalto.fi/ws/portalfiles/portal/131069230/Parsons_Problems_and_Beyond_-_Systematic_Literature_Review_and_Empirical_Study_Designs_.pdf)

### 2.6 การนำทาง: you are here · breadcrumb · บังคับเดิน
- ทุกหน้าต้องบอกว่า "ตอนนี้อยู่ตรงไหน" ไม่ใช่แค่ "ไปไหนได้" (เมนูไฮไลต์ · ชื่อหน้าชัด · breadcrumb · แถบความคืบหน้า) ✓ [NN/g: You Are Here](https://www.nngroup.com/articles/navigation-you-are-here/)
- breadcrumb บอกตำแหน่งในโครงเว็บ บนมือถือโชว์แค่ชั้นแม่ก็พอ ✓ [NN/g: Breadcrumbs](https://www.nngroup.com/articles/breadcrumbs/)
- ทางเดินแบบบังคับลำดับ (wizard) เหมาะกับมือใหม่ แต่ต้องมีปุ่มย้อนกลับเสมอ และถ้างานไม่จำเป็นต้องเรียง การบังคับจะเกะกะ ✓ [NN/g: Wizards](https://www.nngroup.com/articles/wizards/)
- ตัวบอกขั้น: ขั้นปัจจุบัน · จำนวนขั้นทั้งหมด · ขั้นที่เสร็จแล้ว จอแคบย่อเป็น "Step 2 of 5" 🔒 [USWDS Step indicator](https://designsystem.digital.gov/components/step-indicator/)

### 2.7 ภาษาอังกฤษง่ายสำหรับคนที่ไม่ใช่เจ้าของภาษา
- ใช้คำที่พบบ่อย ประโยคตรงตัว ไม่มีสำนวน หนึ่งคำสั่งต่อหนึ่งขั้น อธิบายสิ่งที่ "รู้กันเอง" ให้ชัด ✓ [W3C: Making Content Usable (COGA)](https://www.w3.org/TR/coga-usable/)
- ถ้าเนื้อหายากเกินระดับมัธยมต้น ให้มีสรุปสั้นหรือภาพ/ตัวอย่างประกอบ ✓ [WCAG 2.2 SC 3.1.5 Reading Level](https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html)
- คนที่อ่านทีละคำ (รวมถึงคนอ่านภาษาที่สอง) อ่านได้ดีกับข้อความสั้น เอาประเด็นหลักไว้บนสุด คอลัมน์เดียว เดินเป็นเส้นตรง ✓ [NN/g: Writing for Lower-Literacy Users](https://www.nngroup.com/articles/writing-for-lower-literacy-users/) · ✓ [Digital.gov: Plain language](https://digital.gov/guides/plain-language)

### 2.8 เห็นการทำงานของโปรแกรม (notional machine) + flowchart
- Python Tutor ให้เดินโค้ดทีละบรรทัดเห็นตัวแปรใน browser ไม่ต้องลงอะไร ใช้กันกว้างใน CS1 ✓ [Guo, SIGCSE 2013 (PDF)](https://pg.ucsd.edu/publications/Online-Python-Tutor-web-based-program-visualization_SIGCSE-2013.pdf) · ✓ [pythontutor.com](https://pythontutor.com/)
- มือใหม่ต้องมีภาพในหัวว่าคอมทำอะไรตอนรันโปรแกรม ครูต้องสอนตรง ๆ ไม่ใช่หวังว่าน้องจะเข้าใจเอง ✓ [Dagstuhl 19281: Notional Machines (PDF)](https://acris.aalto.fi/ws/portalfiles/portal/39937983/dagrep_v009_i007_p001_19281.pdf)
- ภาษาแบบภาพ (รวม flowchart แบบ RAPTOR) เป็นสะพานไปภาษาแบบข้อความได้ แต่หลักฐานว่า "เก่งกว่า" ยังไม่ชัด ควรใช้เป็นนั่งร้านแล้วถอดออก ✓ [Noone & Mooney (arXiv 1710.01547)](https://arxiv.org/abs/1710.01547) · ✓ [RAPTOR](https://en.wikipedia.org/wiki/Raptor_(programming_language))

### 2.9 Download → แก้ในเครื่อง → upload vs เขียนในเว็บ
- การต้องลงและตั้งค่าเครื่องมือเป็นอุปสรรคใหญ่ของมือใหม่ จึงมีคนทำ Python ที่รันใน browser ล้วน ✓ [codeBoot (arXiv 2207.12702)](https://arxiv.org/abs/2207.12702) · 🔒 [KODETHON SIGCSE 2020](https://uh.edu/serg/publications/SIGCSE2020.pdf) (นักศึกษาให้ "ไม่ต้องติดตั้ง" เป็นจุดที่มีประโยชน์ที่สุด)
- **ยังไม่เจองานทดลองที่เทียบ upload กับเขียนในเว็บตรง ๆ** หลักฐานข้อนี้เป็นประสบการณ์ผู้สอน + ความชอบของผู้เรียน

### 2.10 ตัวเลือกเยอะ = ตัดสินใจช้า (Hick's law) + มือถือ
- ยิ่งตัวเลือกเยอะยิ่งใช้เวลาเลือก · ลดตัวเลือกหรือแบ่งงานเป็นขั้น ✓ [Laws of UX: Hick's Law](https://lawsofux.com/hicks-law/) · ✓ [NN/g: Simplicity vs. Choice](https://www.nngroup.com/articles/simplicity-vs-choice/)
- บนมือถือ ข้อความยากอ่านช้าลงและเข้าใจน้อยลงกว่าบนคอม ความสั้นสำคัญกว่าเดิม ✓ [NN/g: Reading Content on Mobile](https://www.nngroup.com/articles/mobile-content/)

### 2.11 Hint แบบเป็นขั้น + การขอความช่วยเหลือ
- hint "ขั้นถัดไป" ที่มีคำอธิบายช่วยได้ทันที และติดตัวไปโจทย์ถัดไปก็ต่อเมื่อให้น้องอธิบาย hint นั้นเอง ✓ [Marwan, Williams & Price ICER 2019](https://isnap.csc.ncsu.edu/home/public/publication/marwan-2019-icer)
- น้องมักใช้ hint ผิดวิธี: ไม่ยอมเปิดตอนที่ควร หรือกดรัวไปชั้นสุดท้ายที่เป็นเฉลย 🔒 [Aleven et al. 2016 "Help Helps, But Only So Much"](https://doi.org/10.1007/s40593-015-0089-1) · ภาพรวมเทคนิค hint ✓ [McBroom et al. (arXiv 1908.11566)](https://arxiv.org/abs/1908.11566)

## 3. เทียบกับเว็บเรา: ดีแล้ว

| หลัก | เว็บเราทำแล้ว |
|---|---|
| 2.1 สิ่งที่ต้องทำต่ออย่างเดียว | Roadmap มีปุ่มเขียว "Continue: Lesson 1 …" ปุ่มเดียว · ปุ่ม Next ท้ายทุกหน้า + บอกว่าเหลือกี่ข้อ ("3 practice questions left") |
| 2.1 contextual help | "How this page works" เปิดเต็มครั้งแรก ครั้งต่อไปพับ (`Site.howTo`) · ขั้นในการ์ด Your turn บอกให้กดอะไร |
| 2.2 progressive disclosure | ตารางรองพับไว้ · "Read the whole problem" พับ · Cheat sheet พับใต้ explorer · ซ้อนไม่เกิน 1 ชั้น |
| 2.3 worked example ก่อน practice | ทุกบทมี EXAMPLE (`steps` มีเลข) ก่อน YOUR TURN · stub ใน guide มีโครงให้เติม (เป็น faded example แล้ว) |
| 2.4 feedback ทันที | ปุ่ม Check ในบทเรียน · Run and check ใน guide · FAIL บอก `call -> expected …, got …` · `NOT DONE (did you forget return?)` · TIMEOUT · `input()` เตือน |
| 2.5 Predict | ข้อ YOUR TURN · PREDICT ในบท flowchart |
| 2.6 you are here | หัวบท "MODULE 1 · LESSON 1 OF 8" · เมนูซ้ายไฮไลต์ + x/y · chip ข้อใน Python Lab · "You are here" ใน Roadmap · ล็อก module บอกเหตุผล |
| 2.7 ภาษาง่าย | ประโยคสั้น ตาราง Call/Returns ทุกโจทย์ · ไม่มีสำนวน |
| 2.8 notional machine | Step + กรอบเหลืองบล็อกที่รัน + ตาราง Variables เห็นตลอด + แท็บ Python คู่กัน · Object Explorer ใน Module 4 |
| 2.10 ตัวเลือกน้อย | เมนูพับ module อื่น · ปุ่ม Download stub ที่เดียว · 4 สีมีความหมายเดียว |
| 2.11 hint ladder | hint 3 ชั้น ไอเดีย → flowchart เป็นคำ → pseudo-code (ไม่ใช่เฉลยเต็ม) |

## 4. ข้อเสนอปรับ เรียงตามผลกระทบ

ผลกระทบ = น้องกี่คนเจอ × ติดหนักแค่ไหน · แรง = แรงงานแก้โดยประมาณ

| # | ปัญหาที่เห็น | หลัก | ข้อเสนอ | ผลกระทบ | แรง |
|---|---|---|---|---|---|
| 1 | Python Lab ต้อง upload แล้วกด Run ทุกครั้งที่แก้ · มือถือปุ่ม Upload ลึก ~1,800px | 2.9, 2.10 | **อัปโหลดเสร็จ = รันเทสข้อนั้นให้เลย** (ตัด 1 คลิก + น้องไม่ลืมรันหลังอัปใหม่) · บนจอแคบเลื่อนขั้น ① ② ③ ขึ้นก่อนโจทย์ตัวเต็ม หรือมีปุ่ม "Go to upload" ลอยใต้หัวข้อ | สูง | ต่ำ |
| 2 | น้องที่ลง Python ในเครื่องไม่ได้ (หรือเครื่องห้อง lab ไม่มี) ทำ lab ไม่ได้ | 2.9 | เปิด `SHOW_EDITOR` เป็น **ทางสำรอง** พับไว้ใต้ขั้น ② ("Can't use Python on this computer? Write here") ทางหลักยังเป็นไฟล์ | สูง | ต่ำ–กลาง |
| 3 | error ตอนโหลด/รันบอกแค่ชนิด (`crashed: TypeError`, `code does not load (SyntaxError)`) | 2.4 | แปลง error ที่เจอบ่อย 6–8 แบบ (SyntaxError, IndentationError, NameError, TypeError จาก None, ZeroDivisionError, RecursionError) เป็นประโยคง่าย + เลขบรรทัด + "Check: …" หนึ่งบรรทัด · traceback ดิบพับไว้ข้างล่าง | สูง | กลาง |
| 4 | หน้า Lab Flowchart: ปุ่มน้ำเงินแรกคือ Save PNG (ก่อนวาด) · Check อยู่ใต้ผัง · "13 tests" ไม่ตรงกับตัวอย่าง 4 ค่า · "submit" ไม่บอกที่ส่ง | 2.1, 2.10 | ให้ Save PNG เป็นปุ่มรอง (เทา) จนกว่า Check ผ่าน แล้วค่อยเป็นปุ่มหลัก · เขียน "Check my flowchart: the 4 examples + 9 more tests" · เติม "Your TA will tell you where to send it" | กลาง–สูง | ต่ำ |
| 5 | ลำดับใน Your turn ของบท 1: build มาก่อน predict | 2.5 | เรียงตาม PRIMM ในทุกบท: Predict (ทายก่อนรัน) → Run/Step → แก้ 1 จุด (Modify) → สร้างเอง (Make) | กลาง | ต่ำ (ย้ายลำดับ) |
| 6 | เลขบทนับรวม 8 บท ("LESSON 1 OF 8") แต่ Roadmap/เมนูแบ่งตาม module (Module 1 มี 5 บท · Module 2 "Flowchart 6–8") | 2.6 | ใช้กรอบเดียวกันทุกที่: "Module 1 · Lesson 1 of 5" หรือคง 1–8 แต่หัวบทเขียน "Lesson 6 (Module 2: 1 of 3)" | กลาง | ต่ำ |
| 7 | หน้าบทเรียนยาว (บท 1 ที่ 375px = 6,037px · มี 3 Your turn + 1 Example ใต้กัน) | 2.10, 2.7 | แสดงการ์ด Your turn ทีละใบ (ทำเสร็จแล้วใบถัดไปค่อยเปิด) แบบเดียวกับ quiz ใน guide | กลาง | กลาง |
| 8 | ศัพท์ parameter / argument / return / call / test case โผล่โดยไม่อธิบาย | 2.7 | glossary สั้น ~15 คำ (ภาษาอังกฤษง่าย + **คำไทยในวงเล็บได้ถ้านายโอเค**) ชี้ด้วยเส้นประใต้คำ hover/แตะดูความหมาย | กลาง | กลาง |
| 9 | hint 3 ชั้นกดรัวได้ทันที | 2.11 | ก่อนเปิดชั้น 3 ขึ้นบรรทัดเล็ก "Ran your code at least once?" · หลัง hint ชั้น 2 มีคำถามให้คิด 1 ข้อ (ใช้ `ta-notes.md` คำถามชวนคิด) | กลาง | ต่ำ |
| 10 | ตัวอย่างไม่มีป้าย subgoal (ขั้นเป็นวิธีกด ไม่ใช่ความหมายของโค้ด) | 2.3 | ในตัวอย่างโค้ด/ผังติดป้ายกลุ่มขั้น เช่น "① get the last digit ② add it ③ remove it" | กลาง | ต่ำ (แก้เนื้อหา) |
| 11 | ผลอยู่เครื่องเดียว · Results ไม่มี Lab Flowchart · TA ไม่มีที่รวมผล | 2.6 | Results เพิ่มแถว Lab Flowchart · (ใหญ่กว่า) ปุ่ม "Copy my results" เป็นข้อความสั้นไว้แปะส่ง | กลาง (TA) | ต่ำ / กลาง |
| 12 | Python guide: ทุกกล่องขึ้น "Loading Python… 10–20 seconds" พร้อมกัน | 2.10 | ข้อความโหลดอันเดียวที่หัวหน้า (จุดสถานะมีอยู่แล้ว) ในกล่องบอกแค่ "Python is loading" สั้น ๆ | ต่ำ | ต่ำ |
| 13 | ขั้นกลางระหว่าง "ดูตัวอย่าง" กับ "เขียนเองทั้งฟังก์ชัน" ยังไม่มีใน guide | 2.5 | Parsons problem (ลากบรรทัดเรียง) 1 ข้อต่อหน้า guide · บล็อกใหม่ `parsons` | กลาง | สูง |

> **ยังไม่ได้ทดสอบกับน้องจริง** ทุกข้อในตารางมาจากการเดินเว็บเอง + หลักทั่วไป · วิธีเช็คที่ถูกที่สุด: ให้น้องปี 1 (หรือใครที่ไม่เคยเห็นเว็บ) 3–5 คน ทำ "เปิดเว็บ → ผ่าน Lab 01 Python ข้อ 1" โดย TA ไม่ช่วย จดจุดที่หยุดเกิน 30 วินาที ([NN/g: why 5 users](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/))

### สถานะ (อัปเดต 2026-12-07)

- **ทำแล้ว:** ข้อ 1 (อัปแล้วรันเลย + ปุ่ม "Go to the steps" บนจอแคบ) · ข้อ 3 (`Site.errorTip` ใน Python Lab และ Python guide) · ข้อ 4 (Save PNG ปุ่มรองจนเทสผ่าน · "13 tests pass (the 4 examples above + 9 more)" · ตัดคำว่า submit) · ข้อ 5 (บท 1 และบท Functions: predict ก่อน build · บทอื่นเรียงถูกอยู่แล้ว) · ข้อ 9 (บรรทัดเตือนหัว hint ชั้นสุดท้ายใน Python Lab) · ข้อ 12
- **ไม่ทำ (นายตัดสิน):** ข้อ 2 ช่องเขียนในเว็บ → พาน้องลง Python ในเครื่องแทน: ทำหน้า guide "Set up Python" (`py-setup`) ใน Module 1 ก่อน Lab 01 Python แล้ว · ข้อ 11 TA ดูทีละคนอยู่แล้ว flow ของ TA โอเค · ข้อ 6, 7, 8 คงแบบเดิม
- **ยังไม่ทำ:** ข้อ 10, 13 (งานเนื้อหา/งานใหญ่)

## 5. คำถามให้นายตัดสิน

> นายตอบแล้ว 2026-12-07: ข้อ 1 → ไม่เปิด editor ในเว็บ พาน้องลง Python ในเครื่อง · ข้อ 2 → ทำไปแล้ว (รันเลย) · ข้อ 6 → TA เดินตรวจบนจอ PNG ไม่ต้องเด่น · ข้อ 3, 4, 5 → คงแบบเดิม ไม่แก้ · หน้า "Set up Python" → ทำแล้ว

1. **ทางสำรองเขียนโค้ดในเว็บ (ข้อ 2):** เปิด `SHOW_EDITOR` แบบพับไว้ให้คนที่เครื่องไม่พร้อม ได้ไหม หรือยืนยันว่าทุกคนต้องเขียนในเครื่อง (ฝึกใช้ editor จริง)
2. **อัปโหลดแล้วรันเลย (ข้อ 1):** โอเคไหม หรืออยากให้น้องกด Run เองเพื่อให้รู้ตัวว่ากำลังเทส
3. **คำไทยใน glossary (ข้อ 8):** ใส่คำไทยกำกับศัพท์ได้ไหม (CLAUDE.md บอกเว็บน้องเป็นภาษาอังกฤษ · ภาคอินเตอร์อาจมีน้องต่างชาติ)
4. **การ์ด Your turn ทีละใบ (ข้อ 7):** ตรงกับที่อาจารย์อยากได้ "interactive guide" ไหม หรืออยากเห็นทั้งบทในหน้าเดียวเหมือนเดิม
5. **เลขบท (ข้อ 6):** นับ 1–8 ทั้งเว็บ หรือนับใหม่ต่อ module
6. **ส่งงาน:** PNG ของ Lab Flowchart / result PNG ส่งที่ไหน (Classroom? MS Teams?) จะได้เขียนลงเว็บตรง ๆ

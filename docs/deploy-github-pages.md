# เอาเว็บขึ้น GitHub Pages ของอาจารย์

สำหรับ TA · repo นี้ (`draft-fe-dsa`) เป็นร่าง มีทุกอย่างรวมเฉลย · repo ของอาจารย์ต้องมี**เฉพาะไฟล์เว็บ**เพราะใครก็เปิดดูได้ทุกไฟล์ (พิมพ์ URL ตรง ๆ ก็เข้าได้ ไม่ต้องมีลิงก์)

## 1. เตรียมใน repo นี้ก่อน

1. `site-config.js`: ตั้ง `requireId: true` และ `openModules` เป็น module ที่เปิดคาบนั้น (คาบแรก = `2`)
2. ใส่วันคาบ / deadline จริงในบรรทัด `<!-- stars: … · due: … -->` ของ `lab01.md`–`lab04.md`
3. รัน `python tools/build_lab_data.py` (สร้าง `lab-data.js` ใหม่ ห้ามแก้ไฟล์นี้ด้วยมือ)
4. เปิดเช็คในเครื่องด้วย `python -m http.server` ที่โฟลเดอร์ repo แล้วเข้า `http://localhost:8000/` (ตาม checklist ใน `CLAUDE.md`)

## 2. ไฟล์ที่เอาไป (โครงโฟลเดอร์ต้องเหมือนเดิม เพราะหน้าเว็บอ้างกันด้วย `../`)

```
index.html
site.js
site-config.js
lab-data.js
flowchart-web/index.html
guide-web/index.html
lab-web/index.html
lab01/ … lab04/    เอาเฉพาะ labNN.md · labNN_p1.py … labNN_p6.py · test_labNN.py · fig_*.svg (ภาพประกอบใน labNN.md · มีใน lab01–02) (ให้น้องโหลดไปรันเทสในเครื่อง)
```

**ห้ามเอาไป:** `ta-only/` (เฉลย) · `tools/` · `docs/` · `CLAUDE.md` · `TODO.md` · `README.md` ของ repo นี้ · `flowchart-web/wireframe-options.html` · `__pycache__/` · `(delete this)/` · `.impeccable/` · `.claude/`

เว็บเองไม่ได้อ่านไฟล์ใน `lab01/`–`lab04/` (โจทย์ stub และเทสอยู่ใน `lab-data.js` แล้ว) ที่เอาไปเพื่อให้น้องโหลดไฟล์เทสไปรันในเครื่องได้

## 3. คัดลอกไปที่ repo ของอาจารย์

clone repo ของอาจารย์ไว้ข้าง ๆ repo นี้ก่อน แล้วรันใน PowerShell ที่โฟลเดอร์ repo นี้ (แก้ `$dst` ให้ตรงที่ clone ไว้):

```powershell
$dst = "..\ชื่อ-repo-อาจารย์"
Copy-Item index.html, site.js, site-config.js, lab-data.js $dst
foreach ($d in "flowchart-web", "guide-web", "lab-web") { New-Item -ItemType Directory -Force "$dst\$d" | Out-Null; Copy-Item "$d\index.html" "$dst\$d\" }
foreach ($n in 1..4) { $l = "lab0$n"; New-Item -ItemType Directory -Force "$dst\$l" | Out-Null; Copy-Item "$l\$l.md", "$l\${l}_p*.py", "$l\test_$l.py", "$l\fig_*.svg" "$dst\$l\" }
```

แล้วที่ repo ของอาจารย์: ดูว่าไม่มี `ta-only` ใน `git status` แล้ว commit + push

## 4. เปิด GitHub Pages (ครั้งแรกครั้งเดียว)

repo ของอาจารย์บน GitHub → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` · โฟลเดอร์ `/ (root)` → Save · รอ 1–2 นาที ลิงก์จะขึ้นที่หน้าเดียวกัน (`https://<ชื่อ>.github.io/<repo>/`)

## 5. เช็คหลังขึ้นเว็บ

- เปิดลิงก์แล้วขึ้นหน้ากรอกรหัส (`requireId: true`) → Roadmap เปิดแค่ module ที่ตั้งไว้
- บทเรียน Flowchart รันได้ · Python guide กับ Python Lab รันโค้ดได้ (โหลด Pyodide ครั้งแรกช้า)
- Python Lab: อัปเฉลยหนึ่งข้อจากเครื่องแล้วกด Run problem ได้ผ่าน
- เปิด `https://<ชื่อ>.github.io/<repo>/ta-only/` ต้องขึ้น **404**

## ก่อนคาบถัดไป

แก้ `openModules` (และ deadline ถ้าเปลี่ยน) ใน repo นี้ → `python tools/build_lab_data.py` → คัดลอกซ้ำตามข้อ 3 → commit + push ที่ repo ของอาจารย์ · ความก้าวหน้าของน้องเก็บในเบราว์เซอร์ อัปเว็บใหม่แล้วไม่หาย

# DataSkill Thai - แพลตฟอร์มเรียน Data Skills ภาษาไทย (EP 1)

**DataSkill Thai** เป็นแพลตฟอร์มเรียนรู้ทักษะด้านข้อมูล (SQL, Python, Excel, และ Power BI) สำหรับคนไทยที่เริ่มต้นจากศูนย์และต้องการพัฒนาฝีมือจนสามารถเขียน Query วิเคราะห์ข้อมูลในการทำงานจริงได้

---

## 🛠️ Tech Stack ใน EP 1

- **Framework**: Next.js (App Router, React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Validation**: Zod
- **Icons**: Lucide React

---

## 🚀 วิธีการติดตั้งและรันโปรเจกต์ (Installation & Running)

### 1. ติดตั้ง Dependencies
ใช้คำสั่งนี้ในห้องทำงานโปรเจกต์:
```bash
npm install
```

### 2. คัดลอกการตั้งค่าสภาพแวดล้อม
คัดลอกไฟล์ตัวอย่างสภาพแวดล้อม (Environment Variables) ไปเป็นไฟล์จริง:
```bash
copy .env.example .env.local
```
เปิดไฟล์ `.env.local` และกำหนดค่าคีย์เชื่อมโยง Supabase:
- ไปยัง **Supabase Dashboard** -> เข้าสู่โปรเจกต์ของคุณ -> เข้าเมนู **Project Settings** -> **API**
- คัดลอก **Project URL** นำมากรอกใส่ช่อง `NEXT_PUBLIC_SUPABASE_URL`
- คัดลอก **Project API keys (anon / public)** นำมากรอกใส่ช่อง `NEXT_PUBLIC_SUPABASE_ANON_KEY`
*(หมายเหตุ: ใน EP 3 นี้ โปรเจกต์รองรับ build stability ห้ามปล่อยรหัสผ่านแครชแม้มิได้ใส่คีย์จริง)*

### 3. รันเซิร์ฟเวอร์จำลองเพื่อทดสอบ (Development Server)
```bash
npm run dev
```
เปิดบราวเซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

### 4. ตรวจสอบชนิดข้อมูล (TypeScript Compiler Check)
```bash
npm run typecheck
```

### 5. รันคำสั่งคอมไพล์สำหรับโปรดักชัน (Production Build)
```bash
npm run build
```

### 6. การ Deploy ขึ้น Vercel
คุณสามารถ Deploy เว็บไซต์นี้ขึ้น Vercel ได้อย่างรวดเร็ว สำหรับวิธีการตั้งค่าและ Deploy แบบละเอียด สามารถดูคู่มือได้ในไฟล์ [docs/deployment.md](file:///c:/pd/web_data/dataskill-thai/docs/deployment.md) และตรวจสอบเช็คลิสต์ความพร้อมใน [docs/production-checklist.md](file:///c:/pd/web_data/dataskill-thai/docs/production-checklist.md)

---

## 🌐 เส้นทางการนำทางของเว็บไซต์ (Routes Index)

| หน้าเพจ (Frontend Pages) | หน้าที่ในการทำระบบ |
| :--- | :--- |
| `/` | หน้าแรกของเว็บ (ภาษาไทยทั้งหมด มี Hero section, Level 1-5, คอร์สแรก) |
| `/courses` | หน้ารวมคอร์สและเส้นทางการเรียนรู้ทั้งหมด |
| `/courses/sql` | หน้าหลักของคอร์ส "SQL for Data Analyst" แสดงสารบัญและสถิติการสมัคร |
| `/courses/sql/lessons` | หน้ารายการบทเรียนแยกตามเลเวล (1 ถึง 5) |
| `/courses/sql/challenges` | หน้ารวมโจทย์ท้าทาย SQL มีหน้าต่างเขียนคำสั่งจำลอง |
| `/dashboard` | หน้าแดชบอร์ดจำลองสำหรับผู้เรียนสะสมแต้ม XP |

---

## 🔌 เส้นทางของ API หลังบ้าน (API Routes Index)

API ทุกเส้นทางจะส่งคืนข้อมูลในลักษณะ JSON Format เดียวกันทั้งหมด (`success`, `data`, `message`, `error`)

| Endpoint | Method | คำอธิบายและการตรวจสอบพารามิเตอร์ |
| :--- | :--- | :--- |
| `/api/health` | `GET` | ตรวจเช็คสถานะการทำงานของหลังบ้านและ Uptime |
| `/api/courses` | `GET` | ดึงรายชื่อคอร์สทั้งหมด (รองรับกรองหมวดหมู่ `?category=sql` ตรวจสอบด้วย Zod) |
| `/api/challenges` | `GET` | ดึงโจทย์ข้อจำลอง (รองรับกรองตามความยาก `?level=1` ตรวจสอบด้วย Zod) |

---

## 📁 สถาปัตยกรรมและการแยกส่วนเนื้อหา (Folder Organization)

- **`src/app`**: โฟลเดอร์จัดการ Routing ของ Next.js, Backend APIs และไฟล์ระบบควบคุมส่วนกลาง (เช่น `loading.tsx`, `error.tsx`, `not-found.tsx` ซึ่งไม่ใช่หน้า Route ทั่วไป)
- **`src/components`**: UI Components และ Layout ที่นำกลับมาใช้ซ้ำ (Navbar, Footer, CourseCard)
- **`src/data`**: แหล่งเก็บข้อมูลตัวอย่าง (Mock Data) แยกไฟล์ชัดเจน
- **`src/lib`**: ฟังก์ชันควบคุม API, Constants และ Schema ของ Zod
- **`src/types`**: TypeScript Interfaces
- **`docs`**: เอกสารด้านสถาปัตยกรรมแผนพัฒนา และนโยบายความปลอดภัยของ SQL Sandbox

---

## 🔒 แนวทางด้านความปลอดภัย (Security Focus)
รายละเอียดสามารถศึกษาได้ในไฟล์ [docs/security.md](file:///c:/pd/web_data/dataskill-thai/docs/security.md) โดยสรุปหลักการสำคัญคือ **ห้ามรันคำสั่ง SQL ดิบของผู้ใช้ร่วมกับฐานข้อมูลจริงของระบบเป็นอันขาด** และจะใช้ sandbox/read-only credentials/timeout/query limits ใน EP 2

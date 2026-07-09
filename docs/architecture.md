# Architecture Document - DataSkill Thai (EP 1)

เอกสารสถาปัตยกรรมระบบของแพลตฟอร์ม DataSkill Thai สำหรับวางรากฐานการพัฒนาแบบเป็นสัดส่วน ปลอดภัย และขยายผลต่อได้ง่าย

---

## 1. Folder Structure (โครงสร้างไดเรกทอรี)

โปรเจกต์นี้ใช้โครงสร้างสไตล์ Modularized Architecture โดยแบ่งหน้าที่การทำงานของแต่ละส่วนอย่างชัดเจน:

```text
dataskill-thai/
├── docs/                     # เอกสารทางสถาปัตยกรรม แผนงาน และความปลอดภัย
│   ├── architecture.md       # โครงสร้างและการจัดระเบียบระบบ
│   ├── security.md           # แนวทางการเขียน SQL Runner ให้ปลอดภัย
│   └── roadmap.md            # โรดแมปแผนงานใน EP ถัดไป
├── src/
│   ├── app/                  # Routing และ Pages (Next.js App Router)
│   │   ├── api/              # API Routes (Backend logic)
│   │   ├── courses/          # เส้นทางหน้ารายชื่อและรายละเอียดคอร์ส
│   │   ├── dashboard/        # แดชบอร์ดผู้เรียน
│   │   ├── error.tsx         # ระบบจัดการ error
│   │   ├── loading.tsx       # ตัวแสดงผลสถานะกำลังโหลด
│   │   ├── not-found.tsx     # หน้าแสดงผลเมื่อไม่พบ URL (404)
│   │   ├── layout.tsx        # Layout หลัก
│   │   └── page.tsx          # Landing page หน้าแรก
│   ├── components/           # UI Components และ Layout ที่ใช้ซ้ำได้
│   │   ├── layout/           # Navbar, Footer
│   │   └── ui/               # CourseCard และ Interactive UI elements
│   ├── data/                 # ข้อมูลจำลอง (Mock Data) แยกไฟล์ชัดเจน แก้ไขง่าย
│   │   ├── courses.ts        # รายชื่อคอร์สทั้งหมด
│   │   ├── sqlLessons.ts     # บทเรียน SQL
│   │   └── sqlChallenges.ts  # โจทย์และ Schema ผลลัพธ์
│   ├── lib/                  # ตัวช่วยทำงาน (Helpers), Constants และ Validator
│   │   ├── supabase/         # โฟลเดอร์ตั้งค่าเชื่อมต่อกับระบบ Supabase (EP 3)
│   │   │   ├── client.ts     # client-side component creation
│   │   │   ├── server.ts     # server-side component creation
│   │   │   └── middleware.ts # session cookies refresh
│   │   ├── api-response.ts   # ตัวควบคุม Format JSON API ให้สอดคล้องกัน
│   │   ├── constants.ts      # ค่าคงที่สำหรับชื่อเว็บ คำโปรย และ Level Map
│   │   └── validators.ts     # Zod Validation Schemas
│   ├── types/                # ไฟล์รวม TypeScript Interfaces
│   │   └── index.ts          # Course, Lesson, Challenge, ApiResponse
│   └── proxy.ts              # Next.js proxy จัดการ cookie refresh (EP 3)
├── .env.example              # ตัวอย่างการตั้งค่า Environment Variables
├── package.json              # รายละเอียด Dependencies และ NPM Scripts
└── tsconfig.json             # การตั้งค่า TypeScript Compiler
```

---

## 2. API Design Principles (หลักการเขียน API)

ในโปรเจกต์นี้ API ทุกตัวถูกเขียนให้อยู่ภายใต้หลักการเดียวกัน:

1. **Standardized Response Format**: ผลลัพธ์ทุกประเภทจาก API (ทั้งสำเร็จและผิดพลาด) จะใช้รูปแบบ JSON โครงสร้างเดียวกันเสมอ โดยมี Interface ดังนี้:
   ```typescript
   export interface ApiResponse<T = any> {
     success: boolean;       // บ่งชี้ว่า API ทำงานสำเร็จหรือไม่
     data?: T;               // ข้อมูลผลลัพธ์ (เฉพาะกรณี success: true)
     message?: string;       // คำชี้แจงเพิ่มเติม
     error?: string;         // รายละเอียดข้อผิดพลาด (เฉพาะกรณี success: false)
   }
   ```
2. **Helper abstraction**: ดึง logic การสร้าง Response ไปไว้ที่ `src/lib/api-response.ts` ผ่านฟังก์ชัน `apiSuccess` และ `apiError` เพื่อหลีกเลี่ยงการเขียนโค้ดซ้ำซ้อน
3. **Input Validation**: ใช้ **Zod** ในการทำ Validate Query Parameters หรือ Body เสมอ (ประกาศ Schema ไว้ที่ `src/lib/validators.ts`) เพื่อความปลอดภัยจากการรับค่าที่ผิดแปลกจากภายนอก

---

## 3. Data Flow (การไหลของข้อมูล)

- **Frontend Pages**: เป็น Server Components โดยส่วนใหญ่เพื่อประสิทธิภาพด้าน SEO และความเร็ว ยกเว้นหน้าโจทย์ฝึกเขียน SQL (`challenges`) หรือแดชบอร์ดที่มี Interactive Interaction จะใส่ `'use client'`
- **Data Source Isolation**:
  - **ระบบสมาชิกและประวัติผู้เรียน**: ข้อมูลของเซสชันล็อกอิน บัญชีอีเมล และตารางผู้ใช้งาน `public.profiles` จะเชื่อมตรงแบบเรียลไทม์ไปยัง **Supabase Auth & Database**
  - **หลักสูตรการสอน (Curriculum data)**: ข้อมูลรายชื่อวิชา บทเรียน และโจทย์ SQL จะเก็บแบบ Static Mock Data ในโฟลเดอร์ `src/data/` เพื่อความคงที่ รวดเร็ว และสามารถอัปเดตโครงสร้างง่ายในระยะยาว

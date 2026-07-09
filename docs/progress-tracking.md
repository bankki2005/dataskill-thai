# Progress Tracking Database Document - DataSkill Thai (EP 4)

เอกสารนี้อธิบายสถาปัตยกรรมและการเก็บข้อมูลความก้าวหน้าการเรียนรู้ของผู้เรียน (Progress Tracking) ในฐานข้อมูล Supabase ภายใต้มาตรฐานความปลอดภัยสูงสุด

---

## 1. ผังโครงสร้างตารางฐานข้อมูล (Database Schemas)

การบันทึกความก้าวหน้าแบ่งออกเป็น 3 ตารางหลัก เพื่อรองรับการทำงานแยกส่วนกันอย่างชัดเจน:

### 1.1 ตารางการสมัครเรียน (`public.course_enrollments`)
เก็บข้อมูลผู้เรียนที่กดสมัครคอร์สเรียนใดๆ เพื่อเปิดการบันทึกความก้าวหน้า

* **`id`** (UUID, Primary Key): รหัสอ้างอิงแถว (สุ่มโดยอัตโนมัติ)
* **`user_id`** (UUID, FOREIGN KEY): เชื่อมต่อแบบ Cascade ไปยัง `auth.users(id)`
* **`course_slug`** (TEXT): คีย์ย่อระบุหลักสูตร เช่น `sql`, `python`
* **`enrolled_at`** (TIMESTAMPTZ): วันเวลาที่ทำการกดสมัครคอร์ส
* *ข้อจำกัด:* กำหนดคีย์ร่วมห้ามซ้ำกัน `UNIQUE(user_id, course_slug)` เพื่อป้องกันสมัครเรียนซ้ำซ้อน

### 1.2 ตารางประวัติบทเรียน (`public.lesson_progress`)
เก็บประวัติการจบรายบทเรียนเพื่อนำไปคำนวณสถิติและร้อยละ (%) ความสำเร็จของหลักสูตร

* **`id`** (UUID, Primary Key): รหัสอ้างอิงแถว
* **`user_id`** (UUID, FOREIGN KEY): เชื่อมต่อแบบ Cascade ไปยัง `auth.users(id)`
* **`lesson_slug`** (TEXT): รหัสระบุบทเรียน เช่น `sql-1-1`, `sql-1-2`
* **`course_slug`** (TEXT): คีย์ย่อระบุหลักสูตร
* **`status`** (TEXT): สถานะเรียน เช่น `not_started`, `in_progress`, `completed` (จำกัดโดย CHECK constraint)
* **`completed_at`** (TIMESTAMPTZ, Nullable): วันเวลาที่เรียนจบ
* **`updated_at`** (TIMESTAMPTZ): วันเวลาอัปเดตล่าสุด
* *ข้อจำกัด:* `UNIQUE(user_id, lesson_slug)` ป้องกันข้อมูลสถานะบทเรียนซ้ำ

### 1.3 ตารางประวัติการทำโจทย์ (`public.challenge_attempts`)
เก็บประวัติการส่งคำตอบวิเคราะห์ข้อมูลและการตอบโจทย์ เพื่อนำไปคำนวณระดับคะแนน XP จริง

* **`id`** (UUID, Primary Key): รหัสอ้างอิงแถว
* **`user_id`** (UUID, FOREIGN KEY): เชื่อมต่อแบบ Cascade ไปยัง `auth.users(id)`
* **`challenge_slug`** (TEXT): รหัสระบุโจทย์ท้าทาย
* **`course_slug`** (TEXT): คีย์ย่อระบุหลักสูตร
* **`is_correct`** (BOOLEAN): บ่งชี้ว่าตอบคำตอบถูกต้องหรือไม่
* **`score`** (INTEGER): จำนวนคะแนน XP ที่ได้รับจากการตอบถูก (เก็บ 0 หากตอบผิด)
* **`submitted_answer`** (TEXT, Nullable): ซอร์สโค้ดคำสั่งหรือคำตอบที่ผู้เรียนส่งมาตรวจ
* **`created_at`** (TIMESTAMPTZ): วันเวลาที่ส่งคำตอบ

---

## 2. นโยบายระดับแถวข้อมูล (Row Level Security - RLS)

ข้อมูลความก้าวหน้าการเรียนเป็นข้อมูลส่วนตัวและเป็นความลับของผู้เรียนแต่ละคน เพื่อความมั่นใจว่าข้อมูลไม่รั่วไหล ทุกตารางจะบังคับใช้กฎ RLS อย่างเข้มงวด:

```sql
-- เปิดการใช้งาน RLS
alter table public.course_enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.challenge_attempts enable row level security;
```

### รายการกฎ RLS ที่ติดตั้ง:
1. **ดูข้อมูลเฉพาะของตนเอง (SELECT)**:
   - เงื่อนไข: `auth.uid() = user_id`
   - ผลลัพธ์: ผู้เรียนจะสามารถ Query ดูความก้าวหน้าของตัวเองได้เท่านั้น หากพยายามขอข้อมูลผู้อื่น ฐานข้อมูลจะไม่ส่งคืนข้อมูลใดๆ
2. **สร้างและบันทึกข้อมูลเฉพาะของตนเอง (INSERT)**:
   - เงื่อนไข: `auth.uid() = user_id`
   - ผลลัพธ์: ป้องกันมิให้แฮกเกอร์ส่งคำสั่งปลอมเพื่อสร้างคะแนน XP หรือเคลียร์บทเรียนให้บัญชีอื่น
3. **แก้ไขข้อมูลเฉพาะของตนเอง (UPDATE)**:
   - เงื่อนไข: `auth.uid() = user_id`
   - ผลลัพธ์: ป้องกันมิให้บัญชีอื่นเข้ามาแก้ไขสถานะบทเรียนหรือคะแนนย้อนหลัง

---

## 3. สถาปัตยกรรมการไหลของข้อมูล (Data Flow Diagram)

```mermaid
sequenceDiagram
    participant User as ผู้เรียน (Browser)
    participant Server as Next.js Server (Server Actions)
    participant DB as Supabase PostgreSQL (RLS Enforced)

    User->>Server: กดปุ่ม "ทำเครื่องหมายว่าเรียนจบ" (Lesson Click)
    Note over Server: ตรวจสอบเซสชันด้วย auth.getUser() เพื่อหา User ID
    Server->>DB: ยิงคำสั่ง UPSERT ลง lesson_progress โดยผูกกับ user_id และ lesson_slug
    Note over DB: ตรวจสอบกฎ RLS (auth.uid() = user_id)
    DB-->>Server: ส่งผลการบันทึกกลับ (Success)
    Note over Server: สั่งเคลียร์ Cache หน้าเว็บด้วย revalidatePath()
    Server-->>User: สั่งอัปเดตหน้าจอโดยไม่ต้องรีเฟรชบราวเซอร์ (Soft Refresh)
```

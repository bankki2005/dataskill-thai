# Security Baseline Document - DataSkill Thai (EP 1)

เอกสารนี้ระบุแนวทางและมาตรการด้านความปลอดภัย (Security) สำหรับแพลตฟอร์ม DataSkill Thai โดยเฉพาะการจัดการสิทธิ์การเข้าถึง และการรันคำสั่ง SQL จากผู้เรียนในอนาคต

---

## 1. การควบคุมความปลอดภัยของ SQL Runner (สำคัญที่สุด)

> [!WARNING]
> **ข้อห้ามสำคัญ:** ห้ามส่งคำสั่ง SQL ดิบ (Raw SQL) ที่เขียนโดยผู้เรียนไปรันกับฐานข้อมูลหลักของโปรเจกต์ (Production Database) โดยตรงเป็นอันขาด เพราะจะเปิดโอกาสให้เกิดการโจมตี SQL Injection หรือขโมยข้อมูล ลบข้อมูลระบบได้

### มาตรการสำหรับ SQL Runner ในอนาคต (EP 2+)
เมื่อเปิดใช้งานระบบทำโจทย์จริงใน EP ถัดไป ระบบประเมินผลจะต้องปฏิบัติตามกฎความปลอดภัยดังนี้:

1. **Read-Only Database Sandbox**:
   - ใช้ Database แยกเฉพาะสำหรับการทำโจทย์ของผู้เรียน (เช่น SQLite หรือ PostgreSQL Replica)
   - สิทธิ์เชื่อมต่อของระบบรันโจทย์ต้องจำกัดให้ทำได้เฉพาะคำสั่ง `SELECT` เท่านั้น
   - ไม่อนุญาตคำสั่งประเภท DDL/DML อื่นๆ เช่น `INSERT`, `UPDATE`, `DELETE`, `DROP`, `ALTER`, `CREATE` หรือ `GRANT`
2. **Execution Timeout**:
   - กำหนดขีดจำกัดเวลาการประมวลผลสูงสุด (Timeout) ไม่เกิน **3 วินาที (3,000ms)** ต่อหนึ่ง Query เพื่อป้องกันปัญหา Infinite Loop หรือการส่ง Query ประสิทธิภาพต่ำเข้ามารบกวนการทำงานของระบบ (Resource Exhaustion)
3. **Query Result Limit**:
   - จำกัดจำนวนแถว (Rows) ที่ส่งกลับไม่เกิน **100 แถว** เสมอ เพื่อลดขนาด Memory Buffer ของ Server
4. **Isolated Process**:
   - ในกรณีที่เป็นไปได้ ให้รัน SQL execution ใน Web Assembly (เช่น sql.js บนฝั่ง Browser ของผู้เรียนโดยตรง) หรือใช้ Serverless Execution Sandbox ที่แยก Container ต่างหาก

---

## 2. โครงสร้างบทบาทผู้ใช้งานในอนาคต (User Roles)

เพื่อปูรากฐานระบบจัดการสิทธิ์ที่ถูกต้องในอนาคต เราได้วางแผนแบ่งบทบาทผู้ใช้ออกเป็น 3 กลุ่ม:

| บทบาท (Role) | สิทธิ์การเข้าถึงและการดำเนินงาน |
| :--- | :--- |
| **Student (นักเรียน)** | เข้าเรียนบทเรียน, พิมพ์คำสั่งรัน SQL โจทย์, ดูประวัติความก้าวหน้าและการสะสมคะแนน |
| **Instructor (ผู้สอน)** | สร้าง/แก้ไขเนื้อหาบทเรียน, เพิ่ม/ลบโจทย์ท้าทาย SQL, ตรวจผลสอบและให้คะแนนการตอบคำถามเขียนบรรยาย |
| **Admin (ผู้ดูแลระบบ)** | จัดการสิทธิ์การใช้งานของพนักงาน, เข้าถึงแดชบอร์ดสถิติระบบ, ปรับแต่ง Configuration ความปลอดภัยหลัก |

*หมายเหตุ: ใน EP 3 นี้ ได้ทำการรวบระบบสิทธิ์เข้าสู่การ Migration บนตาราง profiles ของฐานข้อมูลจริงแล้ว โดยตั้งเป็น enum/check-constraint คัดกรองบทบาทผู้ใช้*

---

## 3. มาตรการทั่วไปเพื่อป้องกันช่องโหว่ (Vulnerability Guidelines)

1. **Zero Secret Hardcoding**:
   - ห้ามเขียน API Key, Client Secret, หรือ Database Credentials ลงใน Source Code โดยตรงเด็ดขาด ให้ดึงผ่าน `process.env` และระบุคีย์ตัวอย่างใน `.env.example`
2. **Input Validation**:
   - ข้อมูลเข้าทั้งหมดที่รับผ่าน API parameters (เช่น Query params, URL paths, Request Body) ต้องผ่านการ Validate ด้วย **Zod** ก่อนเสมอเพื่อสกัดกั้นอักขระแปลกปลอม
3. **Cross-Site Scripting (XSS) Prevention**:
   - หลีกเลี่ยงการใช้ `dangerouslySetInnerHTML` บนฝั่ง Frontend หากมีความจำเป็นต้อง Render HTML ที่ดึงจาก API ให้ทำการล้างสิ่งแปลกปลอม (Sanitize) ด้วย Library เช่น `dompurify` ก่อนเสมอ
4. **Server-Only Logic Separation**:
   - Logic ที่เกี่ยวกับฐานข้อมูล หรือคีย์ลับที่ต้องทำหลังบ้าน ต้องระบุในไฟล์ที่มีชื่อชัดเจนในฝั่ง Server หรือดึง Library `server-only` มาใช้เพื่อป้องกันการแพร่กระจายไปฝั่ง Client Bundle

---

## 4. นโยบายความปลอดภัยของระบบ Supabase (Supabase Security & RLS)

เมื่อเชื่อมต่อกับ Supabase การแบ่งสิทธิ์และซ่อนข้อมูลลับเป็นกุญแจสำคัญด้านความปลอดภัย:

1. **การควบคุมการเปิดเผย API Keys**:
   - **NEXT_PUBLIC_SUPABASE_URL** และ **NEXT_PUBLIC_SUPABASE_ANON_KEY**: สามารถเปิดเผยในฝั่ง Client Bundle ได้ เนื่องจากออกแบบมาเพื่อเข้าถึงฐานข้อมูลภายใต้การควบคุมของนโยบาย RLS
   - **service_role key**: **ห้ามนำมาแสดงหรือใช้บนโค้ดฝั่ง Client component โดยเด็ดขาด** เนื่องจากมีสิทธิ์ข้ามผ่านทุกกฎ RLS (Bypass RLS) และสามารถเข้าควบคุม/ลบข้อมูลทั้งหมดในระบบได้ คีย์นี้ต้องใช้เฉพาะหลังบ้านบน Server-Side หรือ Scripts ควบคุมระบบเท่านั้น
2. **การบังคับใช้ Row Level Security (RLS)**:
   - ตารางข้อมูลสาธารณะทั้งหมดที่สร้างขึ้นบน Supabase (รวมถึงตาราง `profiles`, `course_enrollments`, `lesson_progress`, และ `challenge_attempts`) ต้องเปิดใช้งาน RLS (`alter table table_name enable row level security;`) เสมอ
   - เขียนนโยบาย (Policies) ควบคุมสิทธิ์การเขียนและอ่านอย่างละเอียด เช่น:
     - ตาราง `profiles`: กำหนดให้ผู้ใช้แก้ไขได้เฉพาะแถวข้อมูลที่ตรงกับ UID ของตนเอง (`auth.uid() = id`)
     - ตาราง `course_enrollments`, `lesson_progress`, `challenge_attempts`: บังคับให้นักเรียนสามารถอ่าน เขียน หรืออัปเดตสถิติได้เฉพาะแถวข้อมูลของตนเองเท่านั้น โดยตรวจเทียบ `auth.uid() = user_id` ป้องกันการขโมยคะแนนและแอบแก้ไขสถานะเรียนข้ามบัญชี
3. **การเข้าถึงฐานข้อมูลผ่าน Schema Definer ใน Triggers**:
   - ฟังก์ชัน Triggers (เช่น `handle_new_user()`) ที่เข้าถึงตารางจากระบบ Auth ของ Supabase ต้องเพิ่มการจำกัดสิทธิ์ `security definer` และระบุ `search_path = public` เพื่อความมั่นใจว่าฟังก์ชันจะรันด้วยระดับความปลอดภัยสูงสุดและไม่โดนแฮกผ่าน Search path manipulation


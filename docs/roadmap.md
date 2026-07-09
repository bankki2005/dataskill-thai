# Product Roadmap - DataSkill Thai

แผนพัฒนาฟีเจอร์ของแพลตฟอร์มเรียน Data Skills ภาษาไทย ตั้งแต่จุดเริ่มต้นไปจนถึงระบบวิเคราะห์ข้อมูลธุรกิจจำลองแบบสมจริง

---

## 🏁 EP 1 & EP 1.5: Foundations & QA Polish (เสร็จสิ้น)
**เป้าหมาย:** วางรากฐานทางโครงสร้าง สถาปัตยกรรม และหน้าตาเว็บไซต์ระดับพรีเมียม
- [x] ออกแบบหน้าแรกและระบบนำทางภาษาไทยทั้งหมดแบบ Responsive
- [x] วางระบบจำลองข้อมูล (Mock Data) ของคอร์ส บทเรียน และโจทย์ SQL ระดับ 1-5
- [x] พัฒนา API โครงสร้างหลังบ้านสำหรับดึงข้อมูล ปรับปรุง Response Format และคัดกรองข้อมูลด้วย Zod
- [x] ขัดเกลา UI และแก้ไขคลาสสีนอกระบบทั้งหมดให้ทำงานสอดคล้องตามมาตรฐาน Tailwind CSS

---

## 📦 EP 2: Deployment Readiness (เสร็จสิ้น)
**เป้าหมาย:** เตรียมโปรเจกต์ให้พร้อมเผยแพร่และติดตั้งคู่มือรันเว็บระดับมืออาชีพ
- [x] เพิ่มสคริปต์ตรวจสอบชนิดข้อมูล `"typecheck": "tsc --noEmit"` ใน package.json
- [x] ป้องกันไฟล์ตัวแปรสภาพแวดล้อมจริงรั่วไหลด้วย `.gitignore`
- [x] จัดทำคู่มือตั้งค่า Git และการนำเว็บขึ้นระบบ Vercel Dashboard ใน `docs/deployment.md`
- [x] ทำรายการตรวจสอบคุณภาพความปลอดภัย ความเข้ากันได้ และประสิทธิภาพใน `docs/production-checklist.md`

---

## 🔑 EP 3: Supabase Auth Foundation (เสร็จสิ้น)
**เป้าหมาย:** ติดตั้งระบบล็อกอิน สมัครสมาชิก และเชื่อมโยงโปรไฟล์ผู้ใช้งานกับ Supabase Auth อย่างปลอดภัย
- [x] ติดตั้ง Dependencies สำหรับทำงานร่วมกับ Supabase: `@supabase/supabase-js`, `@supabase/ssr`
- [x] จัดทำฟังก์ชันเซ็ตอัป Supabase Client ใน `src/lib/supabase` (client, server, middleware)
- [x] ออกแบบหน้าเว็บ `/login`, `/signup`, และ callback route `/auth/callback` รองรับการทำ Code-exchange
- [x] พัฒนา Server Actions จัดการล็อกอิน สมัครสมาชิกเก็บ Metadata และฟอร์มออกจากระบบ
- [x] ดึงข้อมูลผู้ใช้งานจริงไปแสดงผลบน Dashboard และปรับ Navbar สลับการแสดงผลตามสถานะล็อกอิน
- [x] ทำไฟล์ SQL สำหรับโครงสร้างตาราง profiles และระบบ trigger ดับเบิ้ลซิงก์ผู้ใช้ใหม่ใน `supabase/migrations/001_create_profiles.sql`
- [x] รองรับการ Build ยืดหยุ่น (Build Stability) ไม่แครชหากตัวแปรสภาพแวดล้อม Supabase เป็นค่าว่าง

---

## 📈 EP 4: Progress Tracking Database (เสร็จสิ้น)
**เป้าหมาย:** บันทึกประวัติและเก็บข้อมูลความก้าวหน้าการเรียนรู้ของผู้เรียนลงฐานข้อมูล Supabase ภายใต้สิทธิ์ RLS อย่างเป็นระเบียบ
- [x] ออกแบบตาราง `course_enrollments`, `lesson_progress` และ `challenge_attempts` ใน `supabase/migrations/002_create_learning_progress.sql`
- [x] เปิดการใช้งาน RLS และตั้งค่านโยบายความปลอดภัยตรวจสอบเทียบระดับสิทธิ์เฉพาะของตนเอง `auth.uid() = user_id`
- [x] เขียน Server Actions ใน `src/features/progress/actions.ts` จัดการบันทึกสถานะการเรียนและทำโจทย์ท้าทายจริง
- [x] ปรับปรุงแดชบอร์ด (`/dashboard`) ดึงข้อมูลประวัติการเรียนแบบเรียลไทม์ และทำหน้า Empty State ในภาษาไทยรองรับกรณีนักเรียนยังไม่ได้สมัครเรียน
- [x] ปรับปรุงหน้าบทเรียน (`/courses/sql/lessons`) และหน้ารายวิชา (`/courses/sql`) แสดงสถานะล็อกอิน สมัครเรียน และทำเครื่องหมายจบในแต่ละบทเรียน

---

## 🚀 EP 5: SQL Playground & Security Sandbox (ถัดไป)
**เป้าหมาย:** นำระบบรันคำสั่ง SQL จริงแบบปลอดภัยในตัวบราวเซอร์และหลังบ้าน พร้อมการตรวจสอบเงื่อนไขคำสั่ง
- **WASM SQL Sandbox**:
  - ติดตั้งและเขียนสะพานเชื่อมต่อกับ SQL.js หรือ WebAssembly SQLite สำหรับประมวลผลคำสั่ง SELECT ของผู้ใช้โดยตรงบนฝั่งไคลเอนต์แยกขาดจากเซิร์ฟเวอร์
  - ในกรณีใช้หลังบ้าน จะทำการตั้งค่า Database replica สิทธิ์ Read-only, จำกัด Query execution timeout ไม่เกิน 3 วินาที และกำหนดโควตาส่งคืนแถวข้อมูลไม่เกิน 100 แถว
- **Query Evaluation & Checker**:
  - พัฒนา Challenge Checker เปรียบเทียบผลลัพธ์คำสั่งของผู้เรียนเข้ากับ Expected Result Schema ในฝั่งหลังบ้าน
  - ซิงก์ผลลัพธ์การทำข้อสอบและคะแนน XP บันทึกลงตาราง `challenge_attempts` และอัปเดตความคืบหน้าโจทย์ท้าทายบนแดชบอร์ดโดยทันที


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

## 🚀 EP 4: Progress Tracking & SQL Challenge Checker (ถัดไป)
**เป้าหมาย:** เชื่อมต่อตัวรัน SQL และระบบจำลอง Sandbox เพื่อตรวจคำตอบและเก็บประวัติผู้เรียนจริงอย่างปลอดภัย
- **Sandbox Security Boundary (สำคัญที่สุด)**:
  - วางระบบ Sandbox ป้องกันคำสั่งดิบเขียนทับฐานข้อมูลหลัก (Production)
  - จำกัดระดับสิทธิ์ใช้งานเป็น Read-Only, กำหนด Query execution timeout ไม่เกิน 3 วินาที และกำหนดโควตาส่งคืนแถวข้อมูลไม่เกิน 100 แถว
- **Interactive SQL Runner**:
  - ติดตั้ง SQLite (in-browser / WASM) หรือ Isolated Sandbox PostgreSQL Database เพื่อใช้ในการประมวลผลคำสั่ง SELECT ของผู้ใช้จริง
  - พัฒนา Challenge Checker หลังบ้านเพื่อเปรียบเทียบผลลัพธ์คำสั่งของผู้เรียนเข้ากับ Expected Result Schema
- **Database Progress State**:
  - สร้างตารางเก็บสถานะบทเรียนที่เรียนจบ ตารางเก็บประวัติส่งคำสั่งโจทย์ SQL และระบบคะแนนสะสม XP บันทึกลง Supabase DB จริง
  - อัปเดตแถบความคืบหน้าของ Dashboard ให้เชื่อมโยงตรงตามข้อมูลของผู้ใช้นั้นๆ ในฐานข้อมูลจริง

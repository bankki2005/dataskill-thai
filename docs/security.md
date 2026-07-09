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

*หมายเหตุ: ใน EP 1 นี้จะยังไม่มีการจำกัดสิทธิ์ระดับ Auth จริง แต่จะเตรียมสถาปัตยกรรม Middleware และ Database Schemas รองรับในเฟส Supabase*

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

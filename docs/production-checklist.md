# Production Deployment Checklist - DataSkill Thai

เช็คลิสต์ตรวจสอบความสมบูรณ์และมาตรฐานความปลอดภัยของโปรเจกต์ก่อนนำขึ้นสู่สภาพแวดล้อมจริง (Production Environment) บน Vercel

---

## 📋 1. การทำงานและความถูกต้องของระบบ (Core & Quality Check)
- [ ] **Type safety**: รัน `npm run typecheck` แล้วต้องไม่มี Error แสดงผลในหน้าจอ Terminal
- [ ] **Next.js Production Build**: รัน `npm run build` ในเครื่องโลคอลผ่านฉลุยโดยไม่มีข้อผิดพลาดการคอมไพล์
- [ ] **Broken Links**: ลิงก์นำทาง (Navigation links) ทั้งใน Navbar, Footer และปุ่ม CTA ภายในแต่ละเพจชี้ไปยังจุดที่ใช้งานได้จริง
- [ ] **Error & Loading boundary**: ไฟล์ควบคุมระบบสำหรับจำลองสถานะ Error (`error.tsx`), Loading (`loading.tsx`) และ 404 (`not-found.tsx`) แสดงผลได้อย่างสมบูรณ์

## 🔒 2. ความปลอดภัยและการปกปิดความลับ (Security & Secrets)
- [ ] **No Hardcoded Secrets**: ตรวจสอบอย่างถี่ถ้วนว่าไม่มี API Key, URL เชื่อมฐานข้อมูล, รหัสผ่าน หรือ Tokens ลับใดๆ เขียนฝังอยู่ในโค้ด (Hardcode)
- [ ] **Protected env files**: ตรวจสอบว่าไฟล์ `.env.local` หรือไฟล์ `.env` จริงอื่นไม่ได้ถูกบันทึกเข้าระบบ Git (เช็คผ่าน `.gitignore` ว่ามีการละเว้นไฟล์ `.env*` แล้ว)
- [ ] **Environment variable parity**: ตัวแปรสภาพแวดล้อมที่ระบุใน `.env.example` ถูกตั้งค่าครบถ้วนในแถบ Environment Variables ของ Vercel Dashboard
- [ ] **Zod Parameter Validation**: API Route ที่รับตัวแปรขาเข้า (เช่น คีย์กรองข้อมูล หรือไอดีต่างๆ) มีการใช้ Zod Schema ตรวจสอบชนิดข้อมูลเสมอ
- [ ] **No Raw production SQL Runner**: ยืนยันว่าหน้ารันโจทย์ SQL ปัจจุบันแสดงผลแบบ Mock Playground เท่านั้น และไม่มีโค้ดสำหรับส่ง Raw query ไปประมวลผลที่ฐานข้อมูล Production จริงโดยตรง

## 📈 3. ประสิทธิภาพและการแสดงผล (Performance & UX)
- [ ] **Responsive Design**: ทดสอบการแสดงผลหน้าเว็บผ่าน Mobile Responsive Simulator ของบราวเซอร์ (เช่น Chrome DevTools) ทั้งขนาดหน้าจอโทรศัพท์ขนาดเล็ก และแท็บเล็ต
- [ ] **Tailwind Standard Classes**: มั่นใจได้ว่าไม่มีการใช้คลาสสีนอกขอบเขตการคำนวณมาตรฐาน (เช่น slate สี 850/350/450) เพื่อลดข้อผิดพลาดการแปลง CSS
- [ ] **Optimized fonts & Assets**:
  - ใช้ Google Fonts ผ่าน `@/next/font` (`Inter` และ `Outfit`) เพื่อความเร็วและขนาดไฟล์ที่เล็ก
  - ปิดการใช้งาน placeholder รูปภาพขนาดใหญ่ หรือตั้งค่าขอบเขตความกว้าง/สูงให้เหมาะสม

## 🔍 4. SEO & Accessibility (มาตรการดึงผู้ใช้และการเข้าถึง)
- [ ] **Descriptive Page Title**: หน้าเว็บแต่ละหน้ามีหัวข้อ Title และ Meta Description ชัดเจน
- [ ] **Lang tag config**: ตัวหลักโครงสร้าง HTML (`layout.tsx`) มีการระบุภาษาให้ตรงกับคอนเทนต์จริงคือ `lang="th"`
- [ ] **Heading hierarchy**: ใช้โครงสร้างระดับหัวข้อ `<h1>`, `<h2>`, `<h3>` เรียงลำดับถูกต้องตามความสำคัญ (มี `<h1>` หน้าละ 1 ตัว)

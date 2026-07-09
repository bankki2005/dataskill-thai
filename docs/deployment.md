# Vercel Deployment Guide - DataSkill Thai

คู่มือแนะนำขั้นตอนการนำโปรเจกต์ DataSkill Thai ขึ้น GitHub และ Deploy สู่ Production บนแพลตฟอร์ม Vercel อย่างเป็นระบบและเป็นมืออาชีพ

---

## 1. การเตรียมตัวขึ้น GitHub (Git Repository Setup)

ก่อนส่งโปรเจกต์ขึ้น Vercel คุณจำเป็นต้องอัปโหลดโปรเจกต์ของคุณขึ้นระบบ Git Host (เช่น GitHub) ก่อน โดยทำตามขั้นตอนดังนี้:

### ขั้นตอนการสั่งงานบน Command Line:

1. **สร้าง Git Local Repository** (หากยังไม่มี):
   ```bash
   git init
   ```

2. **เพิ่มไฟล์ทั้งหมดเข้าใน Version Control**:
   ```bash
   git add .
   ```

3. **ทำเครื่องหมาย Commit แรก**:
   ```bash
   git commit -m "feat: initialize DataSkill Thai foundation (EP 1.5)"
   ```

4. **สร้าง Repository ใหม่บน GitHub**:
   - เข้าหน้าเว็บ [github.com](https://github.com) แล้วกดสร้าง New Repository
   - ตั้งชื่อคลังข้อมูล เช่น `dataskill-thai`
   - *ไม่ต้องติ๊กเพิ่ม README, .gitignore หรือ License* เพราะในโปรเจกต์เรามีไฟล์เหล่านี้ครบถ้วนแล้ว

5. **เชื่อม Git Local เข้ากับ GitHub และทำการ Push**:
   ```bash
   # แทนที่ URL ด้านล่างด้วย URL คลังข้อมูล GitHub จริงของคุณ
   git remote add origin https://github.com/USERNAME/dataskill-thai.git
   git branch -M main
   git push -u origin main
   ```

---

## 2. ขั้นตอนการ Deploy บน Vercel Dashboard

แพลตฟอร์ม Vercel รองรับโปรเจกต์ Next.js ได้อย่างไร้รอยต่อ โดยสามารถตั้งค่าได้ในไม่กี่คลิก:

1. **ล็อกอินเข้า Vercel**:
   - เข้าไปที่ [vercel.com](https://vercel.com) แล้วสมัคร/ล็อกอินด้วยบัญชี GitHub ของคุณ

2. **เพิ่มโปรเจกต์ใหม่ (Add New Project)**:
   - กดปุ่ม **"Add New"** เลือก **"Project"**
   - ในหัวข้อ "Import Git Repository" จะมีรายชื่อ Repository บน GitHub ของคุณขึ้นมา ให้มองหา `dataskill-thai` แล้วกด **"Import"**

3. **ตั้งค่าคอนฟิกูเรชัน (Configure Project)**:
   - **Framework Preset**: เลือกเป็น **Next.js** (ระบบจะดีเท็คให้อัตโนมัติ)
   - **Root Directory**: ปล่อยว่างไว้เป็น `./` (หรือเจาะจงโฟลเดอร์หากโปรเจกต์ไม่ได้อยู่ที่ root)
   - **Build and Output Settings**: ปล่อยเป็นค่าเริ่มต้น (Vercel จะรัน `npm run build` และดึงโฟลเดอร์ `.next` อัตโนมัติ)
   - **Environment Variables**:
     - ณ ปัจจุบัน (EP 1.5) โปรเจกต์ใช้ Mock Data จึงยังไม่มีความจำเป็นต้องใส่ Key ลับใดๆ
     - ในอนาคต (EP 2+) เมื่อเชื่อม Supabase หรือ Database จริง คุณจะต้องนำค่าคีย์ที่ได้จาก `.env.local` มากรอกใส่ช่องนี้ทีละคีย์ (เช่น `NEXT_PUBLIC_SUPABASE_URL` และ `NEXT_PUBLIC_SUPABASE_ANON_KEY`)

4. **เริ่มต้น Deploy**:
   - กดปุ่ม **"Deploy"** แล้วรอประมาณ 1-2 นาที
   - เมื่อคอมไพล์สำเร็จ คุณจะได้หน้า Dashboard พรีวิว พร้อม URL ชื่อโดเมนของ Vercel (เช่น `dataskill-thai.vercel.app`)

---

## 3. ระบบ CI/CD อัตโนมัติ (Automated CI/CD Pipeline)

เมื่อทำการเชื่อม Vercel เข้ากับ GitHub เรียบร้อยแล้ว ระบบจะติดตั้งระบบ Integration ให้อัตโนมัติ:

- **Production Deployment**: เมื่อใดก็ตามที่คุณทำการ `git push` เข้าสู่กิ่ง `main` ระบบ Vercel จะสั่งดึงโค้ดเวอร์ชันล่าสุดไปทำการรัน Build และเปลี่ยนหน้าเว็บจริง (Production) ทันที
- **Preview Deployments**: หากคุณสร้าง Git Branch ใหม่เพื่อทดลองฟีเจอร์อื่นๆ เมื่อส่ง Pull Request (PR) ระบบ Vercel จะสร้าง URL จำลองเฉพาะของ Branch นั้นมาให้ทดสอบความถูกต้องก่อนกด Merge เข้าสู่สายงานหลัก

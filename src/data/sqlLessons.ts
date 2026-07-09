import { Lesson } from '@/types';

export const sqlLessons: Lesson[] = [
  // Level 1: SQL พื้นฐาน
  {
    id: 'sql-1-1',
    courseId: 'sql-for-data-analyst',
    level: 1,
    title: 'แนะนำฐานข้อมูลเชิงสัมพันธ์และภาษา SQL',
    description: 'ทำความเข้าใจว่า Relational Database และ Table คืออะไร และเริ่มเขียน SELECT คำสั่งแรก',
    order: 1,
    duration: '15 นาที'
  },
  {
    id: 'sql-1-2',
    courseId: 'sql-for-data-analyst',
    level: 1,
    title: 'การกรองข้อมูลด้วย WHERE และ Operators',
    description: 'เรียนรู้วิธีการคัดกรองแถวข้อมูลด้วยเงื่อนไขอย่าง =, >, <, AND, OR และ IN',
    order: 2,
    duration: '20 นาที'
  },
  {
    id: 'sql-1-3',
    courseId: 'sql-for-data-analyst',
    level: 1,
    title: 'การจัดเรียงลำดับและการจำกัดจำนวนด้วย ORDER BY และ LIMIT',
    description: 'วิธีเรียงลำดับข้อมูลจากมากไปน้อย น้อยไปมาก และการตัดแถวมาแสดงผลเท่าที่ต้องการ',
    order: 3,
    duration: '15 นาที'
  },

  // Level 2: วิเคราะห์ข้อมูลจริง
  {
    id: 'sql-2-1',
    courseId: 'sql-for-data-analyst',
    level: 2,
    title: 'การใช้ Aggregate Functions (SUM, AVG, COUNT, MIN, MAX)',
    description: 'คำนวณสรุปผลข้อมูลเชิงปริมาณเบื้องต้นในตาราง',
    order: 4,
    duration: '25 นาที'
  },
  {
    id: 'sql-2-2',
    courseId: 'sql-for-data-analyst',
    level: 2,
    title: 'การจัดกลุ่มข้อมูลด้วย GROUP BY',
    description: 'จัดกลุ่มวิเคราะห์สถิติตามมิติต่างๆ เช่น แยกตามกลุ่มประเภทสินค้า หรือสาขา',
    order: 5,
    duration: '30 นาที'
  },
  {
    id: 'sql-2-3',
    courseId: 'sql-for-data-analyst',
    level: 2,
    title: 'การกรองผลลัพธ์การรวมกลุ่มด้วย HAVING',
    description: 'ความแตกต่างระหว่าง WHERE และ HAVING ในการกรองกลุ่มข้อมูล',
    order: 6,
    duration: '20 นาที'
  },

  // Level 3: JOIN หลายตาราง
  {
    id: 'sql-3-1',
    courseId: 'sql-for-data-analyst',
    level: 3,
    title: 'ความเข้าใจเรื่อง Primary Key และ Foreign Key',
    description: 'ความสัมพันธ์ระหว่างตารางและปูพื้นฐานการรวมตาราง',
    order: 7,
    duration: '15 นาที'
  },
  {
    id: 'sql-3-2',
    courseId: 'sql-for-data-analyst',
    level: 3,
    title: 'INNER JOIN vs LEFT JOIN vs RIGHT JOIN',
    description: 'เจาะลึกวิธีการ JOIN ตารางแต่ละประเภทและการจัดการข้อมูลที่ไม่มีคู่เชื่อมโยง',
    order: 8,
    duration: '35 นาที'
  },
  {
    id: 'sql-3-3',
    courseId: 'sql-for-data-analyst',
    level: 3,
    title: 'การ JOIN ตารางมากกว่า 2 ตารางและการจับคู่ตารางตัวเอง (Self JOIN)',
    description: 'เขียน Query วิเคราะห์ความเชื่อมโยงระดับซับซ้อนขึ้น',
    order: 9,
    duration: '30 นาที'
  },

  // Level 4: CTE และ Window Function
  {
    id: 'sql-4-1',
    courseId: 'sql-for-data-analyst',
    level: 4,
    title: 'Subqueries (คำสั่งย่อยซ้อนในคำสั่งหลัก)',
    description: 'เขียน Query ซ้อนเพื่อหาผลลัพธ์เปรียบเทียบหรือหาค่าไปใช้เป็นเงื่อนไข',
    order: 10,
    duration: '30 นาที'
  },
  {
    id: 'sql-4-2',
    courseId: 'sql-for-data-analyst',
    level: 4,
    title: 'Common Table Expressions (CTE) ด้วยคำสั่ง WITH',
    description: 'สร้างตารางชั่วคราวทำให้อ่านโค้ดง่าย แยกแยะขั้นตอนการเตรียมข้อมูลอย่างเป็นระเบียบ',
    order: 11,
    duration: '25 นาที'
  },
  {
    id: 'sql-4-3',
    courseId: 'sql-for-data-analyst',
    level: 4,
    title: 'Window Functions (ROW_NUMBER, RANK, LEAD, LAG)',
    description: 'การแบ่งส่วนคำนวณข้อมูลโดยยังคงรักษาจำนวนแถวต้นฉบับไว้ เช่น การทำ Running Total หรือหาข้อมูลแถวก่อนหน้า',
    order: 12,
    duration: '40 นาที'
  },

  // Level 5: Business Case ระดับทำงานจริง
  {
    id: 'sql-5-1',
    courseId: 'sql-for-data-analyst',
    level: 5,
    title: 'วิเคราะห์รายได้รายเดือนและปี (MoM / YoY Growth Rate)',
    description: 'เขียน SQL คำนวณอัตราการเติบโตเปรียบเทียบช่วงเวลาทางธุรกิจจริง',
    order: 13,
    duration: '45 นาที'
  },
  {
    id: 'sql-5-2',
    courseId: 'sql-for-data-analyst',
    level: 5,
    title: 'การหา Cohort Retention (อัตราการกลับมาซื้อซ้ำ)',
    description: 'วิเคราะห์ความภักดีของลูกค้าแยกตามกลุ่มเดือนที่สมัครใช้งานแรกเริ่ม',
    order: 14,
    duration: '50 นาที'
  },
  {
    id: 'sql-5-3',
    courseId: 'sql-for-data-analyst',
    level: 5,
    title: 'วิเคราะห์พฤติกรรมการซื้อสินค้าและทำ RFM Segmentation',
    description: 'จัดกลุ่มลูกค้าตามประวัติการซื้อล่าสุด ความถี่ และมูลค่าการซื้อด้วย Window Functions และ CTE',
    order: 15,
    duration: '60 นาที'
  }
];

import { Course } from '@/types';

export const courses: Course[] = [
  {
    id: 'sql-for-data-analyst',
    title: 'SQL for Data Analyst',
    description: 'เรียนรู้การเขียน SQL ตั้งแต่พื้นฐานจนสามารถเขียน Query วิเคราะห์ข้อมูลธุรกิจที่ซับซ้อนได้จริง พร้อมโจทย์ท้าทายตาม Business Case',
    category: 'sql',
    icon: 'Database',
    levelCount: 5,
    difficulty: 'เริ่มต้น - กลาง',
    duration: '12 ชั่วโมง',
    studentCount: 1240,
    badge: 'ยอดนิยม'
  },
  {
    id: 'python-for-data-science',
    title: 'Python for Data Science',
    description: 'ฝึกเขียน Python สำหรับสาย Data จัดการข้อมูลด้วย Pandas, NumPy และสร้าง Data Visualization สวยงามเพื่อตอบคำถามธุรกิจ',
    category: 'python',
    icon: 'Terminal',
    levelCount: 5,
    difficulty: 'เริ่มต้น - กลาง',
    duration: '15 ชั่วโมง',
    studentCount: 850
  },
  {
    id: 'excel-for-business',
    title: 'Excel for Business Analysis',
    description: 'ยกระดับการใช้ Excel จัดการข้อมูลและสูตรคำนวณขั้นสูง VLOOKUP, XLOOKUP, Pivot Table ไปจนถึงการทำ Report อัตโนมัติ',
    category: 'excel',
    icon: 'FileSpreadsheet',
    levelCount: 4,
    difficulty: 'เริ่มต้น',
    duration: '8 ชั่วโมง',
    studentCount: 2100
  },
  {
    id: 'powerbi-dashboard',
    title: 'Power BI Dashboard Design',
    description: 'สร้าง Interactive Dashboard เชื่อมโยงโมเดลข้อมูล เขียน DAX เบื้องต้น และออกแบบ Data Visualization เพื่อนำเสนอผู้บริหาร',
    category: 'powerbi',
    icon: 'BarChart3',
    levelCount: 4,
    difficulty: 'เริ่มต้น - กลาง',
    duration: '10 ชั่วโมง',
    studentCount: 930
  }
];

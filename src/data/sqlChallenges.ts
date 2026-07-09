import { Challenge } from '@/types';

export const sqlChallenges: Challenge[] = [
  {
    id: 'challenge-l1',
    courseId: 'sql-for-data-analyst',
    level: 1,
    title: 'คัดกรองสินค้าขายดีราคาประหยัด',
    description: 'ฝ่ายการตลาดต้องการรายการสินค้าทั้งหมดที่อยู่ในหมวดหมู่ "Electronics" และมีราคาน้อยกว่า 15,000 บาท เพื่อนำไปจัดแคมเปญโปรโมชันประจำเดือน',
    instructions: 'จงเขียนคำสั่ง SQL เพื่อเลือกข้อมูลจากตาราง `products` โดยแสดงคอลัมน์ `product_id`, `product_name`, `category` และ `price` เฉพาะสินค้าที่เป็นหมวดหมู่ "Electronics" และมีราคา (price) น้อยกว่า 15,000 บาท',
    question: 'SELECT product_id, product_name, category, price FROM products WHERE ...',
    difficulty: 'easy',
    initialSchema: {
      tableName: 'products',
      columns: [
        { name: 'product_id', type: 'INTEGER', description: 'รหัสสินค้า (Primary Key)' },
        { name: 'product_name', type: 'VARCHAR', description: 'ชื่อสินค้า' },
        { name: 'category', type: 'VARCHAR', description: 'หมวดหมู่สินค้า' },
        { name: 'price', type: 'DECIMAL', description: 'ราคาสินค้า' },
        { name: 'stock_quantity', type: 'INTEGER', description: 'จำนวนสินค้าในคลัง' }
      ],
      rows: [
        { product_id: 1, product_name: 'iPhone 13 Mini', category: 'Electronics', price: 21900, stock_quantity: 12 },
        { product_id: 2, product_name: 'Wireless Mouse', category: 'Electronics', price: 990, stock_quantity: 50 },
        { product_id: 3, product_name: 'Office Chair', category: 'Furniture', price: 4500, stock_quantity: 8 },
        { product_id: 4, product_name: 'Bluetooth Speaker', category: 'Electronics', price: 2500, stock_quantity: 30 },
        { product_id: 5, product_name: 'Android Tablet', category: 'Electronics', price: 12000, stock_quantity: 15 }
      ]
    },
    expectedSchema: {
      columns: ['product_id', 'product_name', 'category', 'price'],
      rows: [
        { product_id: 2, product_name: 'Wireless Mouse', category: 'Electronics', price: 990 },
        { product_id: 4, product_name: 'Bluetooth Speaker', category: 'Electronics', price: 2500 },
        { product_id: 5, product_name: 'Android Tablet', category: 'Electronics', price: 12000 }
      ]
    },
    points: 100
  },
  {
    id: 'challenge-l2',
    courseId: 'sql-for-data-analyst',
    level: 2,
    title: 'วิเคราะห์ยอดขายสะสมรายหมวดหมู่',
    description: 'ฝ่ายคลังต้องการทราบจำนวนออเดอร์ทั้งหมดและมูลค่ารวมยอดขาย (Total Sales Value) แยกตามหมวดหมู่สินค้า เพื่อประเมินพื้นที่จัดเก็บสินค้าตามความต้องการของผู้ซื้อ',
    instructions: 'จงเขียนคำสั่ง SQL เพื่อดึงข้อมูล `category`, จำนวนออเดอร์ทั้งหมด (ตั้งชื่อว่า `total_orders`) และราคารวมทั้งหมด (ตั้งชื่อว่า `total_revenue`) จากตาราง `sales` และทำการจัดกลุ่มตามคอลัมน์ `category` เรียงลำดับจากรายได้มากไปน้อย',
    question: 'SELECT category, COUNT(...) as total_orders, SUM(...) as total_revenue FROM sales GROUP BY ...',
    difficulty: 'medium',
    initialSchema: {
      tableName: 'sales',
      columns: [
        { name: 'sale_id', type: 'INTEGER', description: 'รหัสรายการขาย (Primary Key)' },
        { name: 'product_name', type: 'VARCHAR', description: 'ชื่อสินค้า' },
        { name: 'category', type: 'VARCHAR', description: 'หมวดหมู่สินค้า' },
        { name: 'quantity', type: 'INTEGER', description: 'จำนวนที่ซื้อ' },
        { name: 'price_per_unit', type: 'DECIMAL', description: 'ราคาต่อหน่วย' }
      ],
      rows: [
        { sale_id: 101, product_name: 'Keyboard', category: 'Electronics', quantity: 2, price_per_unit: 1500 },
        { sale_id: 102, product_name: 'Desk Lamp', category: 'Furniture', quantity: 1, price_per_unit: 800 },
        { sale_id: 103, product_name: 'HDMI Cable', category: 'Electronics', quantity: 5, price_per_unit: 300 },
        { sale_id: 104, product_name: 'Office Chair', category: 'Furniture', quantity: 2, price_per_unit: 4500 }
      ]
    },
    expectedSchema: {
      columns: ['category', 'total_orders', 'total_revenue'],
      rows: [
        { category: 'Furniture', total_orders: 2, total_revenue: 9800 },
        { category: 'Electronics', total_orders: 2, total_revenue: 4500 }
      ]
    },
    points: 150
  },
  {
    id: 'challenge-l3',
    courseId: 'sql-for-data-analyst',
    level: 3,
    title: 'จับคู่พนักงานและสาขาที่สังกัด',
    description: 'ฝ่ายทรัพยากรบุคคลต้องการรายงานรายชื่อพนักงาน พร้อมกับชื่อสาขาที่พนักงานสังกัดอยู่ เพื่อเตรียมประเมินผลประจำปีระดับภูมิภาค',
    instructions: 'จงเขียนคำสั่ง SQL เพื่อเชื่อมตาราง `employees` (e) และ `branches` (b) ด้วยคอลัมน์ `branch_id` โดยดึงข้อมูลคอลัมน์ `employee_id`, ชื่อ-นามสกุลพนักงาน (`first_name`, `last_name`) และชื่อสาขา (`branch_name`) แสดงเฉพาะพนักงานที่มีสาขาสังกัดเท่านั้น',
    question: 'SELECT e.employee_id, e.first_name, e.last_name, b.branch_name FROM employees e INNER JOIN ...',
    difficulty: 'medium',
    initialSchema: {
      tableName: 'employees',
      columns: [
        { name: 'employee_id', type: 'INTEGER', description: 'รหัสพนักงาน' },
        { name: 'first_name', type: 'VARCHAR', description: 'ชื่อจริง' },
        { name: 'last_name', type: 'VARCHAR', description: 'นามสกุล' },
        { name: 'branch_id', type: 'INTEGER', description: 'รหัสสาขา' }
      ],
      rows: [
        { employee_id: 1, first_name: 'สมชาย', last_name: 'ใจดี', branch_id: 10 },
        { employee_id: 2, first_name: 'สมศรี', last_name: 'รักเรียน', branch_id: 20 },
        { employee_id: 3, first_name: 'วันชัย', last_name: 'กล้าหาญ', branch_id: 10 }
      ]
    },
    expectedSchema: {
      columns: ['employee_id', 'first_name', 'last_name', 'branch_name'],
      rows: [
        { employee_id: 1, first_name: 'สมชาย', last_name: 'ใจดี', branch_name: 'กรุงเทพฯ (สยาม)' },
        { employee_id: 2, first_name: 'สมศรี', last_name: 'รักเรียน', branch_name: 'เชียงใหม่ (นิมมาน)' },
        { employee_id: 3, first_name: 'วันชัย', last_name: 'กล้าหาญ', branch_name: 'กรุงเทพฯ (สยาม)' }
      ]
    },
    points: 200
  },
  {
    id: 'challenge-l4',
    courseId: 'sql-for-data-analyst',
    level: 4,
    title: 'หาอันดับพนักงานเงินเดือนสูงสุดในแต่ละฝ่าย',
    description: 'ผู้บริหารต้องการตรวจสอบโครงสร้างค่าจ้างพนักงาน โดยอยากเห็นรายชื่อพนักงานที่มีฐานเงินเดือนสูงที่สุดเป็นอันดับ 1 ในแต่ละแผนกงาน (department)',
    instructions: 'จงใช้คำสั่ง CTE ร่วมกับ Window Function `DENSE_RANK()` หรือ `ROW_NUMBER()` โดยจัดกลุ่มตามแผนก (`department`) และเรียงลำดับตามเงินเดือน (`salary` จากมากไปน้อย) เพื่อหาพนักงานที่มีเงินเดือนสูงสุดของแต่ละแผนก',
    question: 'WITH ranked_employees AS (...) SELECT ... FROM ranked_employees WHERE rn = 1',
    difficulty: 'hard',
    initialSchema: {
      tableName: 'employees_salary',
      columns: [
        { name: 'emp_id', type: 'INTEGER', description: 'รหัสพนักงาน' },
        { name: 'name', type: 'VARCHAR', description: 'ชื่อพนักงาน' },
        { name: 'department', type: 'VARCHAR', description: 'แผนก' },
        { name: 'salary', type: 'INTEGER', description: 'เงินเดือน' }
      ],
      rows: [
        { emp_id: 1, name: 'อภิชาติ', department: 'Marketing', salary: 45000 },
        { emp_id: 2, name: 'เกศรา', department: 'Marketing', salary: 62000 },
        { emp_id: 3, name: 'ปกรณ์', department: 'IT', salary: 55000 },
        { emp_id: 4, name: 'พิมล', department: 'IT', salary: 75000 },
        { emp_id: 5, name: 'นิภา', department: 'HR', salary: 48000 }
      ]
    },
    expectedSchema: {
      columns: ['department', 'name', 'salary'],
      rows: [
        { department: 'HR', name: 'นิภา', salary: 48000 },
        { department: 'IT', name: 'พิมล', salary: 75000 },
        { department: 'Marketing', name: 'เกศรา', salary: 62000 }
      ]
    },
    points: 250
  },
  {
    id: 'challenge-l5',
    courseId: 'sql-for-data-analyst',
    level: 5,
    title: 'วิเคราะห์อัตราการเติบโตของรายได้รายเดือน (MoM Growth Rate)',
    description: 'ทีมผู้บริหารต้องการวัดประสิทธิภาพการเติบโตของบริษัท โดยขอข้อมูลสรุปยอดขายรวมของแต่ละเดือน และเปรียบเทียบยอดขายนั้นกับยอดขายของเดือนก่อนหน้า เพื่อคำนวณอัตราการเติบโตแบบ Month-over-Month (MoM %)',
    instructions: 'จงเขียน SQL เพื่อหาผลรวมยอดขายแยกตามรายเดือน จากนั้นใช้ Window Function `LAG()` เพื่อดึงยอดขายของเดือนก่อนหน้ามาเปรียบเทียบในแถวเดียวกัน แล้วทำการคำนวณเปอร์เซ็นต์การเติบโตตามสูตร: `((ยอดเดือนนี้ - ยอดเดือนก่อน) / ยอดเดือนก่อน) * 100` หรือแสดงข้อมูลยอดเดือนก่อนหน้าเคียงคู่กัน',
    question: 'WITH monthly_sales AS (SELECT month, SUM(amount) as sales FROM order_details GROUP BY month) SELECT month, sales, LAG(sales) OVER (ORDER BY month) as prev_sales FROM monthly_sales',
    difficulty: 'hard',
    initialSchema: {
      tableName: 'order_details',
      columns: [
        { name: 'order_id', type: 'INTEGER', description: 'รหัสออเดอร์' },
        { name: 'month', type: 'INTEGER', description: 'เลขเดือน (1 = ม.ค., 2 = ก.พ., 3 = มี.ค.)' },
        { name: 'amount', type: 'DECIMAL', description: 'ราคารวมออเดอร์' }
      ],
      rows: [
        { order_id: 501, month: 1, amount: 200000 },
        { order_id: 502, month: 1, amount: 150000 },
        { order_id: 503, month: 2, amount: 420000 },
        { order_id: 504, month: 3, amount: 380000 }
      ]
    },
    expectedSchema: {
      columns: ['month', 'sales', 'prev_sales'],
      rows: [
        { month: 1, sales: 350000, prev_sales: null },
        { month: 2, sales: 420000, prev_sales: 350000 },
        { month: 3, sales: 380000, prev_sales: 420000 }
      ]
    },
    points: 300
  }
];

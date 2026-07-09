import React from 'react';
import Link from 'next/link';
import { 
  Database, 
  Clock, 
  GraduationCap, 
  Award, 
  Users, 
  Play, 
  CheckCircle,
  Code2,
  BookOpen
} from 'lucide-react';
import { LEVEL_MAP } from '@/lib/constants';
import { createClient } from '@/lib/supabase/server';
import { getUserProgress, enrollCourse } from '@/features/progress/actions';

export default async function SqlCourseLanding() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let isEnrolled = false;
  if (user) {
    try {
      const progressRes = await getUserProgress('sql');
      if (progressRes.success) {
        isEnrolled = progressRes.data.enrolled;
      }
    } catch (err) {
      console.error('Failed to load user enrollment status:', err);
    }
  }

  const pointsOfLearning = [
    'เข้าใจโครงสร้างฐานข้อมูลเชิงสัมพันธ์ (Relational Database) และวิธีการจัดเก็บข้อมูลในตาราง',
    'ดึงข้อมูลและคัดกรองแถวข้อมูลเงื่อนไขต่างๆ คล่องตัวด้วย SELECT, WHERE, ORDER BY, LIMIT',
    'เขียนฟังก์ชันคำนวณและสรุปผลสถิติเบื้องต้นยอดรวม ค่าเฉลี่ย ด้วย GROUP BY และ HAVING',
    'ผสานและรวมข้อมูลหลายตารางเพื่อวิเคราะห์ข้อมูลแบบหลายมิติผ่าน INNER/LEFT JOIN',
    'เพิ่มความระเบียบของโค้ดด้วย Common Table Expressions (CTE) และคำนวณสถิติซับซ้อนด้วย Window Functions',
    'ประยุกต์ทำ Business Case จริง เช่น Cohort Analysis, RFM Customer Segmentation, และอัตราการเติบโตธุรกิจ'
  ];

  // Inline server action wrapper for enrollment
  const handleEnroll = async () => {
    'use server';
    await enrollCourse('sql');
  };

  return (
    <div className="bg-slate-950 py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb */}
        <div className="mb-6 flex gap-2 text-xs text-slate-500 font-medium">
          <Link href="/courses" className="hover:text-emerald-400 transition-colors">คอร์สทั้งหมด</Link>
          <span>/</span>
          <span className="text-slate-300">SQL for Data Analyst</span>
        </div>

        {/* Course Banner */}
        <div className="rounded-3xl border border-slate-900 bg-gradient-to-br from-slate-900 to-emerald-950/20 p-8 md:p-12 mb-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-400 border border-emerald-900 mb-6 inline-block">
              เปิดให้เรียนฟรี
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display mb-4">
              SQL for Data Analyst
            </h1>
            <p className="text-slate-400 text-base md:text-lg mb-8 max-w-3xl leading-relaxed">
              เรียนรู้การเขียน SQL ตั้งแต่พื้นฐานที่ไม่มีความรู้เลยจนสามารถเขียน Query วิเคราะห์ข้อมูลธุรกิจที่ซับซ้อนได้จริง พร้อมทำแบบฝึกหัดท้าทายจากโจทย์ในชีวิตการทำงานจริง
            </p>

            {/* Course Meta Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8 max-w-3xl border-t border-slate-800/80 pt-8 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-emerald-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-500 text-xs">เวลาเรียน</div>
                  <div className="text-white font-medium">12 ชั่วโมง</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-emerald-400">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-500 text-xs">ระดับความยาก</div>
                  <div className="text-white font-medium">เริ่มต้น - กลาง</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-emerald-400">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-500 text-xs">โจทย์ฝึกทำ</div>
                  <div className="text-white font-medium">5 เลเวล</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-emerald-400">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-500 text-xs">ผู้เรียนแล้ว</div>
                  <div className="text-white font-medium">1,240 คน</div>
                </div>
              </div>
            </div>

            {/* CTAs dynamic based on authentication and enrollment */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
              {!user ? (
                <>
                  <Link
                    href="/login"
                    className="px-8 py-3.5 rounded-xl bg-emerald-400 text-slate-950 font-bold hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    สมัครเรียนคอร์สนี้
                  </Link>
                  <Link
                    href="/courses/sql/lessons"
                    className="px-8 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-semibold hover:bg-slate-800 active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    ดูเนื้อหาบทเรียน
                  </Link>
                </>
              ) : isEnrolled ? (
                <>
                  <div className="px-6 py-3 rounded-xl bg-emerald-950/40 border border-emerald-900/30 text-emerald-300 text-sm font-semibold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    กำลังเรียนคอร์สนี้อยู่
                  </div>
                  <Link
                    href="/courses/sql/lessons"
                    className="px-8 py-3.5 rounded-xl bg-emerald-400 text-slate-950 font-bold hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-slate-950" />
                    เรียนต่อบทเรียนถัดไป
                  </Link>
                </>
              ) : (
                <>
                  <form action={handleEnroll} className="flex">
                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-xl bg-emerald-400 text-slate-950 font-bold hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      สมัครเข้าเรียนคอร์สนี้ฟรี
                    </button>
                  </form>
                  <Link
                    href="/courses/sql/lessons"
                    className="px-8 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-semibold hover:bg-slate-800 active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    ดูเนื้อหาบทเรียน
                  </Link>
                </>
              )}
              
              <Link
                href="/courses/sql/challenges"
                className="px-8 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-350 font-semibold hover:bg-slate-850 active:scale-95 transition-all text-center flex items-center justify-center gap-2"
              >
                <Code2 className="w-4 h-4" />
                โจทย์ท้าทาย SQL (5 Levels)
              </Link>
            </div>
          </div>
        </div>

        {/* Content Tabs/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main info */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white font-display mb-4">สิ่งที่คุณจะได้เรียนรู้จากคอร์สนี้</h2>
              <ul className="space-y-3.5">
                {pointsOfLearning.map((point, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Roadmap detail */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white font-display mb-4">เนื้อหาแยกตาม 5 ระดับการเรียน</h2>
              <div className="space-y-4">
                {Object.entries(LEVEL_MAP).map(([lvlStr, label]) => {
                  const lvl = parseInt(lvlStr, 10);
                  const subtext = [
                    'ปูพื้นฐานการเขียน Query แนะนำตาราง คีย์ต่างๆ และการคัดกรองข้อมูลพื้นฐานด้วย SELECT และ WHERE',
                    'เรียนรู้ Aggregate Functions (SUM, AVG, COUNT), GROUP BY และ HAVING เพื่อสรุปผลสถิติและข้อมูลธุรกิจ',
                    'เข้าใจแนวคิดฐานข้อมูลและเชื่อมตารางด้วย INNER JOIN, LEFT JOIN, RIGHT JOIN และ Self-JOIN',
                    'ยกระดับการเขียน Query ให้อ่านง่ายและคำนวณขั้นสูงด้วย Subqueries, WITH (CTE) และ Window Functions',
                    'ฝึกวิเคราะห์ Business Case ที่ยากที่สุด เช่น อัตราการเติบโตธุรกิจ, Cohort Retention, และ RFM Segmentation'
                  ][lvl - 1];

                  return (
                    <div key={lvl} className="p-5 rounded-xl border border-slate-900 bg-slate-900/30 flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-900/50 flex items-center justify-center font-bold text-xs shrink-0">
                        {lvl}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">{label}</h3>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{subtext}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/10 space-y-4">
              <h3 className="text-base font-bold text-white">รายละเอียดคอร์ส</h3>
              
              <div className="space-y-3.5 text-xs text-slate-400">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span>ผู้สอน</span>
                  <span className="text-slate-200">ทีมผู้เชี่ยวชาญ DataSkill Thai</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span>จำนวนบทเรียน</span>
                  <span className="text-slate-200">15 บทเรียน (เรียนฟรี)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span>มีโจทย์ปฏิบัติ</span>
                  <span className="text-slate-200">มี (SQL Playground ในอนาคต)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span>Certificate</span>
                  <span className="text-slate-200">รับหลังสอบผ่าน Level 5</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-900 bg-gradient-to-br from-emerald-950/20 to-slate-950 text-center space-y-4">
              <Database className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="text-sm font-semibold text-white">พร้อมทดสอบทักษะหรือยัง?</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                เราได้รวบรวมโจทย์ SQL จากแคมเปญวิเคราะห์ข้อมูลธุรกิจจริงระดับเลเวล 1-5 เอาไว้ให้คุณท้าทาย
              </p>
              <Link
                href="/courses/sql/challenges"
                className="w-full inline-block py-2.5 bg-emerald-400 text-slate-950 font-semibold rounded-lg text-xs hover:brightness-105 active:scale-95 transition-all"
              >
                ไปหน้าทำโจทย์ท้าทาย
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import { 
  Database, 
  Terminal, 
  FileSpreadsheet, 
  BarChart3, 
  ArrowRight, 
  CheckCircle2, 
  BookOpen, 
  Zap, 
  Award,
  ChevronRight
} from 'lucide-react';
import { courses } from '@/data/courses';
import CourseCard from '@/components/ui/course-card';
import { SITE_DESCRIPTION, SITE_SUBTITLE } from '@/lib/constants';

export default function Home() {
  const sqlCourse = courses.find(c => c.category === 'sql');

  const benefits = [
    {
      icon: <BookOpen className="w-6 h-6 text-emerald-400" />,
      title: 'ภาษาไทย 100% เข้าใจง่าย',
      desc: 'อธิบายแนวคิดยาก ๆ ให้เข้าใจง่ายด้วยภาษาไทย พร้อมตัวอย่างที่ใกล้ตัวและเห็นภาพจริง'
    },
    {
      icon: <Zap className="w-6 h-6 text-emerald-400" />,
      title: 'เรียนแบบ Interactive Hands-on',
      desc: 'เน้นการลงมือเขียนโค้ดและพิมพ์ Query จริง ไม่ใช่แค่นั่งฟังสไลด์ทฤษฎี'
    },
    {
      icon: <Award className="w-6 h-6 text-emerald-400" />,
      title: 'โจทย์จำลองจาก Business Case',
      desc: 'ออกแบบโจทย์ฝึกหัดตามความต้องการจริงของทีมธุรกิจ เพื่อให้คุณพร้อมเริ่มงานทันที'
    }
  ];

  const sqlLevels = [
    {
      level: 'Level 1',
      title: 'SQL พื้นฐาน',
      desc: 'ทำความคุ้นเคยกับ Database, SELECT, WHERE, และการจัดเรียงกรองข้อมูลเบื้องต้น',
      color: 'border-emerald-500/20 text-emerald-400 bg-emerald-950/20'
    },
    {
      level: 'Level 2',
      title: 'วิเคราะห์ข้อมูลจริง',
      desc: 'ใช้ฟังก์ชันสรุปผล (SUM, AVG, COUNT) จัดกลุ่มข้อมูล (GROUP BY) และกรองกลุ่มข้อมูลด้วย HAVING',
      color: 'border-emerald-500/30 text-emerald-400 bg-emerald-950/30'
    },
    {
      level: 'Level 3',
      title: 'JOIN หลายตาราง',
      desc: 'การเชื่อมต่อความสัมพันธ์ของข้อมูล INNER JOIN, LEFT JOIN, และการรวมตารางหลายมิติ',
      color: 'border-emerald-500/50 text-emerald-400 bg-emerald-950/40'
    },
    {
      level: 'Level 4',
      title: 'CTE และ Window Function',
      desc: 'การเขียน Query ย่อยด้วย WITH (CTE) และคำนวณลำดับพฤติกรรมข้อมูลด้วย Window Functions',
      color: 'border-emerald-500/70 text-emerald-400 bg-emerald-950/50'
    },
    {
      level: 'Level 5',
      title: 'Business Case ระดับทำงานจริง',
      desc: 'โจทย์วิเคราะห์การเติบโตธุรกิจแบบ Cohort Retention, RFM Segmentation, และการคำนวณ YoY Growth',
      color: 'border-emerald-400 text-emerald-400 bg-emerald-900/40 font-bold border-2'
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-36 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/60 text-emerald-400 border border-emerald-900/60 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            เปิดตัว EP 1: แพลตฟอร์มพื้นฐานแบบ Full-Stack
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 font-display max-w-4xl mx-auto leading-[1.15]">
            {SITE_DESCRIPTION}
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {SITE_SUBTITLE}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/courses/sql"
              className="w-full sm:w-auto px-8 py-4 text-base font-bold rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 shadow-lg shadow-emerald-400/20 hover:shadow-emerald-400/35 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              เริ่มเรียน SQL
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/courses"
              className="w-full sm:w-auto px-8 py-4 text-base font-semibold rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white active:scale-95 transition-all flex items-center justify-center"
            >
              ดูคอร์สเรียนทั้งหมด
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-slate-950 border-t border-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-display mb-4">
              ทำไมต้องเรียนที่ DataSkill Thai?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
              ออกแบบขึ้นมาเพื่อแก้ปัญหายอดฮิตของคนเรียน Data: เรียนทฤษฎีแล้วทำจริงไม่ได้ หรือโจทย์ไม่ตรงกับชีวิตทำงาน
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((b, idx) => (
              <div key={idx} className="p-8 rounded-2xl border border-slate-900 bg-slate-900/20 hover:border-slate-800 transition-all">
                <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-900 flex items-center justify-center mb-6">
                  {b.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{b.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="py-20 bg-slate-900/30 border-t border-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-display mb-4">
                เส้นทางเรียนรู้ Data Skills
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl">
                ทักษะสำคัญที่นักวิเคราะห์ข้อมูลและนักวิทยาศาสตร์ข้อมูลต้องใช้ ตั้งแต่ศูนย์ถึงทำงานจริง
              </p>
            </div>
            <Link 
              href="/courses" 
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors mt-4 md:mt-0"
            >
              ดูคอร์สเรียนทั้งหมด
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* SQL Roadmap Section */}
      <section className="py-20 bg-slate-950 border-t border-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-display mb-4">
              เส้นทางเจาะลึก SQL 5 ระดับ (Level 1 - 5)
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
              คอร์ส SQL ของเราถูกออกแบบขึ้นมาเพื่อให้คุณไต่ระดับความเก่งอย่างยืดหยุ่น โดยแบ่งระดับความยากออกเป็น 5 ระดับ
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 max-w-6xl mx-auto relative">
            {/* Connecting line (Desktop) */}
            <div className="hidden lg:block absolute top-[40px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-emerald-500/20 via-emerald-500/60 to-emerald-500/20 z-0" />
            
            {sqlLevels.map((lvl, index) => (
              <div 
                key={index} 
                className="relative z-10 flex flex-col p-6 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition-all text-center lg:text-left"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-4 text-xs font-bold border ${lvl.color}`}>
                  {lvl.level}
                </div>
                <h3 className="text-base font-bold text-white mb-2">{lvl.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{lvl.desc}</p>
              </div>
            ))}
          </div>

          {/* Highlight Course Preview */}
          {sqlCourse && (
            <div className="mt-16 max-w-3xl mx-auto p-8 rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-slate-900 to-emerald-950/20 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
              <div>
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">คอร์สแนะนำสำหรับคุณ</span>
                <h3 className="text-2xl font-bold text-white mt-1.5 mb-2">{sqlCourse.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                  {sqlCourse.description}
                </p>
              </div>
              <div className="shrink-0 w-full md:w-auto text-center">
                <Link
                  href="/courses/sql"
                  className="inline-flex w-full md:w-auto px-6 py-3 font-semibold text-sm rounded-lg bg-emerald-400 text-slate-950 shadow-lg hover:brightness-105 active:scale-95 transition-all items-center justify-center gap-1.5"
                >
                  สมัครเรียนเลย (ฟรี)
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

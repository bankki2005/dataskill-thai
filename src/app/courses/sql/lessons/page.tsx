import React from 'react';
import Link from 'next/link';
import { BookOpen, Clock, Lock, CheckCircle2 } from 'lucide-react';
import { sqlLessons } from '@/data/sqlLessons';
import { LEVEL_MAP } from '@/lib/constants';

export default function SqlLessonsPage() {
  // Group lessons by level
  const levels = [1, 2, 3, 4, 5];

  return (
    <div className="bg-slate-950 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumbs */}
        <div className="mb-6 flex gap-2 text-xs text-slate-500 font-medium">
          <Link href="/courses" className="hover:text-emerald-400 transition-colors">คอร์สทั้งหมด</Link>
          <span>/</span>
          <Link href="/courses/sql" className="hover:text-emerald-400 transition-colors">SQL for Data Analyst</Link>
          <span>/</span>
          <span className="text-slate-300">บทเรียนทั้งหมด</span>
        </div>

        {/* Header Title */}
        <div className="mb-12">
          <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-400" />
            บทเรียนทั้งหมด: SQL for Data Analyst
          </h1>
          <p className="text-slate-400 text-sm mt-3 leading-relaxed">
            ลำดับการเรียนรู้แบบเป็นระบบ ตั้งแต่พื้นฐานไปจนถึงระดับสูง แบ่งออกเป็น 5 เลเวลตามโครงสร้างทักษะที่บริษัทระดับโลกใช้รับสมัครพนักงาน
          </p>
        </div>

        {/* Level List */}
        <div className="space-y-12">
          {levels.map((level) => {
            const lessonsInLevel = sqlLessons.filter((l) => l.level === level);
            const levelLabel = LEVEL_MAP[level] || `Level ${level}`;

            return (
              <div key={level} className="relative border-l border-slate-800/80 pl-6 ml-4 space-y-4">
                
                {/* Timeline node */}
                <div className="absolute -left-3.5 top-0 w-7 h-7 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-xs font-bold text-emerald-400 shadow-md">
                  {level}
                </div>

                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white font-display">{levelLabel}</h2>
                  <span className="text-xs text-slate-500 font-medium">บทเรียนในเลเวลนี้: {lessonsInLevel.length} บทเรียน</span>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {lessonsInLevel.map((lesson) => (
                    <div 
                      key={lesson.id} 
                      className="p-5 rounded-xl border border-slate-900 bg-slate-900/10 hover:border-slate-800 transition-all flex justify-between items-start md:items-center gap-4 group"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-emerald-500 font-semibold bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-950">
                            Lesson {lesson.order}
                          </span>
                          <span className="text-slate-500 text-xs flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {lesson.duration}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                          {lesson.description}
                        </p>
                      </div>

                      {/* Lesson CTA: Placeholder for student access */}
                      <div className="shrink-0 pt-2 md:pt-0">
                        {level === 1 ? (
                          <span className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 cursor-not-allowed">
                            พร้อมเรียน
                          </span>
                        ) : (
                          <span className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-slate-500 border border-slate-800/80 flex items-center gap-1 cursor-not-allowed">
                            <Lock className="w-3 h-3" />
                            ปลดล็อกเมื่อเรียนจบ
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

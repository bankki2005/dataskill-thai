import React from 'react';
import Link from 'next/link';
import { BookOpen, Clock, Lock, CheckCircle2, PlayCircle, ShieldAlert } from 'lucide-react';
import { sqlLessons } from '@/data/sqlLessons';
import { LEVEL_MAP } from '@/lib/constants';
import { createClient } from '@/lib/supabase/server';
import { getUserProgress, enrollCourse, markLessonCompleted } from '@/features/progress/actions';

export default async function SqlLessonsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let completedLessons: string[] = [];
  let isEnrolled = false;

  if (user) {
    try {
      const progressRes = await getUserProgress('sql');
      if (progressRes.success) {
        completedLessons = progressRes.data.completedLessons;
        isEnrolled = progressRes.data.enrolled;
      }
    } catch (err) {
      console.error('Failed to load user progress in lessons page:', err);
    }
  }

  // Group lessons by level
  const levels = [1, 2, 3, 4, 5];

  // Inline server actions wrapper for enrollment on this page
  const handleEnroll = async () => {
    'use server';
    await enrollCourse('sql');
  };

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

        {/* Enrollment Banner Notice */}
        {user && !isEnrolled && (
          <div className="mb-8 p-5 rounded-2xl bg-amber-950/20 border border-amber-900/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex gap-3 items-start">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">คุณยังไม่ได้สมัครเรียนหลักสูตรนี้</h3>
                <p className="text-xs text-slate-400 mt-0.5">กรุณากดสมัครเรียนเพื่อเก็บบันทึกประวัติและสะสมคะแนนของคุณ</p>
              </div>
            </div>
            <form action={handleEnroll}>
              <button 
                type="submit" 
                className="px-4 py-2 bg-amber-400 text-slate-950 text-xs font-bold rounded-lg hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
              >
                สมัครเข้าเรียนฟรีทันที
              </button>
            </form>
          </div>
        )}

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
                  {lessonsInLevel.map((lesson) => {
                    const isCompleted = completedLessons.includes(lesson.id);
                    
                    // Inline action for marking completed
                    const handleMarkCompleted = async () => {
                      'use server';
                      await markLessonCompleted('sql', lesson.id);
                    };

                    return (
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

                        {/* Lesson Action Controls */}
                        <div className="shrink-0 pt-2 md:pt-0">
                          {!user ? (
                            <Link
                              href="/login"
                              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-slate-500 border border-slate-800/80 flex items-center gap-1 hover:text-white transition-all"
                            >
                              <Lock className="w-3 h-3" />
                              เข้าสู่ระบบ
                            </Link>
                          ) : !isEnrolled ? (
                            <span className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-900/50 text-slate-500 border border-slate-800/60 cursor-not-allowed">
                              ยังไม่ได้สมัครเรียน
                            </span>
                          ) : isCompleted ? (
                            <span className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-950/50 text-emerald-400 border border-emerald-800/40 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              เรียนจบแล้ว
                            </span>
                          ) : (
                            <form action={handleMarkCompleted}>
                              <button
                                type="submit"
                                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-400 text-slate-950 hover:brightness-105 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                              >
                                <PlayCircle className="w-3 h-3" />
                                ทำเครื่องหมายว่าเรียนจบ
                              </button>
                            </form>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getUserProgress } from '@/features/progress/actions';
import { 
  Clock, 
  Award, 
  Trophy, 
  Sparkles, 
  BookOpen, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck,
  User,
  ShieldAlert,
  PlayCircle
} from 'lucide-react';
import { LEVEL_MAP } from '@/lib/constants';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Fetch profile
  let profile = null;
  let hasProfileError = false;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    
    if (error && error.code !== 'PGRST116') {
      hasProfileError = true;
    }
    profile = data;
  } catch (err) {
    hasProfileError = true;
  }

  // Fetch real user progress for SQL course
  const progressRes = await getUserProgress('sql');
  const userProgress = progressRes.data;

  const stats = [
    { 
      label: 'คอร์สที่สมัครเรียน', 
      value: userProgress.enrolled ? '1 คอร์ส' : '0 คอร์ส', 
      icon: <BookOpen className="w-5 h-5 text-emerald-400" /> 
    },
    { 
      label: 'บทเรียนที่เรียนจบ', 
      value: `${userProgress.completedLessons.length} / 15 บท`, 
      icon: <Clock className="w-5 h-5 text-indigo-400" /> 
    },
    { 
      label: 'โจทย์ SQL ที่ผ่าน', 
      value: `${userProgress.completedChallengesCount} / 5 ข้อ`, 
      icon: <Award className="w-5 h-5 text-amber-400" /> 
    },
    { 
      label: 'คะแนนสะสม XP', 
      value: `${userProgress.totalScore} XP`, 
      icon: <Trophy className="w-5 h-5 text-purple-400" /> 
    }
  ];

  const displayName = profile?.display_name || user.email;
  const role = profile?.role || 'student (default)';

  // Mock recent activities depending on real database progress
  const recentActivities = [];
  if (userProgress.enrolled) {
    recentActivities.push({ action: 'สมัครเข้าเรียนคอร์ส "SQL for Data Analyst"', time: 'เพิ่งเสร็จสิ้น', type: 'course' });
  }
  userProgress.completedLessons.slice(0, 2).forEach(lessonSlug => {
    recentActivities.unshift({ action: `ผ่านบทเรียน "${lessonSlug}" แล้ว`, time: 'ไม่นานมานี้', type: 'lesson' });
  });

  return (
    <div className="bg-slate-950 py-12 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Announcement */}
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-400 mb-8 flex gap-3 items-center justify-between">
          <div className="flex gap-2.5 items-center">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span><strong>โหมดยืนยัน EP 4:</strong> บันทึกประวัติวิชา บทเรียน และโจทย์ SQL ลงฐานข้อมูลจริงแล้ว ภายใต้การควบคุม RLS ความปลอดภัยสูง</span>
          </div>
        </div>

        {/* Warning if profile is missing */}
        {(!profile || hasProfileError) && (
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/30 text-xs text-amber-300 mb-8 flex gap-3 items-start">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-white mb-0.5">ไม่พบข้อมูลโปรไฟล์ในฐานข้อมูล</h4>
              <span>ระบบตรวจสอบพบว่าคุณล็อกอินด้วยสิทธิ์ Supabase Auth สำเร็จ แต่ยังไม่ได้สร้าง Table <code>profiles</code> หรือรัน Trigger ใน Supabase ของคุณ กรุณารัน SQL Migration สคริปต์ในไฟล์ <code>supabase/migrations/001_create_profiles.sql</code> เพื่อผูกโครงสร้างผู้ใช้งาน</span>
            </div>
          </div>
        )}

        {/* User Greeting Panel */}
        <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 text-lg font-bold">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white font-display">สวัสดีคุณ {displayName}</h1>
              <p className="text-xs text-slate-400 mt-1">
                อีเมลล็อกอิน: <span className="text-slate-300 font-mono">{user.email}</span> | สิทธิ์ใช้งาน: <span className="text-emerald-400 uppercase font-semibold">{role}</span>
              </p>
            </div>
          </div>
          <Link
            href="/courses/sql"
            className="px-5 py-2.5 rounded-lg bg-emerald-400 text-slate-950 text-xs font-bold hover:brightness-105 active:scale-95 transition-all flex items-center gap-1.5"
          >
            ไปเรียนหลักสูตร SQL
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((s, idx) => (
            <div key={idx} className="p-5 rounded-2xl border border-slate-900 bg-slate-900/10 flex items-center gap-4">
              <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl">
                {s.icon}
              </div>
              <div>
                <div className="text-slate-500 text-[11px]">{s.label}</div>
                <div className="text-lg font-bold text-white mt-0.5">{s.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* If not enrolled in SQL course: Show Thai Empty State */}
        {!userProgress.enrolled ? (
          <div className="p-12 rounded-2xl border border-dashed border-slate-800 bg-slate-900/10 text-center my-12 max-w-2xl mx-auto space-y-6">
            <BookOpen className="w-14 h-14 text-slate-700 mx-auto" />
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">ยังไม่มีความคืบหน้า เริ่มเรียน SQL ตอนนี้</h2>
              <p className="text-xs text-slate-400 leading-relaxed max-w-md mx-auto">
                คุณยังไม่ได้สมัครเรียนหลักสูตรใดๆ ในแพลตฟอร์ม สมัครเรียน SQL หลักสูตรคุณภาพฟรีเพื่อก้าวเข้าสู่นักวิเคราะห์ทักษะสูงได้ทันที
              </p>
            </div>
            <Link
              href="/courses/sql"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-emerald-400 text-slate-950 font-bold text-xs hover:brightness-105 active:scale-95 transition-all mx-auto cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              สมัครเรียนคอร์ส SQL ฟรีตอนนี้
            </Link>
          </div>
        ) : (
          /* Show real progress dashboard */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left panel: Course Progress */}
            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/10">
                <h2 className="text-lg font-bold text-white font-display mb-4">ความก้าวหน้าของฉัน</h2>
                
                <div className="space-y-6">
                  {/* SQL Course Tracker */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-950/40">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-sm font-bold text-white">SQL for Data Analyst</h3>
                        <span className="text-[10px] text-slate-500 font-medium">ระดับเรียนจบ: {userProgress.completedLessons.length} จาก 15 บทเรียน</span>
                      </div>
                      <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded">
                        {Math.round((userProgress.completedLessons.length / 15) * 100)}%
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full bg-slate-900 h-2 rounded-full mb-5 overflow-hidden">
                      <div 
                        className="bg-emerald-400 h-full rounded-full transition-all duration-300"
                        style={{ width: `${Math.round((userProgress.completedLessons.length / 15) * 100)}%` }}
                      />
                    </div>

                    {/* Level road status list */}
                    <div className="space-y-3 text-xs">
                      {Object.entries(LEVEL_MAP).map(([lvlStr, label]) => {
                        const lvl = parseInt(lvlStr, 10);
                        
                        // Map our lessons matching each level to see if user has done any
                        // Level 1: Lesson 1-3
                        // Level 2: Lesson 4-6
                        // Level 3: Lesson 7-9
                        // Level 4: Lesson 10-12
                        // Level 5: Lesson 13-15
                        const minLessonIdx = (lvl - 1) * 3 + 1;
                        const maxLessonIdx = lvl * 3;
                        let completedInLevel = 0;
                        for (let idx = minLessonIdx; idx <= maxLessonIdx; idx++) {
                          if (userProgress.completedLessons.some(l => l.includes(`l${idx}-`) || l.includes(`lesson-${idx}-`) || l === `lesson-${idx}`)) {
                            completedInLevel++;
                          }
                        }
                        
                        const isDone = completedInLevel === 3;
                        const hasStarted = completedInLevel > 0;
                        
                        return (
                          <div key={lvl} className="flex items-center justify-between py-1.5 border-b border-slate-900/60 last:border-0">
                            <span className={isDone ? 'text-slate-350 font-medium' : hasStarted ? 'text-slate-400' : 'text-slate-600'}>
                              {label}
                            </span>
                            {isDone ? (
                              <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-950">
                                <CheckCircle2 className="w-3 h-3" /> ผ่านทั้งหมด
                              </span>
                            ) : hasStarted ? (
                              <span className="text-[10px] text-emerald-300 bg-slate-900 border border-emerald-900/30 px-2 py-0.5 rounded">
                                กำลังเรียน ({completedInLevel}/3)
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-650 bg-slate-950 border border-slate-900 px-2 py-0.5 rounded font-mono">
                                ยังไม่เริ่ม
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right panel: Recent Activities */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/10">
                <h2 className="text-base font-bold text-white font-display mb-4">กิจกรรมล่าสุด</h2>
                {recentActivities.length === 0 ? (
                  <p className="text-xs text-slate-600 italic">ไม่มีกิจกรรมล่าสุด</p>
                ) : (
                  <div className="space-y-4">
                    {recentActivities.map((act, i) => (
                      <div key={i} className="flex gap-3 text-xs text-slate-400 items-start">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                        <div>
                          <p className="text-slate-200 leading-normal">{act.action}</p>
                          <span className="text-[10px] text-slate-550 block mt-1">{act.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Premium Callout */}
              <div className="p-6 rounded-2xl border border-emerald-500/10 bg-gradient-to-br from-emerald-950/20 to-slate-950 space-y-3.5 text-center">
                <Sparkles className="w-6 h-6 text-emerald-400 mx-auto" />
                <h3 className="text-sm font-bold text-white">พร้อมเริ่มลงมือรันของจริงในห้องจำลอง?</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  ใน EP 5 ถัดไป เราจะนำ SQLite WASM มารันประเมินผลโจทย์ SQL ปิดสิทธิ์การเขียน และติดตั้ง Security Sandbox ดักจับคำสั่งที่ไม่ปลอดภัย!
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

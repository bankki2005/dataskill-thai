import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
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
  ShieldAlert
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
      // PGRST116 is single row not found, which means profile table is missing or empty
      hasProfileError = true;
    }
    profile = data;
  } catch (err) {
    hasProfileError = true;
  }

  const stats = [
    { label: 'คอร์สที่สมัครเรียน', value: '1 คอร์ส', icon: <BookOpen className="w-5 h-5 text-emerald-400" /> },
    { label: 'เวลาเรียนทั้งหมด', value: '2.5 ชั่วโมง', icon: <Clock className="w-5 h-5 text-indigo-400" /> },
    { label: 'โจทย์ SQL ที่ผ่าน', value: '1 / 5 ข้อ', icon: <Award className="w-5 h-5 text-amber-400" /> },
    { label: 'คะแนนสะสม XP', value: '100 XP', icon: <Trophy className="w-5 h-5 text-purple-400" /> }
  ];

  const recentActivities = [
    { action: 'ผ่านบทเรียน "แนะนำฐานข้อมูลเชิงสัมพันธ์"', time: '2 วันที่แล้ว', type: 'lesson' },
    { action: 'แก้ไขโจทย์ "คัดกรองสินค้าขายดีราคาประหยัด" (Level 1) สำเร็จ', time: '2 วันที่แล้ว', type: 'challenge' },
    { action: 'สมัครเข้าเรียนคอร์ส "SQL for Data Analyst"', time: '3 วันที่แล้ว', type: 'course' }
  ];

  const displayName = profile?.display_name || user.email;
  const role = profile?.role || 'student (default)';

  return (
    <div className="bg-slate-950 py-12 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Announcement */}
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-400 mb-8 flex gap-3 items-center justify-between">
          <div className="flex gap-2.5 items-center">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span><strong>โหมดเตรียมพร้อม EP 3:</strong> บัญชีผู้ใช้ล็อกอินผ่านระบบ Supabase Auth จริงแล้ว ส่วนความก้าวหน้าและการเก็บคะแนนเป็น Mock State สำหรับ EP 4</span>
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
            ไปเรียนต่อที่คอร์ส SQL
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
                      <span className="text-[10px] text-slate-500 font-medium">ระดับเรียนจบ: Level 1 (20% สำเร็จ)</span>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded">
                      20%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-slate-900 h-2 rounded-full mb-5 overflow-hidden">
                    <div className="bg-emerald-400 h-full rounded-full w-[20%]" />
                  </div>

                  {/* Level road status list */}
                  <div className="space-y-3 text-xs">
                    {Object.entries(LEVEL_MAP).map(([lvlStr, label]) => {
                      const lvl = parseInt(lvlStr, 10);
                      const isDone = lvl === 1;
                      
                      return (
                        <div key={lvl} className="flex items-center justify-between py-1.5 border-b border-slate-900/60 last:border-0">
                          <span className={isDone ? 'text-slate-300 font-medium' : 'text-slate-500'}>
                            {label}
                          </span>
                          {isDone ? (
                            <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-950">
                              <CheckCircle2 className="w-3 h-3" /> Completed
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-650 bg-slate-950 border border-slate-900 px-2 py-0.5 rounded">
                              Locked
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
              <div className="space-y-4">
                {recentActivities.map((act, i) => (
                  <div key={i} className="flex gap-3 text-xs text-slate-400 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                    <div>
                      <p className="text-slate-200 leading-normal">{act.action}</p>
                      <span className="text-[10px] text-slate-500 block mt-1">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Callout */}
            <div className="p-6 rounded-2xl border border-emerald-500/10 bg-gradient-to-br from-emerald-950/20 to-slate-950 space-y-3.5 text-center">
              <Sparkles className="w-6 h-6 text-emerald-400 mx-auto" />
              <h3 className="text-sm font-bold text-white">ต้องการวิเคราะห์ในห้องเรียนเสมือนจริง?</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                ใน EP 4 ถัดไป เราจะพัฒนา SQLite Playground และเพิ่มความปลอดภัย Sandbox เพื่อเปิดใช้งานตัวตรวจคำตอบจริง!
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

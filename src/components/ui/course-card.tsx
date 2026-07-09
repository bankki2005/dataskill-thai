import React from 'react';
import Link from 'next/link';
import { Database, Terminal, FileSpreadsheet, BarChart3, Clock, GraduationCap, ArrowRight } from 'lucide-react';
import { Course } from '@/types';

interface CourseCardProps {
  course: Course;
}

const iconMap = {
  Database: Database,
  Terminal: Terminal,
  FileSpreadsheet: FileSpreadsheet,
  BarChart3: BarChart3,
};

export default function CourseCard({ course }: CourseCardProps) {
  const IconComponent = iconMap[course.icon as keyof typeof iconMap] || Database;

  // Set colors based on category
  const categoryColors = {
    sql: {
      bg: 'from-slate-900 to-emerald-950/20 hover:border-emerald-500/30',
      iconBg: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
      tag: 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/30',
    },
    python: {
      bg: 'from-slate-900 to-indigo-950/20 hover:border-indigo-500/30',
      iconBg: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
      tag: 'bg-indigo-950/40 text-indigo-400 border border-indigo-900/30',
    },
    excel: {
      bg: 'from-slate-900 to-green-950/20 hover:border-green-500/30',
      iconBg: 'bg-green-500/10 text-green-400 border border-green-500/20',
      tag: 'bg-green-950/40 text-green-400 border border-green-900/30',
    },
    powerbi: {
      bg: 'from-slate-900 to-amber-950/20 hover:border-amber-500/30',
      iconBg: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
      tag: 'bg-amber-950/40 text-amber-400 border border-amber-900/30',
    },
  };

  const colors = categoryColors[course.category] || categoryColors.sql;
  const isSql = course.category === 'sql';
  const courseUrl = isSql ? '/courses/sql' : '#';

  return (
    <div className={`group relative rounded-2xl border border-slate-900 bg-gradient-to-br ${colors.bg} p-6 transition-all duration-300 hover:-translate-y-1 shadow-lg`}>
      {course.badge && (
        <span className="absolute top-4 right-4 px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-400 text-slate-950 animate-pulse">
          {course.badge}
        </span>
      )}
      
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${colors.iconBg}`}>
        <IconComponent className="w-6 h-6" />
      </div>

      <span className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full mb-3 uppercase tracking-wider ${colors.tag}`}>
        {course.category === 'sql' ? 'SQL' : course.category === 'python' ? 'Python' : course.category === 'excel' ? 'Excel' : 'Power BI'}
      </span>

      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
        {course.title}
      </h3>

      <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed">
        {course.description}
      </p>

      <div className="flex items-center gap-4 text-xs text-slate-500 mb-6 border-t border-slate-900/60 pt-4">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {course.duration}
        </span>
        <span className="flex items-center gap-1.5">
          <GraduationCap className="w-3.5 h-3.5" />
          {course.levelCount} ระดับการเรียน
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">
          ผู้เรียนแล้ว {course.studentCount.toLocaleString()} คน
        </span>
        {isSql ? (
          <Link
            href={courseUrl}
            className="flex items-center gap-1 text-sm font-semibold text-emerald-400 group-hover:text-emerald-300 transition-colors"
          >
            เข้าเรียนคอร์สนี้
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <span className="text-xs font-semibold text-slate-600 italic bg-slate-950 border border-slate-900/60 rounded px-2.5 py-1">
            เร็วๆ นี้
          </span>
        )}
      </div>
    </div>
  );
}

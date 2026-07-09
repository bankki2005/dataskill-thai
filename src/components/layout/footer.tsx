import React from 'react';
import Link from 'next/link';
import { Database, ShieldCheck, Heart } from 'lucide-react';
import { SITE_NAME, SITE_DESCRIPTION } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-gradient-to-br from-emerald-400 to-teal-500 rounded text-slate-950">
                <Database className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">{SITE_NAME}</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm mb-4 leading-relaxed">
              {SITE_DESCRIPTION}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400/80 bg-emerald-950/20 border border-emerald-900/30 rounded-lg p-3 max-w-sm">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                <strong>Security-First Sandbox:</strong> SQL Runner ในอนาคตจะรันบน environment ที่จำกัดสิทธิ์ ปลอดภัย 100%
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white text-sm font-semibold mb-4 tracking-wider uppercase">หมวดหมู่หลัก</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/courses/sql" className="hover:text-emerald-400 transition-colors">SQL</Link></li>
              <li><span className="text-slate-600 cursor-not-allowed">Python (เร็วๆ นี้)</span></li>
              <li><span className="text-slate-600 cursor-not-allowed">Excel (เร็วๆ นี้)</span></li>
              <li><span className="text-slate-600 cursor-not-allowed">Power BI (เร็วๆ นี้)</span></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-sm font-semibold mb-4 tracking-wider uppercase">แพลตฟอร์ม</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/courses" className="hover:text-emerald-400 transition-colors">คอร์สเรียนทั้งหมด</Link></li>
              <li><Link href="/courses/sql/lessons" className="hover:text-emerald-400 transition-colors">บทเรียน</Link></li>
              <li><Link href="/courses/sql/challenges" className="hover:text-emerald-400 transition-colors">โจทย์ท้าทาย</Link></li>
              <li><Link href="/dashboard" className="hover:text-emerald-400 transition-colors">แดชบอร์ดผู้เรียน</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {SITE_NAME}. สงวนลิขสิทธิ์ทั้งหมด.</p>
          <p className="flex items-center gap-1 mt-4 md:mt-0">
            สร้างขึ้นด้วย <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> เพื่อสนับสนุนการเรียนรู้ Data ของคนไทย
          </p>
        </div>
      </div>
    </footer>
  );
}

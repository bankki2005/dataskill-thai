'use client';

import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-[60vh] text-slate-100 flex flex-col items-center justify-center p-4">
      <div className="relative w-16 h-16">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20 border-t-emerald-500 animate-spin"></div>
        {/* Inner reverse rotating ring */}
        <div className="absolute inset-2 rounded-full border-4 border-indigo-500/20 border-b-indigo-500 animate-[spin_1.5s_linear_infinite_reverse]"></div>
        {/* Center glowing dot */}
        <div className="absolute inset-6 rounded-full bg-emerald-400 animate-pulse"></div>
      </div>
      <h3 className="mt-6 text-lg font-semibold tracking-wider text-slate-200">กำลังโหลดข้อมูล...</h3>
      <p className="mt-2 text-sm text-slate-400">เตรียมเนื้อหาเรียน Data Skills สำหรับคุณ</p>
    </div>
  );
}

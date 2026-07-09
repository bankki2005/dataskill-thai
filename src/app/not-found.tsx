import React from 'react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] text-slate-100 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center text-emerald-400 mb-6 font-mono text-3xl font-bold shadow-[0_0_30px_rgba(16,185,129,0.05)] animate-pulse">
        404
      </div>
      <h2 className="text-2xl font-extrabold text-slate-200">ไม่พบหน้าที่คุณต้องการ</h2>
      <p className="mt-3 text-sm text-slate-400 max-w-md mx-auto">
        ขออภัย หน้านี้อาจถูกย้าย ลบออก หรือคุณอาจจะระบุที่อยู่ URL ผิดพลาด
      </p>
      <div className="mt-8">
        <a
          href="/"
          className="inline-block px-6 py-2.5 bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-semibold rounded-lg shadow-lg hover:opacity-90 transition active:scale-95"
        >
          กลับสู่หน้าหลัก
        </a>
      </div>
    </div>
  );
}

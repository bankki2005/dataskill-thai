'use client';

import React, { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] text-slate-100 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center text-red-500 mb-6 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 7.5h.008v.008H12v-.008Z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-slate-200">เกิดข้อผิดพลาดในการโหลดเนื้อหา</h2>
      <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
        ขออภัยในความไม่สะดวก ระบบพบปัญหาในการประมวลผลข้อมูล โปรดลองใหม่อีกครั้ง หรือติดต่อผู้ดูแลระบบหากปัญหายังคงอยู่
      </p>
      <div className="mt-8 flex gap-4 justify-center">
        <button
          onClick={() => reset()}
          className="px-6 py-2.5 bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-semibold rounded-lg shadow-lg hover:opacity-90 transition active:scale-95"
        >
          ลองใหม่อีกครั้ง
        </button>
        <a
          href="/"
          className="px-6 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 font-semibold rounded-lg hover:bg-slate-800 transition active:scale-95"
        >
          กลับหน้าหลัก
        </a>
      </div>
    </div>
  );
}

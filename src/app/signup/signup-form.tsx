'use client';

import React, { useActionState } from 'react';
import { signupAction } from '@/app/signup/actions';
import { Lock, Mail, User, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function SignupForm() {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      return await signupAction(prevState, formData);
    },
    { success: false, error: '' }
  );

  return (
    <div className="w-full max-w-md p-8 rounded-2xl border border-slate-900 bg-slate-900/20 backdrop-blur-md shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-white font-display mb-2">สมัครสมาชิก</h1>
        <p className="text-xs text-slate-400">เริ่มต้นฝึกฝนทักษะข้อมูลเพื่อวิเคราะห์งานจริงวันนี้</p>
      </div>

      {state?.error && (
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-900/30 text-xs text-red-400 mb-6 flex gap-2 items-center">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      {state?.success && state?.message && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-900/30 text-xs text-emerald-300 mb-6 flex gap-2.5 items-start">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{state.message}</span>
        </div>
      )}

      <form action={formAction} className="space-y-5">
        <div>
          <label htmlFor="displayName" className="block text-xs font-semibold text-slate-400 mb-2">
            ชื่อที่ใช้แสดงผล (Display Name)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <User className="w-4 h-4" />
            </div>
            <input
              id="displayName"
              name="displayName"
              type="text"
              required
              placeholder="สมชาย ใจดี"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-900 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all font-sans"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-slate-400 mb-2">
            อีเมลผู้ใช้
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Mail className="w-4 h-4" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="example@email.com"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-900 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all font-sans"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block text-xs font-semibold text-slate-400 mb-2">
            รหัสผ่าน (อย่างน้อย 6 ตัวอักษร)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Lock className="w-4 h-4" />
            </div>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-900 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all font-sans"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-3.5 px-4 rounded-xl bg-emerald-400 text-slate-950 font-bold hover:brightness-105 active:scale-98 transition-all flex justify-center items-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              กำลังสมัครสมาชิก...
            </>
          ) : (
            'สมัครสมาชิก'
          )}
        </button>
      </form>

      <div className="mt-8 text-center text-xs text-slate-550 border-t border-slate-900/60 pt-6">
        มีบัญชีอยู่แล้ว?{' '}
        <Link href="/login" className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
          เข้าสู่ระบบที่นี่
        </Link>
      </div>
    </div>
  );
}

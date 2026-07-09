'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Database, Menu, X, LogOut, User } from 'lucide-react';
import { SITE_NAME } from '@/lib/constants';
import { logoutAction } from '@/app/auth/logout-action';

interface NavbarProps {
  user: any;
  profile: any;
}

export default function Navbar({ user, profile }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'หน้าแรก', href: '/' },
    { name: 'คอร์สทั้งหมด', href: '/courses' },
    { name: 'คอร์ส SQL', href: '/courses/sql' },
    { name: 'บทเรียน SQL', href: '/courses/sql/lessons' },
    { name: 'โจทย์ท้าทาย SQL', href: '/courses/sql/challenges' },
    { name: 'แดชบอร์ด', href: '/dashboard' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-slate-950/80 backdrop-blur-md border-b border-slate-900/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg text-slate-950 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <Database className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                {SITE_NAME}
              </span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(item.href)
                      ? 'bg-slate-900/60 text-emerald-400 border-b border-emerald-500/50'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Desktop Right items */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900/40 border border-slate-900 px-3 py-1.5 rounded-lg">
                  <User className="w-3.5 h-3.5 text-emerald-400" />
                  <span>
                    สวัสดี, <strong className="text-white">{profile?.display_name || user.email}</strong>
                    {profile?.role && (
                      <span className="ml-1.5 text-[9px] bg-slate-950 border border-slate-800 text-slate-450 px-1.5 py-0.5 rounded font-mono uppercase tracking-wider">
                        {profile.role}
                      </span>
                    )}
                  </span>
                </div>
                <form action={logoutAction}>
                  <button
                    type="submit"
                    className="flex items-center gap-1 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 text-slate-400" />
                    ออกจากระบบ
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-4 py-2 text-xs font-semibold rounded-lg text-slate-300 hover:text-white transition-all"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-400 text-slate-950 shadow-md shadow-emerald-400/10 hover:brightness-105 active:scale-95 transition-all"
                >
                  สมัครสมาชิก
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center gap-3">
            {user && (
              <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
                <User className="w-4 h-4" />
              </div>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-900 bg-slate-950">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg text-base font-medium ${
                  isActive(item.href)
                    ? 'bg-slate-900 text-emerald-400'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Mobile Auth Actions */}
            <div className="pt-4 pb-2 border-t border-slate-900 px-3 space-y-2">
              {user ? (
                <>
                  <div className="text-xs text-slate-400 px-3 py-2">
                    เข้าใช้งานด้วย: <strong className="text-white">{profile?.display_name || user.email}</strong>
                    {profile?.role && <span className="ml-1 text-[9px] bg-slate-900 text-slate-300 px-1 rounded uppercase">{profile.role}</span>}
                  </div>
                  <form action={logoutAction} className="w-full">
                    <button
                      type="submit"
                      onClick={() => setIsOpen(false)}
                      className="w-full flex justify-center items-center gap-1.5 px-4 py-2.5 text-base font-semibold rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      ออกจากระบบ
                    </button>
                  </form>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex justify-center items-center px-4 py-2.5 text-base font-semibold rounded-lg border border-slate-800 text-slate-300 hover:bg-slate-900 transition-all"
                  >
                    เข้าสู่ระบบ
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="flex justify-center items-center px-4 py-2.5 text-base font-semibold rounded-lg bg-emerald-400 text-slate-950 hover:brightness-105 transition-all"
                  >
                    สมัครสมาชิก
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

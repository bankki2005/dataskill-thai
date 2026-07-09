'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Database, Menu, X } from 'lucide-react';
import { SITE_NAME } from '@/lib/constants';

export default function Navbar() {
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
          
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/courses/sql"
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-emerald-400 text-slate-950 shadow-md shadow-emerald-400/10 hover:shadow-emerald-400/25 hover:opacity-90 active:scale-95 transition-all"
            >
              เริ่มเรียน SQL
            </Link>
          </div>

          <div className="md:hidden">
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
            <div className="pt-4 pb-2 border-t border-slate-900 px-3">
              <Link
                href="/courses/sql"
                onClick={() => setIsOpen(false)}
                className="w-full flex justify-center px-4 py-2.5 text-base font-semibold rounded-lg bg-emerald-400 text-slate-950 shadow-md hover:brightness-105 transition-all"
              >
                เริ่มเรียน SQL
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

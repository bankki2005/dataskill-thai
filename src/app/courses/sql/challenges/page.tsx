'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Code2, Award, ChevronDown, ChevronUp, Lock, Terminal, ShieldAlert, Sparkles, Check, Database, Play } from 'lucide-react';
import { sqlChallenges } from '@/data/sqlChallenges';
import { LEVEL_MAP } from '@/lib/constants';

export default function SqlChallengesPage() {
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null);
  const [userQuery, setUserQuery] = useState('');

  const toggleChallenge = (id: string) => {
    if (selectedChallengeId === id) {
      setSelectedChallengeId(null);
    } else {
      setSelectedChallengeId(id);
      const challenge = sqlChallenges.find(c => c.id === id);
      setUserQuery(challenge ? challenge.question : '');
    }
  };

  return (
    <div className="bg-slate-950 py-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumbs */}
        <div className="mb-6 flex gap-2 text-xs text-slate-500 font-medium">
          <Link href="/courses" className="hover:text-emerald-400 transition-colors">คอร์สทั้งหมด</Link>
          <span>/</span>
          <Link href="/courses/sql" className="hover:text-emerald-400 transition-colors">SQL for Data Analyst</Link>
          <span>/</span>
          <span className="text-slate-300">โจทย์ท้าทาย SQL</span>
        </div>

        {/* Header Title */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
            <Code2 className="w-8 h-8 text-emerald-400" />
            SQL Challenges (5 Levels)
          </h1>
          <p className="text-slate-400 text-sm mt-3 leading-relaxed">
            ทดสอบฝีมือเขียน SQL กับโจทย์ท้าทายจากโจทย์การวิเคราะห์จริง คลิกที่ข้อที่สนใจเพื่อแสดงแผงเขียน Query และรายละเอียดโครงสร้างฐานข้อมูล (Schema)
          </p>
        </div>

        {/* Sandbox Disclaimer */}
        <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-900/40 text-xs sm:text-sm text-indigo-300 mb-8 flex gap-3 items-start">
          <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-white mb-0.5">แจ้งเตือนเฟสพัฒนา EP 1.5 (Mock Playground เท่านั้น)</h4>
            <span>หน้าต่างเขียน Query นี้เป็นเพียงการจำลองหน้าจอ (Mock Playground) เพื่อจัดทำ UI ต้นแบบเท่านั้น **ระบบยังไม่มีการรันคำสั่ง SQL จริงและไม่ได้ต่อกับฐานข้อมูลจริง** ตัวรัน SQLite Sandbox และระบบตรวจสอบความถูกต้องจะเปิดใช้งานใน EP 2</span>
          </div>
        </div>

        {/* Challenges Grid/List */}
        <div className="space-y-6">
          {sqlChallenges.map((challenge) => {
            const isSelected = selectedChallengeId === challenge.id;
            const levelName = LEVEL_MAP[challenge.level] || `Level ${challenge.level}`;
            
            return (
              <div 
                key={challenge.id} 
                className={`rounded-2xl border transition-all duration-300 ${
                  isSelected 
                    ? 'border-emerald-500/40 bg-slate-900/60 shadow-[0_0_30px_rgba(16,185,129,0.03)]' 
                    : 'border-slate-900 bg-slate-900/20 hover:border-slate-800'
                }`}
              >
                {/* Header row */}
                <div 
                  onClick={() => toggleChallenge(challenge.id)}
                  className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center font-bold text-xs text-emerald-400 shrink-0">
                      L{challenge.level}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className="text-xs font-semibold text-slate-500">{levelName}</span>
                        <span className={`px-2 py-0.5 text-[10px] font-semibold rounded uppercase ${
                          challenge.difficulty === 'easy' 
                            ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-900/30' 
                            : challenge.difficulty === 'medium'
                            ? 'bg-amber-950/60 text-amber-400 border border-amber-900/30'
                            : 'bg-red-950/60 text-red-400 border border-red-900/30'
                        }`}>
                          {challenge.difficulty === 'easy' ? 'ง่าย' : challenge.difficulty === 'medium' ? 'ปานกลาง' : 'ยาก'}
                        </span>
                        <span className="flex items-center gap-1 text-slate-500 text-[11px]">
                          <Award className="w-3.5 h-3.5" />
                          {challenge.points} คะแนน
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-emerald-400">
                        {challenge.title}
                      </h3>
                      <p className="text-slate-400 text-xs mt-1 leading-relaxed max-w-2xl line-clamp-1">
                        {challenge.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center sm:block shrink-0 mt-2 sm:mt-0">
                    <span className="text-xs text-slate-500 sm:hidden">คลิกเพื่อดูรายละเอียด</span>
                    <button className="p-2 rounded-lg bg-slate-950 border border-slate-900 text-slate-400 group-hover:text-white">
                      {isSelected ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Playground Panel */}
                {isSelected && (
                  <div className="border-t border-slate-900 p-6 bg-slate-950/40 space-y-6">
                    {/* Instructions */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-white">คำสั่งในการทำโจทย์:</h4>
                      <p className="text-slate-300 text-xs leading-relaxed bg-slate-900/50 p-4 rounded-xl border border-slate-900/60">
                        {challenge.instructions}
                      </p>
                    </div>

                    {/* Schemas Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Initial input table */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
                          <Database className="w-3.5 h-3.5 text-emerald-400" />
                          <span>ตารางตั้งต้น: <code>{challenge.initialSchema.tableName}</code></span>
                        </div>
                        
                        <div className="border border-slate-900 rounded-xl overflow-hidden bg-slate-950/60 text-xs">
                          {/* Columns header */}
                          <div className="bg-slate-900/60 px-4 py-2 border-b border-slate-900 font-mono text-slate-300 flex justify-between">
                            <span>คอลัมน์</span>
                            <span>ประเภทข้อมูล</span>
                          </div>
                          
                          {/* Columns lists */}
                          <div className="divide-y divide-slate-900 px-4 py-2 font-mono">
                            {challenge.initialSchema.columns.map((c) => (
                              <div key={c.name} className="py-2 flex flex-col">
                                <div className="flex justify-between text-white font-medium">
                                  <span>{c.name}</span>
                                  <span className="text-slate-500">{c.type}</span>
                                </div>
                                <span className="text-[10px] text-slate-500 font-sans mt-0.5">{c.description}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Initial Rows Preview */}
                        <div className="space-y-1.5">
                          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">ข้อมูลตัวอย่าง (3 แถวแรก)</div>
                          <div className="border border-slate-900 rounded-xl overflow-x-auto bg-slate-950/30">
                            <table className="min-w-full divide-y divide-slate-900 text-[11px] font-mono text-slate-400">
                              <thead className="bg-slate-900/30 text-slate-400">
                                <tr>
                                  {challenge.initialSchema.columns.slice(0, 4).map((c) => (
                                    <th key={c.name} className="px-3 py-2 text-left font-medium">{c.name}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-900">
                                {challenge.initialSchema.rows.slice(0, 3).map((row, i) => (
                                  <tr key={i}>
                                    {challenge.initialSchema.columns.slice(0, 4).map((c) => (
                                      <td key={c.name} className="px-3 py-1.5 whitespace-nowrap">{String(row[c.name] ?? '')}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                      </div>

                      {/* Expected columns output */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>ผลลัพธ์ที่ถูกต้อง (Expected Columns)</span>
                        </div>

                        <div className="border border-slate-900 rounded-xl overflow-hidden bg-slate-950/60 p-4 space-y-3 text-xs">
                          <div className="flex flex-wrap gap-2">
                            {challenge.expectedSchema.columns.map((colName) => (
                              <span key={colName} className="font-mono px-2 py-1 rounded bg-slate-900 border border-slate-800 text-white">
                                {colName}
                              </span>
                            ))}
                          </div>
                          <div className="text-[10px] text-slate-500 leading-relaxed font-sans">
                            Query ของคุณจะต้องแสดงผลคอลัมน์ที่ครบถ้วนและเรียงลำดับคอลัมน์ตามรูปด้านบน เพื่อที่จะผ่านการทดสอบ
                          </div>
                        </div>

                        {/* Expected Output Rows Preview */}
                        <div className="space-y-1.5">
                          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">ข้อมูลผลลัพธ์ที่ต้องการ</div>
                          <div className="border border-slate-900 rounded-xl overflow-x-auto bg-slate-950/30">
                            <table className="min-w-full divide-y divide-slate-900 text-[11px] font-mono text-slate-300">
                              <thead className="bg-slate-900/30 text-slate-400">
                                <tr>
                                  {challenge.expectedSchema.columns.map((col) => (
                                    <th key={col} className="px-3 py-2 text-left font-medium">{col}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-900">
                                {challenge.expectedSchema.rows.slice(0, 3).map((row, i) => (
                                  <tr key={i}>
                                    {challenge.expectedSchema.columns.map((col) => (
                                      <td key={col} className="px-3 py-1.5 whitespace-nowrap text-emerald-400/80">{String(row[col] ?? '')}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                      </div>

                    </div>

                    {/* Mock Editor Console */}
                    <div className="border border-slate-900 rounded-2xl overflow-hidden bg-slate-900/20">
                      <div className="bg-slate-900/60 px-4 py-2 border-b border-slate-900 flex justify-between items-center text-xs">
                        <span className="flex items-center gap-1.5 text-slate-300 font-mono">
                          <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                          query_editor.sql
                        </span>
                        <span className="text-[10px] text-slate-500 uppercase tracking-wider">SQL Sandbox Terminal</span>
                      </div>
                      
                      <div className="p-4 bg-slate-950">
                        <textarea
                          rows={4}
                          value={userQuery}
                          onChange={(e) => setUserQuery(e.target.value)}
                          placeholder="เขียนคำสั่ง SELECT ที่นี่..."
                          className="w-full font-mono text-xs bg-transparent border-0 ring-0 focus:outline-none focus:ring-0 text-indigo-300 resize-none leading-relaxed"
                        />
                      </div>

                      <div className="bg-slate-900/30 px-4 py-3 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <ShieldAlert className="w-4 h-4 text-amber-500/80 shrink-0" />
                          <span><strong>Mock Playground:</strong> คำสั่ง SQL ด้านบนจะยังไม่ถูกประมวลผลจริง เนื่องจากฟังก์ชัน SQL Runner จะพร้อมใช้งานใน EP 2</span>
                        </div>
                        <button 
                          disabled
                          className="w-full sm:w-auto px-5 py-2 font-bold rounded-lg bg-emerald-500/40 text-slate-950 cursor-not-allowed flex items-center justify-center gap-1.5"
                        >
                          <Play className="w-3 h-3 fill-slate-950 text-slate-950" />
                          ตรวจสอบคำตอบ (EP 2)
                        </button>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

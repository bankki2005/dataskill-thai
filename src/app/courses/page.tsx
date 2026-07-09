import React from 'react';
import { courses } from '@/data/courses';
import CourseCard from '@/components/ui/course-card';

export default function CoursesPage() {
  return (
    <div className="bg-slate-950 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4 font-display">
            คอร์สเรียน Data Skills ทั้งหมด
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            เลือกเส้นทางเรียนรู้ที่คุณสนใจเพื่อเริ่มต้นฝึกฝนทักษะข้อมูล ตั้งแต่พื้นฐานที่ไม่มีความรู้เลย จนเขียนโค้ดวิเคราะห์ธุรกิจจริงได้
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}

'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

/**
 * สมัครเรียนคอร์สเรียน (Course Enrollment)
 */
export async function enrollCourse(courseSlug: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: 'กรุณาเข้าสู่ระบบก่อนสมัครเรียน' };
  }

  try {
    const { error } = await supabase
      .from('course_enrollments')
      .insert({
        user_id: user.id,
        course_slug: courseSlug,
      });

    if (error) {
      // 23505 = Unique constraint violation in PostgreSQL
      if (error.code === '23505') {
        return { success: true, message: 'คุณสมัครเรียนคอร์สนี้อยู่แล้ว' };
      }
      return { success: false, error: error.message };
    }

    revalidatePath('/dashboard');
    revalidatePath(`/courses/${courseSlug}`);
    return { success: true, message: 'สมัครเรียนคอร์สนี้สำเร็จ' };
  } catch (err: any) {
    return { success: false, error: err.message || 'เกิดข้อผิดพลาดในการสมัครเรียน' };
  }
}

/**
 * ทำเครื่องหมายว่าเรียนจบแล้วสำหรับบทเรียน (Mark Lesson Completed)
 */
export async function markLessonCompleted(courseSlug: string, lessonSlug: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: 'กรุณาเข้าสู่ระบบเพื่อบันทึกสถานะการเรียน' };
  }

  try {
    const { error } = await supabase
      .from('lesson_progress')
      .upsert({
        user_id: user.id,
        course_slug: courseSlug,
        lesson_slug: lessonSlug,
        status: 'completed',
        completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id,lesson_slug'
      });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath('/dashboard');
    revalidatePath(`/courses/${courseSlug}/lessons`);
    return { success: true, message: 'บันทึกสถานะการเรียนจบสำเร็จ' };
  } catch (err: any) {
    return { success: false, error: err.message || 'เกิดข้อผิดพลาดในการบันทึกสถานะ' };
  }
}

/**
 * ดึงความคืบหน้าการเรียนของผู้ใช้งานจริง
 */
export async function getUserProgress(courseSlug: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      error: 'กรุณาล็อกอินก่อนดึงข้อมูลความคืบหน้า',
      data: {
        enrolled: false,
        completedLessons: [] as string[],
        completedChallengesCount: 0,
        totalScore: 0
      }
    };
  }

  try {
    // 1. ตรวจสอบการสมัครเรียน
    const { data: enrollment } = await supabase
      .from('course_enrollments')
      .select('*')
      .eq('user_id', user.id)
      .eq('course_slug', courseSlug)
      .maybeSingle();

    // 2. ดึงบทเรียนที่เรียนจบแล้ว
    const { data: lessons } = await supabase
      .from('lesson_progress')
      .select('lesson_slug, status')
      .eq('user_id', user.id)
      .eq('course_slug', courseSlug)
      .eq('status', 'completed');

    const completedLessons = lessons ? lessons.map(l => l.lesson_slug) : [];

    // 3. ดึงคะแนนสะสมและโจทย์ที่ผ่านจริง
    const { data: attempts } = await supabase
      .from('challenge_attempts')
      .select('challenge_slug, is_correct, score')
      .eq('user_id', user.id)
      .eq('course_slug', courseSlug);

    const correctChallenges = new Set<string>();
    let totalScore = 0;

    if (attempts) {
      const uniqueCorrectChallenges = new Map<string, number>();

      attempts.forEach(att => {
        if (att.is_correct) {
          correctChallenges.add(att.challenge_slug);
          const currentMaxScore = uniqueCorrectChallenges.get(att.challenge_slug) || 0;
          if (att.score > currentMaxScore) {
            uniqueCorrectChallenges.set(att.challenge_slug, att.score);
          }
        }
      });

      uniqueCorrectChallenges.forEach(score => {
        totalScore += score;
      });
    }

    return {
      success: true,
      data: {
        enrolled: !!enrollment,
        completedLessons,
        completedChallengesCount: correctChallenges.size,
        totalScore
      }
    };
  } catch (err: any) {
    console.error('Error fetching user progress:', err);
    return {
      success: false,
      error: err.message,
      data: {
        enrolled: false,
        completedLessons: [] as string[],
        completedChallengesCount: 0,
        totalScore: 0
      }
    };
  }
}

/**
 * บันทึกการส่งคำตอบของโจทย์ SQL (Challenge Attempt Logs)
 */
export async function createChallengeAttempt(
  courseSlug: string,
  challengeSlug: string,
  isCorrect: boolean,
  score: number,
  submittedAnswer?: string
) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: 'กรุณาเข้าสู่ระบบก่อนบันทึกคะแนนคำตอบ' };
  }

  try {
    const { error } = await supabase
      .from('challenge_attempts')
      .insert({
        user_id: user.id,
        course_slug: courseSlug,
        challenge_slug: challengeSlug,
        is_correct: isCorrect,
        score: isCorrect ? score : 0,
        submitted_answer: submittedAnswer || null
      });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath('/dashboard');
    revalidatePath(`/courses/${courseSlug}/challenges`);
    return { success: true, message: 'บันทึกผลการส่งคำตอบเรียบร้อย' };
  } catch (err: any) {
    return { success: false, error: err.message || 'เกิดข้อผิดพลาดในการบันทึกคำตอบ' };
  }
}

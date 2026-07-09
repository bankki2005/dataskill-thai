'use server';

import { createClient } from '@/lib/supabase/server';

export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { success: false, error: 'กรุณากรอกอีเมลและรหัสผ่านให้ครบถ้วน' };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, redirect: '/dashboard' };
  } catch (err: any) {
    return { success: false, error: err.message || 'เกิดข้อผิดพลาดของระบบ' };
  }
}

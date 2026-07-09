'use server';

import { createClient } from '@/lib/supabase/server';

export async function signupAction(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const displayName = formData.get('displayName') as string;

  if (!email || !password || !displayName) {
    return { success: false, error: 'กรุณากรอกข้อมูลให้ครบถ้วนทุกช่อง' };
  }

  if (password.length < 6) {
    return { success: false, error: 'รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร' };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName,
        },
      },
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { 
      success: true, 
      message: 'สมัครสมาชิกสำเร็จ! กรุณาตรวจสอบอีเมลของคุณเพื่อยืนยันตัวตน (หากเปิดใช้ Email Confirmation ใน Supabase)' 
    };
  } catch (err: any) {
    return { success: false, error: err.message || 'เกิดข้อผิดพลาดของระบบ' };
  }
}

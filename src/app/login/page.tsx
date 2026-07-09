import React from 'react';
import LoginForm from './login-form';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function LoginPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <div className="flex-grow flex items-center justify-center bg-slate-950 py-20 px-4">
      <LoginForm />
    </div>
  );
}

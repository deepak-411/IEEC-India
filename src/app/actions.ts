'use server';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { z } from 'zod';
import { createUser, getUser } from '@/app/lib/data';

const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function loginAction(prevState: any, formData: FormData) {
  const validation = loginSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!validation.success) {
    return { error: 'Invalid form data.' };
  }
  
  const { email, password } = validation.data;

  // Hardcoded Chief Exam Cell Officer
  if (email.toLowerCase() === 'dk3624897@gmail.com' && password === 'IEEC2026') {
    cookies().set('session', JSON.stringify({ email: email.toLowerCase(), role: 'admin' }), {
      httpOnly: true,
      maxAge: MAX_AGE,
      path: '/',
    });
    return redirect('/dashboard/admin');
  }

  // Simulated organization login
  const user = await getUser(email);

  if (!user) {
    return { error: 'Invalid email or password.' };
  }
  
  // For prototype, any registered user can log in with a generic password
  if (user && password === 'password123') {
     cookies().set('session', JSON.stringify({ email: user.email, role: 'organization', name: user.organizationName }), {
      httpOnly: true,
      maxAge: MAX_AGE,
      path: '/',
    });
    return redirect('/dashboard');
  }

  return { error: 'Invalid email or password.' };
}

const registerSchema = z.object({
  organizationName: z.string().min(3),
  organizationType: z.enum(['school', 'college', 'university', 'government_body']),
  email: z.string().email(),
  password: z.string().min(6),
  confirmPassword: z.string().min(6),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});


export async function registerAction(prevState: any, formData: FormData) {
  const validation = registerSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validation.success) {
    const errorMessages = validation.error.issues.map(issue => issue.message).join(', ');
    return { error: errorMessages };
  }
  
  const { organizationName, organizationType, email, password } = validation.data;

  const existingUser = await getUser(email);
  if (existingUser) {
    return { error: 'An account with this email already exists.' };
  }

  try {
    await createUser({
      id: Date.now().toString(),
      organizationName,
      organizationType,
      email,
      password, // In a real app, you would hash this
    });
    
    // For prototype, redirect to login after successful registration
    return redirect('/login');
  } catch (e) {
    return { error: 'Failed to create account.' };
  }
}

export async function logoutAction() {
    cookies().delete('session');
    redirect('/login');
}

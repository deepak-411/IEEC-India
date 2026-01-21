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
    redirect('/dashboard/admin');
  }

  // Simulated organization login
  const user = await getUser(email.toLowerCase());

  if (!user) {
    return { error: 'Invalid email or password.' };
  }
  
  // In a real app, you would compare hashed passwords.
  if (user && user.password && password === user.password) {
     cookies().set('session', JSON.stringify({ email: user.email, role: 'organization', name: user.organizationName }), {
      httpOnly: true,
      maxAge: MAX_AGE,
      path: '/',
    });
    redirect('/dashboard');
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

  const existingUser = await getUser(email.toLowerCase());
  if (existingUser) {
    return { error: 'An account with this email already exists.' };
  }

  try {
    await createUser({
      id: Date.now().toString(),
      organizationName,
      organizationType,
      email: email.toLowerCase(),
      password, // In a real app, you would hash this
    });
  } catch (e) {
    return { error: 'Failed to create account.' };
  }
  
  // For prototype, redirect to login after successful registration
  redirect('/login');
}

export async function logoutAction() {
    cookies().delete('session');
    redirect('/login');
}

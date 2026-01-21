import { cookies } from 'next/headers';

export type UserSession = {
  email: string;
  role: 'admin' | 'organization';
  name?: string;
  organizationType?: 'school' | 'college' | 'university' | 'government_body';
};

export async function getSession(): Promise<UserSession | null> {
  const session = cookies().get('session')?.value;
  if (!session) return null;
  try {
    return JSON.parse(session);
  } catch (error) {
    console.error('Failed to parse session cookie:', error);
    return null;
  }
}
